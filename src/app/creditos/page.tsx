import type { Metadata } from "next";
import { ExternalLink, Scale } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { PageHeader } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Créditos e Licenças",
  description:
    "Atribuição transparente de todos os modelos 3D, lâminas histológicas, figuras científicas, sons e softwares open-source utilizados no Atlas.",
};

interface CreditItem {
  readonly name: string;
  readonly scope: string;
  readonly license: string;
  readonly licenseUrl: string;
  readonly sourceUrl: string;
  readonly notes: string;
}

const CREDITS: readonly CreditItem[] = [
  {
    name: "Z-Anatomy & BodyParts3D (DBCLS)",
    scope: "Modelo 3D de Anatomia (z-anatomy.meshopt.glb) e renders derivados",
    license: "CC BY-SA 4.0 / CC BY-SA 2.1 JP",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://github.com/Z-Anatomy/Models-of-human-anatomy",
    notes:
      "Malhas convertidas para GLB com compressão Meshopt e mapeamento pedagógico por região/sistema. Arquivos 3D e renders derivados permanecem sob CC BY-SA 4.0.",
  },
  {
    name: "GTEx Consortium (NCI Imaging Data Commons)",
    scope: "16 lâminas inteiras de histologia humana normal em HE (0,49 µm/px)",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl: "https://portal.imaging.datacommons.cancer.gov/",
    notes: "Recortadas em pirâmides Deep Zoom e enriquecidas com contornos de estudo.",
  },
  {
    name: "Cancer Moonshot Biobank (NCI)",
    scope: "Esfregaço de sangue periférico (Giemsa/Wright, 0,25 µm/px)",
    license: "CC BY 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl: "https://portal.imaging.datacommons.cancer.gov/",
    notes: "Convertida em blocos Deep Zoom com identificação celular.",
  },
  {
    name: "The Cancer Genome Atlas (TCGA)",
    scope: "3 lâminas histológicas (cartilagem, mucosa oral, bronquíolo)",
    license: "CC BY 3.0",
    licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl: "https://portal.imaging.datacommons.cancer.gov/",
    notes: "Regiões normais selecionadas e convertidas em Deep Zoom.",
  },
  {
    name: "Wikimedia Commons",
    scope: "6 lâminas estáticas de histologia e 27 figuras científicas de tópicos",
    license: "DP / CC0 / CC BY / CC BY-SA",
    licenseUrl: "https://creativecommons.org/licenses/",
    sourceUrl: "https://commons.wikimedia.org/",
    notes:
      "Cada figura exibe autor, fonte e link exato da licença na própria página; nenhuma imagem NC ou ND é utilizada.",
  },
  {
    name: "Embriologia 2D/3D & Arte Córtex (Atlas)",
    scope: "Modelos 3D, quadros, vídeos, esquemas SVG e banner hero Córtex",
    license: "Proprietário (Atlas)",
    licenseUrl: "/uso-responsavel",
    sourceUrl: "/embriologia",
    notes:
      "Produzidos originalmente para o Atlas utilizando ferramentas abertas (Blender 4.2, Google Draco Apache 2.0, Depth-Anything-V2 Apache 2.0).",
  },
  {
    name: "Radio Aporee / Internet Archive / Wikimedia Commons",
    scope: "5 gravações reais de som ambiente para o Modo Foco",
    license: "Domínio Público / CC0",
    licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://aporee.org/",
    notes: "Trechos estabilizados para reprodução em loop sem direitos autorais restritivos.",
  },
];

export default function CreditosPage() {
  return (
    <div className="mx-auto max-w-5xl space-y-8 px-4 py-8 sm:px-6">
      <PageHeader
        kicker="Transparência & Propriedade Intelectual"
        title="Créditos e Licenças"
        description="O Atlas respeita rigorosamente as licenças abertas da comunidade científica. Todos os ativos abaixo são livres de cláusulas não-comerciais (NC) ou sem derivação (ND)."
      />

      <div className="grid gap-4">
        {CREDITS.map((item) => (
          <article key={item.name} className="bento-card rounded-panel p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-ink text-lg font-semibold tracking-tight">{item.name}</h2>
                <p className="text-ink-muted mt-0.5 text-sm">{item.scope}</p>
              </div>
              <Badge tom="acento">
                <Scale className="size-3" aria-hidden="true" />
                {item.license}
              </Badge>
            </div>
            <p className="text-ink-muted mt-3 text-sm leading-relaxed">{item.notes}</p>
            <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium">
              <a
                href={item.licenseUrl}
                target={item.licenseUrl.startsWith("http") ? "_blank" : undefined}
                rel={item.licenseUrl.startsWith("http") ? "noreferrer" : undefined}
                className="text-accent inline-flex items-center gap-1 hover:underline"
              >
                Texto da licença
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
              <a
                href={item.sourceUrl}
                target={item.sourceUrl.startsWith("http") ? "_blank" : undefined}
                rel={item.sourceUrl.startsWith("http") ? "noreferrer" : undefined}
                className="text-ink-muted hover:text-ink inline-flex items-center gap-1 hover:underline"
              >
                Fonte original
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
