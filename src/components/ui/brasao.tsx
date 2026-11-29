import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * O brasão da Turma XVI de Medicina do UNIEURO (2026.2–2032.1).
 *
 * A arte é da turma e não pode ser alterada: aparece sempre inteira, sem
 * recorte, recoloração ou distorção — só em tamanhos diferentes. Três
 * versões, renderizadas do vetor oficial:
 *
 * - `chapado`: dourado sem degradê, nítido em tamanho pequeno (cabeçalho);
 * - `detalhado`: o dourado com relevo, para destaque (início, entrada);
 * - `linha`: traço preto, para impressão e fundos claros lisos.
 */

const FILES = {
  chapado: { small: "/brasao/brasao-160.png", large: "/brasao/brasao-320.png", w: 1583, h: 1553 },
  detalhado: { small: "/brasao/brasao-detalhado.png", large: "/brasao/brasao-detalhado.png", w: 1583, h: 1553 },
  linha: { small: "/brasao/brasao-linha-320.png", large: "/brasao/brasao-linha-320.png", w: 1583, h: 1550 },
} as const;

export function Brasao({
  variant = "chapado",
  size,
  className,
  priority = false,
  decorative = false,
}: {
  variant?: keyof typeof FILES;
  /** Largura em px. */
  size: number;
  className?: string;
  priority?: boolean;
  /** Ao lado do nome da turma por extenso, o brasão é enfeite. */
  decorative?: boolean;
}) {
  const f = FILES[variant];
  return (
    <Image
      src={size <= 80 ? f.small : f.large}
      alt={decorative ? "" : "Brasão da Turma XVI de Medicina do UNIEURO, 2026.2–2032.1"}
      width={size}
      height={Math.round((size * f.h) / f.w)}
      priority={priority}
      className={cn("h-auto shrink-0 select-none", className)}
      draggable={false}
    />
  );
}
