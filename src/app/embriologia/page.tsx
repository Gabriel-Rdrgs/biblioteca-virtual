import type { Metadata } from "next";
import { EmbryologyExplorer } from "@/components/embriologia/embryology-explorer";
import { Breadcrumbs, PageHeader } from "@/components/ui/primitives";
import { EMBRYO_STAGES, GERM_DERIVATIVES, GERM_LAYERS } from "@/lib/repository/embriologia";

export const metadata: Metadata = {
  title: "Embriologia · Linha do tempo do desenvolvimento",
  description:
    "Da foliculogênese à 4ª semana: esquemas interativos com estruturas que acendem, mapa de folhetos e derivados e treino rápido.",
};

export default async function EmbriologiaPage({
  searchParams,
}: {
  searchParams: Promise<{ etapa?: string }>;
}) {
  const { etapa } = await searchParams;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumbs trail={[{ label: "Estudar", href: "/estudar" }, { label: "Embriologia" }]} />
      <PageHeader
        title="Embriologia"
        description="Da foliculogênese à 4ª semana: toque em cada estrutura para acender no esquema, explore os derivados dos três folhetos e treine na hora."
      />
      <EmbryologyExplorer
        stages={EMBRYO_STAGES}
        layers={GERM_LAYERS}
        derivatives={GERM_DERIVATIVES}
        initialStage={etapa}
      />
    </div>
  );
}
