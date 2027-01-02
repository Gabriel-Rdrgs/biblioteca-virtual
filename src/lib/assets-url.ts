/**
 * Resolve URLs de mídia pesada (GLB 3D, vídeos/sprites de embriologia, sons)
 * apontando para CDN externa (Cloudflare R2 com egress US$ 0) quando
 * `NEXT_PUBLIC_ASSETS_CDN_URL` estiver configurada, mantendo fallback local.
 */
export function assetUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const base = process.env.NEXT_PUBLIC_ASSETS_CDN_URL?.trim().replace(/\/+$/, "");
  return base ? `${base}${normalized}` : normalized;
}
