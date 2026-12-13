import { difficultyInfo, isDifficultyLevel, type DifficultyLevel } from "@/lib/domain/difficulty";
import { cn } from "@/lib/utils";

interface DifficultyBadgeProps {
  /** O nível da questão; sem nível (ou com valor fora de 1 a 5), o selo não aparece. */
  readonly level?: DifficultyLevel | null;
  readonly className?: string;
}

/**
 * O selo de dificuldade que fica no topo de cada questão: texto e cinco pontos.
 *
 * O texto está sempre presente (no celular, o rótulo curto), para que a cor não
 * seja a única pista. Os pontos usam o dourado escuro e os tons neutros dos
 * tokens: nada de verde ou vermelho, que no app querem dizer acerto e erro.
 * O leitor de tela ouve uma frase só, pelo `aria-label`.
 */
export function DifficultyBadge({ level, className }: DifficultyBadgeProps) {
  if (!isDifficultyLevel(level)) return null;
  const info = difficultyInfo(level);
  return (
    <span
      role="img"
      aria-label={`Dificuldade ${info.label.toLowerCase()}, ${level} de 5`}
      title={info.description}
      data-difficulty={level}
      className={cn(
        "border-line bg-surface text-ink-muted inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs whitespace-nowrap",
        className,
      )}
    >
      <span aria-hidden="true">
        <span className="hidden sm:inline">Dificuldade: </span>
        <span className="text-ink font-medium sm:hidden">{info.short}</span>
        <span className="text-ink hidden font-medium sm:inline">{info.label}</span>
      </span>
      <span aria-hidden="true" className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className={cn(
              "size-1.5 rounded-full",
              dot <= level ? "bg-gold-deep" : "ring-ink-faint ring-1 ring-inset",
            )}
          />
        ))}
      </span>
    </span>
  );
}
