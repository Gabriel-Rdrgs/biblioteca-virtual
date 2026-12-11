import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AnatomyQuiz } from "@/components/anatomia/anatomy-quiz";
import { QuickRunner } from "@/components/exam/quick-runner";
import { SlideExplorer } from "@/components/histologia/slide-explorer";
import { PracticeExam } from "@/components/pratica/practice-exam";
import { Breadcrumbs } from "@/components/ui/primitives";
import { Tabs } from "@/components/ui/tabs";
import { MODEL_CREDIT } from "@/lib/domain/anatomy-types";
import { getDisciplines } from "@/lib/repository";
import { pickQuickQuestions } from "@/lib/repository/exams";
import { getModuleStation } from "@/lib/repository/module-station";
import { moduleHref } from "@/lib/repository/modules";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const station = getModuleStation(id);
  return station
    ? {
        title: `Estação prática · Módulo ${station.module.order}: ${station.module.title}`,
        description: `O formato da prova prática de MAC I com o que o módulo ${station.module.title} cobre.`,
      }
    : { title: "Estação não encontrada" };
}

/**
 * A estação de prova prática de um módulo: as estações do simulado dos temas
 * do módulo, a identificação no corpo 3D, as lâminas no modo prova e as
 * questões objetivas — cada parte numa aba, montada só quando aberta (o
 * corpo 3D é pesado). Só MAC I tem essa prova; os módulos das outras
 * matérias não têm estação.
 */
export default async function ModuleStationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const station = getModuleStation(id);
  if (!station) notFound();
  const { module: mod, exam, anatomy, slides, questions } = station;
  const discipline = (await getDisciplines()).find((d) => d.id === mod.disciplineId);
  const label = `${mod.area} · Módulo ${mod.order}`;

  const parts = [
    ...(exam.stations.length
      ? [
          {
            id: "estacoes",
            label: "Estações",
            content: (
              <div>
                <p className="text-ink-muted mb-4 text-sm">
                  As estações do simulado dos temas deste módulo, com o tempo de leitura e de
                  resposta da prova. As respostas entram no histórico do simulado da prova prática.
                </p>
                <PracticeExam data={exam} />
              </div>
            ),
          },
        ]
      : []),
    ...(anatomy
      ? [
          {
            id: "corpo3d",
            label: "No corpo 3D",
            content: (
              <div>
                <p className="text-ink-muted mb-4 text-sm">
                  Só as estruturas deste módulo: identifique o que acende, toque no que foi pedido
                  ou reconheça pela função.
                </p>
                <AnatomyQuiz data={anatomy.data} landmarks={anatomy.landmarks} />
                <p className="text-ink-faint mt-4 text-xs leading-relaxed">{MODEL_CREDIT}</p>
              </div>
            ),
          },
        ]
      : []),
    ...(slides.length
      ? [
          {
            id: "laminas",
            label: slides.length === 1 ? "Na lâmina" : `Nas lâminas (${slides.length})`,
            content: (
              <div className="space-y-10">
                <p className="text-ink-muted text-sm">
                  Ache cada estrutura e toque nela, como na bancada da prova.
                </p>
                {slides.map((slide) => (
                  <section key={slide.slug} aria-labelledby={`lamina-${slide.slug}`}>
                    <h2 id={`lamina-${slide.slug}`} className="mb-2 text-lg font-medium">
                      {slide.title}
                    </h2>
                    <SlideExplorer
                      slide={{
                        slug: slide.slug,
                        title: slide.title,
                        width: slide.width,
                        height: slide.height,
                        mpp: slide.mpp,
                      }}
                      structures={slide.structures}
                      initialMode="prova"
                      caption={
                        <p className="text-ink-faint mt-2 text-xs">
                          Lâmina: {slide.source.credit} · {slide.source.license}.{" "}
                          <Link
                            href={`/histologia/${slide.slug}`}
                            className="underline underline-offset-2"
                          >
                            Abrir a lâmina inteira
                          </Link>
                        </p>
                      }
                    />
                  </section>
                ))}
              </div>
            ),
          },
        ]
      : []),
    ...(questions
      ? [
          {
            id: "questoes",
            label: "Questões",
            content: (() => {
              const pick = pickQuickQuestions({
                areaIds: questions.areaIds,
                axisIds: questions.axisIds,
                count: questions.count,
              });
              return (
                <QuickRunner
                  questions={pick.questions}
                  areas={pick.areas}
                  figures={pick.figures}
                  title={`Questões · Módulo ${mod.order}`}
                />
              );
            })(),
          },
        ]
      : []),
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs
        trail={[
          { label: "Tópicos", href: "/topicos" },
          ...(discipline
            ? [{ label: discipline.shortName, href: `/topicos?materia=${discipline.id}` }]
            : []),
          { label: label, href: moduleHref(mod) },
          { label: "Estação prática" },
        ]}
      />
      <header className="mb-6 max-w-3xl">
        <p className="text-ink-faint text-sm">{label}</p>
        <h1 className="text-3xl font-medium tracking-[-0.03em] sm:text-[2.4rem]">
          Estação prática: {mod.title}
        </h1>
        <p className="text-ink-muted mt-2 leading-relaxed text-pretty">
          O formato da prova prática de MAC I com o que este módulo cobre. Faça depois dos tópicos
          do módulo.
        </p>
      </header>
      {parts.length ? (
        <Tabs label="Partes da estação" items={parts} />
      ) : (
        <p className="text-ink-muted glass rounded-panel p-6 text-sm">
          Este módulo ainda não tem material para a estação. Ela aparece quando os tópicos ganharem
          estações, estruturas no 3D, lâminas ou questões.
        </p>
      )}
    </div>
  );
}
