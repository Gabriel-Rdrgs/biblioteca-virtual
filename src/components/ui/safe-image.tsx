"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Imagem resiliente para miniaturas servidas do R2/storage local: se o asset
 * ainda não estiver sincronizado no ambiente (ex.: dev sem R2), oculta-se com
 * elegância (ou exibe `fallback`) em vez de mostrar o ícone nativo de imagem
 * quebrada — inclusive quando o 404 ocorre antes da hidratação do React.
 */
export function SafeImage({
  src,
  alt = "",
  className,
  loading,
  fallback = null,
}: {
  readonly src: string;
  readonly alt?: string;
  readonly className?: string;
  readonly loading?: "lazy" | "eager";
  readonly fallback?: ReactNode;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setFailed(true);
    }
  }, [src]);

  if (!src || failed) return <>{fallback}</>;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
