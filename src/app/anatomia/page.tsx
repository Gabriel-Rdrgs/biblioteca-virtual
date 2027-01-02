import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Bone,
  Cable,
  GraduationCap,
  PersonStanding,
  RotateCcw,
  Target,
} from "lucide-react";
import { AtlasSearch, type SearchEntry } from "@/components/anatomia/atlas-search";
import { StudyToday } from "@/components/anatomia/study-today";
import {
  Reveal,
  SpotlightCard,
  StaggerGroup,
  StaggerItem,
} from "@/components/motion/primitives";
import { CinematicHero } from "@/components/ui/cinematic-hero";
import {
  allTrainableMuscles,
  anatomyData,
  anatomyLessons,
  landmarkCount,
  nerves,
  regionIndex,
} from "@/lib/repository/anatomia";
import { fold, MODEL_CREDIT, structureNames } from "@/lib/domain/anatomy-types";
import { NERVE_GROUP_LABELS } from "@/lib/domain/nerves";

export const metadata: Metadata = {
  title: "Atlas de anatomia",
  description:
    "Músculos, ossos e acidentes ósseos num corpo em 3D, organizados por sistema e por região, com lições, revisão e desafios.",
};

function plural(n: number, one: string, many: string) {
  return `${n} ${n === 1 ? one : many}`;
}

