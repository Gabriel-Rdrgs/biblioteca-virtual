import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  adminPasswordMatches,
  createAdminToken,
  createSessionToken,
  passwordMatches,
  requestIsHttps,
  safeRedirectPath,
  sessionCookieOptions,
  verifyAdminToken,
  verifySessionToken,
} from "@/lib/auth";
import { checkRateLimit, clientIp, resetRateLimitStore } from "@/lib/rate-limit";

const ORIGINAL_ENV = { ...process.env };

describe("auth security hardening (WP-001)", () => {
  beforeEach(() => {
    process.env = { ...ORIGINAL_ENV };
    resetRateLimitStore();
  });

  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  it("falha fechado (fail-closed) para admin quando ATLAS_COOKIE_SECRET está ausente, mesmo com ATLAS_SENHA_TURMA definida", async () => {
    delete process.env.ATLAS_COOKIE_SECRET;
    process.env.ATLAS_SENHA_TURMA = "senha-da-turma-compartilhada";

    await expect(createAdminToken()).rejects.toThrow(/ATLAS_COOKIE_SECRET/);
    expect(await verifyAdminToken("admin:9999999999999.assinatura")).toBe(false);
  });

  it("isola papéis: token da turma nunca é aceito como admin e vice-versa", async () => {
    process.env.ATLAS_COOKIE_SECRET = "segredo-criptografico-com-mais-de-32-caracteres-1234";
    const turmaToken = await createSessionToken();
    const adminToken = await createAdminToken();

    expect(await verifySessionToken(turmaToken)).toBe(true);
    expect(await verifyAdminToken(turmaToken)).toBe(false);

    expect(await verifyAdminToken(adminToken)).toBe(true);
    expect(await verifySessionToken(adminToken)).toBe(false);
  });

  it("rejeita tokens expirados ou adulterados", async () => {
    process.env.ATLAS_COOKIE_SECRET = "segredo-criptografico-com-mais-de-32-caracteres-1234";
    const token = await createSessionToken();
    const tampered = `${token.slice(0, -1)}${token.endsWith("a") ? "b" : "a"}`;

    expect(await verifySessionToken(tampered)).toBe(false);
    expect(await verifySessionToken("turma:1000.assinatura")).toBe(false);
    expect(await verifySessionToken(undefined)).toBe(false);
  });

  it("compara senhas com normalização NFC e sem aceitar vazio", () => {
    process.env.ATLAS_SENHA_TURMA = "café-123";
    process.env.ATLAS_SENHA_ADMIN = "admin-forte";

    expect(passwordMatches("café-123")).toBe(true);
    expect(passwordMatches("cafe\u0301-123")).toBe(true);
    expect(passwordMatches("café-12")).toBe(false);
    expect(passwordMatches("")).toBe(false);
    expect(adminPasswordMatches("admin-forte")).toBe(true);
    expect(adminPasswordMatches("café-123")).toBe(false);
  });

  it("safeRedirectPath bloqueia open redirects incluindo barra invertida e protocolos", () => {
    const origin = "https://atlas.med.br";
    expect(safeRedirectPath("/livros?q=anatomia", "/", origin)).toBe("/livros?q=anatomia");
    expect(safeRedirectPath("//evil.com", "/", origin)).toBe("/");
    expect(safeRedirectPath("/\\evil.com", "/", origin)).toBe("/");
    expect(safeRedirectPath("https://evil.com/phish", "/", origin)).toBe("/");
    expect(safeRedirectPath("/ok\r\nSet-Cookie: a=1", "/", origin)).toBe("/");
    expect(safeRedirectPath(null, "/admin", origin)).toBe("/admin");
  });

  it("sessionCookieOptions e requestIsHttps aplicam flags seguras corretamente", () => {
    const opts = sessionCookieOptions(true, 1);
    expect(opts).toMatchObject({ httpOnly: true, sameSite: "lax", secure: true, path: "/" });
    expect(opts.maxAge).toBe(86400);

    const httpsReq = {
      nextUrl: new URL("http://localhost:3000/entrar"),
      headers: new Headers({ "x-forwarded-proto": "https, http" }),
    };
    expect(requestIsHttps(httpsReq)).toBe(true);
  });

  it("rate-limit bloqueia após atingir o limite e libera após a janela", () => {
    const t0 = 1_000_000;
    for (let i = 0; i < 3; i++) {
      expect(checkRateLimit("ip:1", { limit: 3, windowMs: 60_000, now: t0 + i * 100 }).allowed).toBe(
        true,
      );
    }
    const blocked = checkRateLimit("ip:1", { limit: 3, windowMs: 60_000, now: t0 + 500 });
    expect(blocked.allowed).toBe(false);
    expect(blocked.retryAfterSeconds).toBeGreaterThan(0);

    const afterWindow = checkRateLimit("ip:1", { limit: 3, windowMs: 60_000, now: t0 + 61_000 });
    expect(afterWindow.allowed).toBe(true);

    expect(
      clientIp({ headers: new Headers({ "x-forwarded-for": "203.0.113.5, 10.0.0.1" }) }),
    ).toBe("203.0.113.5");
  });
});
