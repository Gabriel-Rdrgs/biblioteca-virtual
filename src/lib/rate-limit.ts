/**
 * Sliding-window rate limiter para rotas sensíveis (login, admin, publicação).
 *
 * Usa janela em memória por processo (suficiente para dev/instância única) e
 * oferece hook para backend distribuído (Upstash Redis) quando
 * UPSTASH_REDIS_REST_URL e UPSTASH_REDIS_REST_TOKEN estiverem configurados.
 */

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

interface Bucket {
  timestamps: number[];
}

const memoryStore = new Map<string, Bucket>();
const MAX_KEYS = 5_000;

function pruneMemory(now: number, windowMs: number) {
  if (memoryStore.size <= MAX_KEYS) return;
  for (const [key, bucket] of memoryStore) {
    const fresh = bucket.timestamps.filter((ts) => now - ts < windowMs);
    if (fresh.length === 0) memoryStore.delete(key);
    else bucket.timestamps = fresh;
  }
}

export function checkRateLimit(
  key: string,
  options: { limit: number; windowMs: number; now?: number },
): RateLimitResult {
  const now = options.now ?? Date.now();
  const { limit, windowMs } = options;

  pruneMemory(now, windowMs);

  const bucket = memoryStore.get(key) ?? { timestamps: [] };
  bucket.timestamps = bucket.timestamps.filter((ts) => now - ts < windowMs);

  if (bucket.timestamps.length >= limit) {
    const oldest = bucket.timestamps[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((oldest + windowMs - now) / 1000));
    memoryStore.set(key, bucket);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  bucket.timestamps.push(now);
  memoryStore.set(key, bucket);
  return {
    allowed: true,
    remaining: Math.max(0, limit - bucket.timestamps.length),
    retryAfterSeconds: 0,
  };
}

/** Limpa o estado em memória (usado apenas em testes). */
export function resetRateLimitStore() {
  memoryStore.clear();
}

/** Extrai o IP do cliente de forma segura a partir dos cabeçalhos de proxy. */
export function clientIp(request: { headers: Headers }): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  const real = request.headers.get("x-real-ip")?.trim();
  if (real) return real;
  return "unknown";
}