export default async function AnatomiaPage({
  searchParams,
}: {
  searchParams: Promise<{ estrutura?: string }>;
}) {
  // Endereço antigo da ficha: /anatomia?estrutura=… agora é o atlas.
  const { estrutura } = await searchParams;
  if (estrutura) redirect(`/anatomia/atlas?estrutura=${encodeURIComponent(estrutura)}`);

  const regions = regionIndex();
  const regionName = new Map(regions.map((r) => [r.id, r.short]));
  const muscles = anatomyData.structures.filter((s) => s.kind === "muscle").length;
  const bones = anatomyData.structures.filter((s) => s.kind === "bone").length;
  const landmarks = landmarkCount();

  const entries: SearchEntry[] = [
    ...anatomyData.structures.map((s) => ({
      id: s.id,
      namePt: s.namePt,
      hint: `${s.kind === "bone" ? "Osso" : s.kind === "muscle" ? "Músculo" : "Estrutura"} · ${regionName.get(s.region) ?? ""}`,
      names: structureNames(s).map(fold).join("|"),
    })),
    ...nerves.map((n) => ({
      id: `nervo-${n.id}`,
      namePt: n.name,
      hint: `Nervo · ${NERVE_GROUP_LABELS[n.group]}`,
      names: [n.name, n.name.replace(/^Nervos? /, "")].map(fold).join("|"),
      href: `/anatomia/nervo/${n.id}`,
    })),
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-6 sm:px-6">
      <CinematicHero
        image="/visuals/portal-anatomia.jpg"
        eyebrow="Estúdio Anatômico 3D"
        title="Atlas de Anatomia"
        description="Explore músculos superficiais e profundos, ossos, acidentes ósseos com shader na superfície e trajetos nervosos em tempo real."
        metrics={[
          { value: String(muscles), label: "Músculos" },
          { value: String(bones), label: "Ossos" },
          { value: String(landmarks), label: "Acidentes" },
          { value: String(nerves.length), label: "Nervos" },
        ]}
        actions={[
          { label: "Abrir Atlas 3D", href: "/anatomia/atlas", primary: true },
          { label: `${anatomyLessons.length} Lições`, href: "/anatomia/licoes" },
          { label: "Mapa de Nervos", href: "/anatomia/nervos" },
          { label: "Desafio Quiz", href: "/anatomia/quiz" },
        ]}
      />

      <Reveal className="space-y-4">
        <AtlasSearch entries={entries} />
        <StudyToday
          lessons={anatomyLessons.map(({ id, title }) => ({ id, title }))}
          trainable={allTrainableMuscles().map((m) => m.id)}
        />
      </Reveal>

      {/* ------------------------------------------------------ sistemas */}
      <section aria-labelledby="sistemas" className="space-y-4">
        <h2 id="sistemas" className="text-ink text-xl font-semibold tracking-tight">
          Explorar por sistema
        </h2>
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <StaggerItem>
            <SpotlightCard glow="gold" className="bento-card rounded-panel h-full">
              <Link
                href="/anatomia/atlas?sistema=ossos"
                className="flex h-full items-center gap-4 p-5"
              >
                <span className="bg-primary-soft text-accent grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110">
                  <Bone className="size-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-ink block font-semibold">Sistema esquelético</span>
                  <span className="text-ink-muted block text-sm">
                    {bones} ossos · {landmarks} acidentes no modelo
                  </span>
                </span>
                <ArrowRight className="text-ink-faint size-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </SpotlightCard>
          </StaggerItem>

          <StaggerItem>
            <SpotlightCard glow="anatomy" className="bento-card rounded-panel h-full">
              <Link
                href="/anatomia/atlas?sistema=musculos"
                className="flex h-full items-center gap-4 p-5"
              >
                <span className="bg-domain-anatomy-soft text-domain-anatomy grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110">
                  <PersonStanding className="size-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-ink block font-semibold">Sistema muscular</span>
                  <span className="text-ink-muted block text-sm">
                    {muscles} músculos, superficiais e profundos
                  </span>
                </span>
                <ArrowRight className="text-ink-faint size-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </SpotlightCard>
          </StaggerItem>

          <StaggerItem>
            <SpotlightCard glow="clinical" className="bento-card rounded-panel h-full">
              <Link href="/anatomia/nervos" className="flex h-full items-center gap-4 p-5">
                <span className="bg-domain-clinical-soft text-domain-clinical grid size-12 shrink-0 place-items-center rounded-2xl transition-transform duration-300 group-hover:scale-110">
                  <Cable className="size-6" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="text-ink block font-semibold">Nervos & Plexos</span>
                  <span className="text-ink-muted block text-sm">
                    {nerves.length} nervos com músculos e lesões clínicas
                  </span>
                </span>
                <ArrowRight className="text-ink-faint size-5 shrink-0 transition-transform group-hover:translate-x-1" />
              </Link>
            </SpotlightCard>
          </StaggerItem>
        </StaggerGroup>
      </section>

      {/* ------------------------------------------------------ regiões */}
      <section aria-labelledby="regioes" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-ink-faint font-mono text-[0.7rem] tracking-[0.08em] uppercase">
              Índice topográfico
            </p>
            <h2 id="regioes" className="text-ink text-xl font-semibold tracking-tight">
              Regiões do corpo
            </h2>
          </div>
          <span className="text-ink-faint font-mono text-xs">{regions.length} regiões mapeadas</span>
        </div>

        <Reveal className="bento-card rounded-hero divide-line overflow-hidden divide-y">
          {regions.map((r, idx) => (
            <Link
              key={r.id}
              href={`/anatomia/regiao/${r.id}`}
              className="group hover:bg-surface-sunken/70 relative flex items-center justify-between gap-4 px-5 py-4 transition-colors"
            >
              <span
                aria-hidden="true"
                className="bg-gold absolute inset-y-2 left-0 w-1 scale-y-0 rounded-r-full transition-transform duration-200 group-hover:scale-y-100"
              />
              <span className="flex min-w-0 items-center gap-4">
                <span className="text-ink-faint font-mono text-xs tabular-nums">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="text-ink group-hover:text-accent truncate text-base font-semibold transition-colors">
                  {r.name}
                </span>
              </span>
              <span className="flex shrink-0 items-center gap-4">
                <span className="text-ink-muted hidden font-mono text-xs sm:inline">
                  {plural(r.superficial.length + r.deep.length, "músculo", "músculos")} ·{" "}
                  {plural(r.bones.length, "osso", "ossos")}
                  {r.landmarks ? ` · ${plural(r.landmarks, "acidente", "acidentes")}` : ""}
                </span>
                <ArrowRight className="text-ink-faint group-hover:text-ink size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </Reveal>
      </section>

      {/* ------------------------------------------------------ estudar */}
      <section aria-labelledby="estudar" className="space-y-4">
        <h2 id="estudar" className="text-ink text-xl font-semibold tracking-tight">
          Modos de treino ativo
        </h2>
        <StaggerGroup className="grid gap-4 sm:grid-cols-3">
          {[
            {
              href: "/anatomia/licoes",
              icon: GraduationCap,
              title: "Lições guiadas",
              text: `${anatomyLessons.length} lições: a estrutura acende e você escreve em três rodadas.`,
              glow: "gold" as const,
            },
            {
              href: "/anatomia/revisar",
              icon: RotateCcw,
              title: "Revisão espaçada",
              text: "O que venceu hoje na revisão inteligente (1, 3, 7, 14, 30 dias).",
              glow: "embryology" as const,
            },
            {
              href: "/anatomia/quiz",
              icon: Target,
              title: "Modo Desafio",
              text: "Identificar, localizar tocando no modelo e reconhecer pela função.",
              glow: "anatomy" as const,
            },
          ].map(({ href, icon: Icon, title, text, glow }) => (
            <StaggerItem key={href}>
              <SpotlightCard glow={glow} className="bento-card rounded-panel h-full">
                <Link href={href} className="flex h-full items-start gap-3.5 p-5">
                  <span className="bg-accent-soft text-accent inline-flex size-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="text-ink block font-semibold">{title}</span>
                    <span className="text-ink-muted mt-1 block text-sm leading-snug">{text}</span>
                  </span>
                </Link>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      <p className="text-ink-faint text-xs leading-relaxed">{MODEL_CREDIT}</p>
    </div>
  );
}
