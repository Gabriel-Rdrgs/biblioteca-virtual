import Link from "next/link";
import { Brasao } from "@/components/ui/brasao";

export function Footer() {
  return (
    <footer className="mt-16 print:hidden">
      <div className="glass rounded-hero mx-auto max-w-7xl px-6 py-10 sm:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <Brasao size={44} decorative />
              <span className="leading-tight">
                <span className="font-display block text-xl font-semibold">Atlas</span>
                <span className="text-ink-faint block text-xs">Medicina UNIEURO · Turma XVI · 2026.2–2032.1</span>
              </span>
            </div>
            <p className="text-ink-muted mt-3 text-sm leading-relaxed">
              O lugar onde a turma de Medicina do UNIEURO estuda: provas, simulados, flashcards,
              resumos e a bibliografia dos planos de ensino de 2026.2.
            </p>
          </div>

          <nav
            aria-label="Rodapé"
            className="grid grid-cols-2 gap-x-10 gap-y-2 text-sm sm:gap-x-16"
          >
            {[
              ["/estudar", "Estudar"],
              ["/ferramentas", "Laboratórios"],
              ["/flashcards", "Flashcards"],
              ["/disciplinas", "Matérias"],
              ["/livros", "Biblioteca"],
              ["/resumos", "Resumos"],
              ["/calendario", "Agenda"],
              ["/turma", "Turma XVI"],
              ["/notas", "Minhas notas"],
              ["/planos-de-ensino", "Planos de ensino"],
              ["/busca", "Busca"],
              ["/creditos", "Créditos e licenças"],
              ["/uso-responsavel", "Combinados de uso"],
            ].map(([href, label]) => (
              <Link key={href} href={href!} className="text-ink-muted hover:text-primary">
                {label}
              </Link>
            ))}
          </nav>
        </div>

        <p className="border-line text-ink-faint mt-10 border-t pt-6 text-xs leading-relaxed">
          Fechado para a turma. Os PDFs são de uso interno — não repasse fora do grupo.{" "}
          <Link href="/uso-responsavel" className="hover:text-primary underline">
            Leia as regras de uso
          </Link>
          .
        </p>
      </div>
    </footer>
  );
}
