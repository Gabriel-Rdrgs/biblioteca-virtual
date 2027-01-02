import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AtlasLogo } from "@/components/ui/atlas-logo";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ErrorState } from "@/components/ui/error-state";
import { PageHeader } from "@/components/ui/primitives";
import { EmptyState, Skeleton } from "@/components/ui/states";
import { isAdminRequest } from "@/lib/audience";

export const metadata: Metadata = {
  title: "Design System Córtex v2 · Atlas",
  robots: { index: false, follow: false },
};

const DOMAIN_SWATCHES = [
  { name: "Anatomia 3D", fg: "text-domain-anatomy", bg: "bg-domain-anatomy-soft" },
  { name: "Histologia", fg: "text-domain-histology", bg: "bg-domain-histology-soft" },
  { name: "Embriologia", fg: "text-domain-embryology", bg: "bg-domain-embryology-soft" },
  { name: "Fisiologia", fg: "text-domain-physiology", bg: "bg-domain-physiology-soft" },
  { name: "Clínica & Semiologia", fg: "text-domain-clinical", bg: "bg-domain-clinical-soft" },
  { name: "Farmacologia", fg: "text-domain-pharma", bg: "bg-domain-pharma-soft" },
] as const;

export default async function DesignSystemPage() {
  if (process.env.NODE_ENV === "production" && !(await isAdminRequest())) {
    notFound();
  }

  return (
    <div className="space-y-10 pb-12">
      <PageHeader
        kicker="Córtex v2 · 2026/2027"
        title="Design System Atlas"
        description="Tokens semânticos WCAG 2.2 AA, superfícies Bento, Spatial Glass e primitivos obrigatórios."
      />

      <section className="bento-card rounded-panel space-y-5 p-6">
        <h2 className="text-ink text-lg font-semibold">Marca Proprietária</h2>
        <div className="flex flex-wrap items-center gap-6">
          <AtlasLogo variant="full" size={36} />
          <AtlasLogo variant="mark" size={36} />
          <div className="bg-night rounded-card px-4 py-3 text-white">
            <span className="text-gold font-mono text-xs uppercase">Sobre fundo night (AAA)</span>
          </div>
        </div>
      </section>

      <section className="bento-card rounded-panel space-y-4 p-6">
        <h2 className="text-ink text-lg font-semibold">Tokens de Domínio (Laboratórios)</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {DOMAIN_SWATCHES.map((d) => (
            <div key={d.name} className={`${d.bg} rounded-card border-line border p-4`}>
              <p className={`${d.fg} text-sm font-semibold`}>{d.name}</p>
              <p className="text-ink-muted mt-1 text-xs">
                Contraste calibrado WCAG 2.2 AA nos temas claro e escuro.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bento-card rounded-panel space-y-5 p-6">
        <h2 className="text-ink text-lg font-semibold">Botões, Badges & Spatial Glass</h2>
        <div className="flex flex-wrap items-center gap-3">
          <Button variant="primario">Ação principal</Button>
          <Button variant="secundario">Secundária</Button>
          <Button variant="fantasma">Fantasma</Button>
          <Badge tom="acento">Destaque AA</Badge>
          <Badge tom="sucesso">Concluído</Badge>
          <Badge tom="perigo">Atenção</Badge>
        </div>
        <div className="bg-night relative overflow-hidden rounded-panel p-8">
          <div className="spatial-glass text-ink inline-flex items-center gap-3 rounded-card px-4 py-2.5 text-sm font-medium">
            <span>Controles Spatial Glass (3D / Microscópio / ECG / RX)</span>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <EmptyState
          title="Estado vazio padronizado"
          description="Use EmptyState em vez de mensagens soltas."
        />
        <ErrorState
          title="Estado de erro padronizado"
          description="Use ErrorState em boundaries error.tsx e falhas de rede."
        />
      </section>

      <section className="bento-card rounded-panel space-y-3 p-6">
        <h2 className="text-ink text-lg font-semibold">Skeletons</h2>
        <Skeleton className="h-5 w-48" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-3/4" />
      </section>
    </div>
  );
}

export const dynamic = "force-dynamic";
