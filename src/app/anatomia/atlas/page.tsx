import type { Metadata } from "next";
import { AnatomyAtlas, type AtlasSystem } from "@/components/anatomia/anatomy-atlas";
import { ReferenceFrames } from "@/components/anatomia/reference-frames";
import { type ViewName } from "@/components/anatomia/anatomy-viewer";
import { Breadcrumbs } from "@/components/ui/primitives";
import { anatomyData, anatomyLandmarks } from "@/lib/data/anatomia";
import { atlasNerves } from "@/lib/data/anatomia/nervos-atlas";
import { MODEL_CREDIT } from "@/lib/domain/anatomy-types";
import { axisById, movementById, planeById, type AxisId, type PlaneId } from "@/lib/domain/body-frames";

export const metadata: Metadata = {
  title: "Atlas 3D",
  description:
    "O corpo em 3D por sistema e por região: fichas de músculos, ossos e nervos, os acidentes ósseos marcados no modelo e o trajeto dos nervos dos membros.",
};

/**
 * Entradas: ?estrutura=femur abre já na ficha; ?sistema=ossos começa com os
 * músculos desligados; ?regiao=coxa leva a câmera até a região;
 * ?estrutura=femur&acidente=trocanter-maior já acende o ponto no osso e
 * leva a câmera até ele; ?lado=esquerdo|direito enquadra só um lado (num osso
 * par, a câmera chega perto de um deles);
 * ?nervo=radial acende o nervo e os músculos que ele inerva.
 *
 * Modo "Planos e movimentos": ?modo=planos, com ?plano=frontal (vários
 * separados por vírgula), ?eixo=longitudinal, ?movimento=joelho-flexao-extensao,
 * ?fase=a|b (para na ponta do movimento), ?vista=left e ?captura=1 (só o
 * corpo, para as imagens do baralho).
 */
export default async function AtlasPage({
  searchParams,
}: {
  searchParams: Promise<{
    estrutura?: string;
    sistema?: string;
    regiao?: string;
    acidente?: string;
    lado?: string;
    nervo?: string;
    modo?: string;
    plano?: string;
    eixo?: string;
    movimento?: string;
    fase?: string;
    vista?: string;
    captura?: string;
  }>;
}) {
  const params = await searchParams;
  const { estrutura, sistema, regiao, acidente, nervo, lado } = params;
  const side = lado === "esquerdo" ? "left" : lado === "direito" ? "right" : undefined;
  if (params.modo === "planos") return <FramesMode {...params} />;
  const system: AtlasSystem | undefined =
    sistema === "ossos" || sistema === "musculos" || sistema === "nervos" ? sistema : undefined;
  const regionName = regiao ? anatomyData.regions.find((r) => r.id === regiao)?.name : undefined;

  return (
    <div className="mx-auto max-w-[96rem] px-2 py-2 sm:px-5 sm:py-4">
      {/* No celular cada centímetro vai para o corpo; o caminho volta pela barra de baixo. */}
      <div className="hidden sm:block">
        <Breadcrumbs
          trail={[
            { label: "Atlas de anatomia", href: "/anatomia" },
            ...(regionName && regiao ? [{ label: regionName, href: `/anatomia/regiao/${regiao}` }] : []),
            { label: "3D" },
          ]}
        />
      </div>
      <h1 className="sr-only">Atlas 3D</h1>
      <AnatomyAtlas
        data={anatomyData}
        landmarks={anatomyLandmarks}
        nerves={atlasNerves()}
        {...(estrutura ? { initialId: estrutura } : {})}
        {...(nervo ? { initialNerve: nervo } : {})}
        {...(system ? { initialSystem: system } : {})}
        {...(regiao ? { initialRegion: regiao } : {})}
        {...(acidente ? { initialLandmark: acidente } : {})}
        {...(side ? { initialSide: side } : {})}
      />
      <p className="text-ink-faint mt-4 text-xs leading-relaxed">{MODEL_CREDIT}</p>
    </div>
  );
}

const VIEWS: readonly ViewName[] = ["front", "back", "left", "right", "perspective"];

/** Só valores do catálogo passam: o resto do endereço é ignorado. */
function FramesMode(params: {
  plano?: string;
  eixo?: string;
  movimento?: string;
  fase?: string;
  vista?: string;
  captura?: string;
}) {
  const list = (value: string | undefined) => (value ?? "").split(",").filter(Boolean);
  const planes = list(params.plano).flatMap((id): PlaneId[] => {
    const p = planeById(id);
    return p ? [p.id] : [];
  });
  const axes = list(params.eixo).flatMap((id): AxisId[] => {
    const a = axisById(id);
    return a ? [a.id] : [];
  });
  const movement = params.movimento ? movementById(params.movimento) : undefined;
  const view = VIEWS.find((v) => v === params.vista);
  const capture = params.captura === "1";
  return (
    <div className="mx-auto max-w-[96rem] px-2 py-2 sm:px-5 sm:py-4">
      <div className="hidden sm:block">
        <Breadcrumbs
          trail={[
            { label: "Atlas de anatomia", href: "/anatomia" },
            { label: "3D", href: "/anatomia/atlas" },
            { label: "Planos e movimentos" },
          ]}
        />
      </div>
      <h1 className="sr-only">Planos, eixos e movimentos</h1>
      <ReferenceFrames
        {...(planes.length || axes.length ? { initialPlanes: planes, initialAxes: axes } : {})}
        {...(movement ? { initialMovement: movement.id } : {})}
        {...(params.fase === "a" || params.fase === "b" ? { phase: params.fase } : {})}
        {...(view ? { view } : {})}
        {...(movement ? {} : planes.length || axes.length ? { initialTab: "planos" as const } : {})}
        capture={capture}
      />
      <p className="text-ink-faint mt-4 text-xs leading-relaxed">{MODEL_CREDIT}</p>
    </div>
  );
}
