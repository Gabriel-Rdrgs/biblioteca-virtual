"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { gradeSchemes } from "@/lib/repository/grading";
import { formatGrade, semesterOverview } from "@/lib/domain/grading";
import { clearGrades } from "@/lib/grade-storage";
import { Button } from "@/components/ui/primitives";
import { useGradeBook } from "./use-grade-book";
import { GradeRow } from "./grade-row";

/**
 * O semestre inteiro em notas.
 *
 * O mesmo painel serve a página de notas e a aba Notas do calendário — é a
 * mesma pergunta nos dois lugares ("onde estou?"), e duas versões dela
 * divergiriam na primeira correção.
 *
 * A ressalva de que isto é anotação pessoal ficava num aviso que ocupava a
 * primeira tela antes de qualquer matéria. Ela continua escrita, e também
 * dentro do pop-up onde a nota se digita, mas como letra miúda no pé: quem
 * abre esta tela quer ver a sua média, não ser advertido.
 */

export interface GradeDiscipline {
  readonly id: string;
  readonly name: string;
  readonly shortName: string;
  readonly color: string;
  readonly slug?: string;
}

export function GradePanel({
  disciplinas,
  comLinks = true,
}: {
  readonly disciplinas: readonly GradeDiscipline[];
  /** Fora da página de notas, o nome da matéria leva à matéria. */
  readonly comLinks?: boolean;
}) {
  const livro = useGradeBook();

  const linhas = disciplinas
    .map((disciplina) => ({
      disciplina,
      scheme: gradeSchemes.find((s) => s.disciplineId === disciplina.id),
    }))
    .filter(
      (linha): linha is { disciplina: GradeDiscipline; scheme: (typeof gradeSchemes)[number] } =>
        linha.scheme !== undefined,
    );

  const visao = semesterOverview(
    linhas.map((linha) => linha.scheme),
    livro.marks,
    livro.ara,
  );

  if (linhas.length === 0) {
    return (
      <p className="text-ink-muted glass rounded-panel p-5 text-sm leading-relaxed">
        Nenhuma das matérias filtradas tem a composição de notas transcrita do plano de ensino.
      </p>
    );
  }

  return (
    <div>
      {visao.started > 0 ? (
        <section
          aria-label="Cockpit da média do semestre"
          className="rounded-hero relative mb-6 flex flex-wrap items-center justify-between gap-6 overflow-hidden border border-white/10 bg-[#0a0a0d] p-6 text-white shadow-[var(--shadow-float)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full opacity-30 blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgb(226 181 82 / 0.55) 0%, transparent 72%)",
            }}
          />
          <div className="relative z-10 flex items-center gap-5">
            {/* Medidor radial SVG (0..10) com arco dourado */}
            <div className="relative flex size-24 shrink-0 items-center justify-center">
              <svg viewBox="0 0 96 96" className="-rotate-90 size-24" aria-hidden="true">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  fill="none"
                  stroke="rgb(255 255 255 / 0.12)"
                  strokeWidth="7"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  fill="none"
                  stroke={
                    visao.media !== null && visao.media < 6 ? "#ff6b62" : "#e2b552"
                  }
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 40}
                  strokeDashoffset={
                    2 * Math.PI * 40 * (1 - Math.min(1, Math.max(0, (visao.media ?? 0) / 10)))
                  }
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-2xl font-semibold leading-none tabular-nums">
                  {visao.media === null ? "—" : formatGrade(visao.media)}
                </span>
                <span className="mt-0.5 font-mono text-[0.6rem] text-white/55 uppercase">
                  / 10,0
                </span>
              </div>
            </div>

            <div>
              <p className="font-mono text-[0.68rem] tracking-[0.12em] text-gold uppercase">
                Telemetria do semestre
              </p>
              <p className="mt-1 text-lg font-semibold text-white">
                {visao.media === null
                  ? "Aguardando fechar bimestrais"
                  : visao.media >= 6
                    ? "Acima da média de aprovação (6,0)"
                    : "Atenção: abaixo da linha de corte (6,0)"}
              </p>
              <p className="mt-0.5 text-xs text-white/65">
                {visao.media === null
                  ? "Anote N1 e N2 para calcular a média ponderada oficial."
                  : `Baseado em ${visao.aprovadas + visao.naAra + visao.reprovadas} ${
                      visao.aprovadas + visao.naAra + visao.reprovadas === 1
                        ? "matéria fechada"
                        : "matérias fechadas"
                    }.`}
              </p>
            </div>
          </div>

          <dl className="relative z-10 flex flex-wrap gap-3 text-sm">
            <div className="rounded-card border border-white/12 bg-white/5 px-4 py-2.5">
              <dt className="font-mono text-[0.65rem] text-white/55 uppercase">Aprovadas</dt>
              <dd className="mt-0.5 font-mono text-xl font-semibold text-[#5fd39b]">
                {visao.aprovadas}
              </dd>
            </div>
            {visao.naAra > 0 ? (
              <div className="rounded-card border border-gold/30 bg-gold/10 px-4 py-2.5">
                <dt className="font-mono text-[0.65rem] text-gold uppercase">Na ARA</dt>
                <dd className="mt-0.5 font-mono text-xl font-semibold text-gold">{visao.naAra}</dd>
              </div>
            ) : null}
            <div className="rounded-card border border-white/12 bg-white/5 px-4 py-2.5">
              <dt className="font-mono text-[0.65rem] text-white/55 uppercase">Anotando</dt>
              <dd className="mt-0.5 font-mono text-xl font-semibold text-white">
                {visao.started}/{visao.total}
              </dd>
            </div>
          </dl>
        </section>
      ) : (
        <div className="rounded-hero relative mb-6 overflow-hidden border border-white/10 bg-[#0a0a0d] p-5 text-white shadow-[var(--shadow-float)]">
          <p className="font-mono text-[0.68rem] tracking-[0.12em] text-gold uppercase">
            Simulador de aprovação · 6,0
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-white/80 text-pretty">
            Toque em qualquer matéria abaixo para lançar suas notas: o painel calcula a média
            parcial com a fórmula oficial do plano de ensino e mostra exatamente quanto falta para
            fechar 6,0 sem ir para a ARA.
          </p>
        </div>
      )}

      <ul aria-label="Notas por matéria" className="space-y-2.5">
        {linhas.map(({ disciplina, scheme }) => (
          <GradeRow
            key={disciplina.id}
            scheme={scheme}
            name={disciplina.name}
            shortName={disciplina.shortName}
            color={disciplina.color}
            {...(comLinks && disciplina.slug ? { href: `/disciplinas/${disciplina.slug}` } : {})}
          />
        ))}
      </ul>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="text-ink-faint max-w-lg text-xs leading-relaxed">
          Anotação sua, guardada só neste aparelho — não é registro acadêmico. Confira a nota
          oficial no portal; as fórmulas vêm dos planos de ensino de 2026.2.
        </p>
        {visao.started > 0 ? <ApagarTudo /> : null}
      </div>
    </div>
  );
}

/**
 * Apagar as notas do semestre, em dois toques.
 *
 * Não há desfazer: o que se apaga aqui foi digitado à mão, prova por prova.
 * Então o primeiro toque só pergunta, e a pergunta se cancela sozinha ao
 * clicar fora do botão — perder a digitação de um semestre por um toque
 * errado seria a pior falha desta tela.
 */
function ApagarTudo() {
  const [perguntando, setPerguntando] = useState(false);

  if (!perguntando) {
    return (
      <Button variant="fantasma" size="sm" onClick={() => setPerguntando(true)}>
        <Trash2 className="size-4" aria-hidden="true" />
        Apagar tudo
      </Button>
    );
  }

  return (
    <span className="inline-flex items-center gap-2">
      <Button
        variant="perigo"
        size="sm"
        onClick={() => {
          clearGrades();
          setPerguntando(false);
        }}
      >
        Apagar todas as notas
      </Button>
      <Button variant="fantasma" size="sm" onClick={() => setPerguntando(false)}>
        Cancelar
      </Button>
    </span>
  );
}
