/**
 * Access gates.
 *
 * Two shared passwords, two cookies:
 * - ATLAS_SENHA_TURMA unlocks the library for the class (30-day session).
 * - ATLAS_SENHA_ADMIN unlocks /admin, where files and records are managed
 *   (1-day session). The admin area does not exist until it is set.
 *
 * Cookies carry an HMAC-signed payload that includes the role, so a class
 * token can never be replayed as admin. Web Crypto is used rather than
 * node:crypto so the same code runs in the edge middleware.
 *
 * While the class password is unset the gate is open and the UI says so,
 * which keeps `npm run dev` frictionless without letting a deploy be
 * silently public.
 */

export const SESSION_COOKIE = "atlas_sessao";
export const ADMIN_COOKIE = "atlas_admin";

const SESSION_DAYS = 30;
const ADMIN_DAYS = 1;

type Role = "turma" | "admin";

export function gateConfigured(): boolean {
  return Boolean(process.env.ATLAS_SENHA_TURMA);
}

export function adminConfigured(): boolean {
  return Boolean(process.env.ATLAS_SENHA_ADMIN);
}

const MIN_PROD_SECRET_LENGTH = 32;

/**
 * Resolve o segredo HMAC com separação de domínio por papel.
 *
 * Fail-closed: nunca usa ATLAS_SENHA_TURMA para assinar tokens de admin (o que
 * permitiria a qualquer aluno forjar o cookie administrativo). Em produção,
 * exige ATLAS_COOKIE_SECRET com pelo menos 32 caracteres para ambos os papéis.
 */
function secretForRole(role: Role): string | null {
  const configured = process.env.ATLAS_COOKIE_SECRET?.trim() ?? "";
  if (configured.length > 0) {
    if (process.env.NODE_ENV === "production" && configured.length < MIN_PROD_SECRET_LENGTH) {
      return null;
    }
    return `atlas:${role}:${configured}`;
  }

  // Admin nunca pode depender da senha compartilhada da turma.
  if (role === "admin") return null;

  // Em produção, exige segredo dedicado também para a sessão da turma.
  if (process.env.NODE_ENV === "production") return null;

  const devFallback = process.env.ATLAS_SENHA_TURMA?.trim() ?? "";
  return devFallback.length > 0 ? `atlas:turma:${devFallback}` : null;
}

function toBase64Url(bytes: ArrayBuffer): string {
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function hmac(message: string, role: Role): Promise<string | null> {
  const rawSecret = secretForRole(role);
  if (!rawSecret) return null;
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(rawSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  return toBase64Url(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(message)));
}

/**
 * Comparação em tempo constante sem retorno antecipado por tamanho, evitando
 * vazar o comprimento da senha por timing.
 */
function timingSafeEqual(a: string, b: string): boolean {
  const maxLen = Math.max(a.length, b.length);
  let diff = a.length ^ b.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (a.charCodeAt(i) || 0) ^ (b.charCodeAt(i) || 0);
  }
  return diff === 0;
}

function matches(candidate: string, expected: string | undefined): boolean {
  return (
    typeof expected === "string" &&
    expected.length > 0 &&
    timingSafeEqual(candidate.normalize("NFC"), expected.normalize("NFC"))
  );
}

export function passwordMatches(candidate: string): boolean {
  return matches(candidate, process.env.ATLAS_SENHA_TURMA);
}

export function adminPasswordMatches(candidate: string): boolean {
  return matches(candidate, process.env.ATLAS_SENHA_ADMIN);
}

/**
 * Garante que o destino pós-login seja estritamente relativo à mesma origem,
 * bloqueando protocolos, `//evil.com`, `/\evil.com` e caracteres de controle.
 */
export function safeRedirectPath(
  value: FormDataEntryValue | string | null | undefined,
  fallback: string,
  origin: string,
): string {
  if (typeof value !== "string") return fallback;
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return fallback;
  if (/[\u0000-\u001f\u007f]/.test(value)) return fallback;
  try {
    const resolved = new URL(value, origin);
    const base = new URL(origin);
    if (resolved.origin !== base.origin) return fallback;
    return `${resolved.pathname}${resolved.search}${resolved.hash}`;
  } catch {
    return fallback;
  }
}

/** Token = role + expiry timestamp, signed together. */
async function createToken(role: Role, days: number): Promise<string> {
  const payload = `${role}:${Date.now() + days * 24 * 60 * 60 * 1000}`;
  const signature = await hmac(payload, role);
  if (!signature) {
    throw new Error("ATLAS_COOKIE_SECRET não configurado ou curto demais para assinar a sessão.");
  }
  return `${payload}.${signature}`;
}

async function verifyToken(token: string | undefined, role: Role): Promise<boolean> {
  if (!token) return false;
  const dot = token.lastIndexOf(".");
  if (dot < 0) return false;
  const payload = token.slice(0, dot);
  const signature = token.slice(dot + 1);
  const [tokenRole, expires] = payload.split(":");
  if (tokenRole !== role || !expires || !/^\d+$/.test(expires)) return false;
  if (Number(expires) < Date.now()) return false;
  const expected = await hmac(payload, role);
  if (!expected) return false;
  return timingSafeEqual(signature, expected);
}

export const createSessionToken = () => createToken("turma", SESSION_DAYS);
export const verifySessionToken = (token: string | undefined) => verifyToken(token, "turma");
export const createAdminToken = () => createToken("admin", ADMIN_DAYS);
export const verifyAdminToken = (token: string | undefined) => verifyToken(token, "admin");
export const ADMIN_SESSION_DAYS = ADMIN_DAYS;

/**
 * The Secure flag follows the request's own protocol, not NODE_ENV: a
 * production build served over plain http (a LAN machine, a first deploy
 * without TLS) would otherwise have its cookie dropped by the browser and
 * loop back to the login page forever.
 */
export function sessionCookieOptions(secure: boolean, days: number = SESSION_DAYS) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure,
    path: "/",
    maxAge: days * 24 * 60 * 60,
  };
}

/** True when the request arrived over TLS, directly or via a proxy. */
export function requestIsHttps(request: { nextUrl: URL; headers: Headers }): boolean {
  const forwarded = request.headers.get("x-forwarded-proto");
  if (forwarded) return forwarded.split(",")[0]?.trim() === "https";
  return request.nextUrl.protocol === "https:";
}
