import Link from "next/link";
import {
  ArrowRight,
  Cable,
  ClipboardCheck,
  GraduationCap,
  Images,
  Layers,
  ListChecks,
  Microscope,
  PersonStanding,
  Route,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { EntityLink } from "@/components/topics/entity-drawer";
import { TopicList } from "@/components/topics/topic-list";
import type { JourneyItem, JourneyStage } from "@/lib/repository/journey";

/**
 * A jornada da prova, etapa por etapa. Componente de servidor: os itens
 * vêm prontos (lib/repository/journey); só a lista de tópicos lê o
 * progresso do aparelho, e os nervos abrem a ficha no painel.
 */

const ICONS: Record<JourneyItem["icon"], LucideIcon> = {
  licao: GraduationCap,
  corpo3d: PersonStanding,
  lamina: Microscope,
  imagem: Images,
  nervo: Cable,
  topico: Route,
  questoes: ListChecks,
  baralho: Layers,
  pratica: Stethoscope,
  simulado: ClipboardCheck,
};

function Item({ item }: { item: JourneyItem }) {
  const Icon = ICONS[item.icon];
  const body = (
    <>
      <span className="bg-surface-sunken text-ink grid size-10 shrink-0 place-items-center rounded-full">
        <Icon className="size-4" aria-hidden="true" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-medium leading-snug">{item.title}</span>
        <span className="text-ink-muted block text-sm leading-snug">{item.hint}</span>
      </span>
      <ArrowRight className="text-ink-faint size-4 shrink-0" aria-hidden="true" />
    </>
  );
  const style = "glass hover:glass-strong rounded-panel flex items-center gap-3 p-4";
  return item.entity ? (
    <EntityLink kind={item.entity.kind} id={item.entity.id} href={item.href} className={style}>
      {body}
    </EntityLink>
  ) : (
    <Link href={item.href} className={style}>
      {body}
    </Link>
  );
}

export function ExamJourney({ stages }: { stages: readonly JourneyStage[] }) {
  if (stages.length === 0) {
    return (
      <p className="glass rounded-panel text-ink-muted p-6 text-sm leading-relaxed">
        Ainda não há assuntos desta prova no Atlas. Veja o material da matéria na aba ao lado.
      </p>
    );
  }
  return (
    <ol className="space-y-10" aria-label="A jornada até a prova">
      {stages.map((stage, i) => (
        <li key={stage.id} className="relative pl-14" aria-labelledby={`etapa-${stage.id}`}>
          <span
            aria-hidden="true"
            className="bg-night text-gold font-display absolute top-0 left-0 grid size-10 place-items-center rounded-full text-lg tabular-nums"
          >
            {i + 1}
          </span>
          {i < stages.length - 1 ? (
            <span aria-hidden="true" className="bg-line absolute top-12 bottom-[-2.5rem] left-5 w-px" />
          ) : null}
          <h2 id={`etapa-${stage.id}`} className="text-xl font-semibold">
            {stage.title}
          </h2>
          <p className="text-ink-muted mt-1 text-sm leading-relaxed">{stage.hint}</p>
          {stage.topics?.length ? (
            <div className="glass rounded-panel mt-4 p-2">
              <TopicList topics={stage.topics} />
            </div>
          ) : null}
          {stage.items.length ? (
            <ul className="mt-4 grid gap-2 lg:grid-cols-2">
              {stage.items.map((item) => (
                <li key={item.href}>
                  <Item item={item} />
                </li>
              ))}
            </ul>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
