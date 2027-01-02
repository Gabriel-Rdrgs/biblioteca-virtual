import { cn } from "@/lib/utils";

/**
 * Marca comercial proprietária do Atlas (Córtex v2).
 *
 * Símbolo vetorial leve (< 2 KB) inspirado em um meridiano anatômico/esfera
 * de precisão em preto e dourado (#e2b552), independente do brasão da Turma XVI
 * (que permanece preservado no componente `Brasao` para o contexto de turma).
 */
export function AtlasLogo({
  variant = "mark",
  size = 28,
  className,
}: {
  variant?: "mark" | "full";
  size?: number;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-2.5 select-none", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={variant === "full"}
        role={variant === "mark" ? "img" : undefined}
        aria-label={variant === "mark" ? "Atlas — Estudo de Medicina" : undefined}
        className="shrink-0"
      >
        <rect width="36" height="36" rx="10" fill="var(--night)" />
        <rect
          x="0.75"
          y="0.75"
          width="34.5"
          height="34.5"
          rx="9.25"
          stroke="var(--gold)"
          strokeOpacity="0.32"
          strokeWidth="1.5"
        />
        <circle cx="18" cy="18" r="10.5" stroke="var(--gold)" strokeWidth="1.6" strokeOpacity="0.85" />
        <ellipse
          cx="18"
          cy="18"
          rx="4.8"
          ry="10.5"
          stroke="var(--gold)"
          strokeWidth="1.35"
          strokeOpacity="0.55"
        />
        <path d="M8.5 18H27.5" stroke="var(--gold)" strokeWidth="1.25" strokeOpacity="0.45" />
        <path
          d="M14.2 22.8L18 11.4L21.8 22.8"
          stroke="#ffffff"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="18" cy="19.2" r="1.6" fill="var(--gold)" />
      </svg>
      {variant === "full" ? (
        <span className="flex flex-col leading-none">
          <span className="text-ink text-[1.05rem] font-semibold tracking-[-0.025em]">Atlas</span>
          <span className="text-ink-faint font-mono text-[0.625rem] tracking-[0.08em] uppercase">
            Medicina
          </span>
        </span>
      ) : null}
    </span>
  );
}
