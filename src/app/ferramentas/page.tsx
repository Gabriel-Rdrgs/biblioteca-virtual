import type { Metadata } from "next";
import { LabStage, type ShowroomLab } from "@/components/ferramentas/lab-stage";
import { Reveal } from "@/components/motion/primitives";

export const metadata: Metadata = {
  title: "Laboratórios Interativos",
  description:
    "Ecossistema completo de laboratórios interativos para toda a graduação de Medicina: Atlas 3D, Microscópio Virtual, Embriologia 2D/3D, Ausculta, ECG, Fisiologia, Bioquímica, Microbiologia e Radiologia.",
};

const LABS: readonly ShowroomLab[] = [
  {
    id: "anatomia-3d",
    title: "Atlas de Anatomia 3D",
    shortTitle: "Atlas 3D",
    subject: "Anatomia · Locomotor & Nervos",
    description:
      "Modelo anatômico tridimensional completo com 205 estruturas, 120 acidentes ósseos com shader na superfície, 44 nervos por plexo, raio-X, 67 lições em 3 rodadas e modo desafio.",
    image: "/visuals/portal-anatomia.jpg",
    status: "ativo",
    badge: "Ativo agora",
    icon: "anatomy",
    specs: [
      { label: "Estruturas", value: "205" },
      { label: "Acidentes", value: "120" },
      { label: "Nervos", value: "44" },
      { label: "Licença", value: "CC BY-SA 4.0" },
    ],
    actions: [
      { label: "Abrir Atlas 3D", href: "/anatomia/atlas", primary: true },
      { label: "67 Lições", href: "/anatomia/licoes" },
      { label: "Nervos", href: "/anatomia/nervos" },
      { label: "Quiz", href: "/anatomia/quiz" },
    ],
  },
  {
    id: "microscopio",
    title: "Microscópio Virtual Deep Zoom",
    shortTitle: "Microscópio",
    subject: "Histologia · 26 Lâminas",
    description:
      "Lâminas histológicas inteiras de tecidos humanos normais com zoom óptico contínuo de 4× a 100×, barra de escala em µm, 105 estruturas destacadas e treino direto da prova prática.",
    image: "/visuals/portal-histologia.jpg",
    status: "ativo",
    badge: "Ativo agora",
    icon: "histology",
    specs: [
      { label: "Lâminas", value: "26" },
      { label: "Estruturas", value: "105" },
      { label: "Zoom", value: "4× – 100×" },
      { label: "Resolução", value: "0,49 µm/px" },
    ],
    actions: [
      { label: "Abrir Acervo", href: "/histologia", primary: true },
      { label: "Nomeie a estrutura", href: "/histologia/nomear" },
      { label: "Que tecido é esse?", href: "/histologia/quiz" },
    ],
  },
  {
    id: "embriologia",
    title: "Embriologia Interativa 2D/3D",
    shortTitle: "Embriologia 3D",
    subject: "Embriologia · Dia 0 ao Dia 28",
    description:
      "Jornada contínua da ovulação à neurulação com modelo 3D interativo, mini-mapa anatômico, simulador clínico ('E se der errado?') e derivados dos três folhetos embrionários.",
    image: "/visuals/portal-embriologia.jpg",
    status: "ativo",
    badge: "100% próprio",
    icon: "embryology",
    specs: [
      { label: "Janela", value: "Dia 0 → 28" },
      { label: "Motor", value: "WebGL 3D" },
      { label: "Licença", value: "Próprio" },
    ],
    actions: [{ label: "Explorar Embriologia 3D", href: "/embriologia", primary: true }],
  },
  {
    id: "prova-pratica",
    title: "Gincana · Prova Prática & Arena",
    shortTitle: "Prova Prática",
    subject: "MAC I · Estações Cronometradas",
    description:
      "Simulador real de bancada prática com cronômetro de leitura e resposta, gabarito comentado, simulado de imagem e caderno de erros com revisão espaçada.",
    image: "/visuals/portal-treino.jpg",
    status: "ativo",
    badge: "Ativo agora",
    icon: "practice",
    specs: [
      { label: "Questões", value: "604+" },
      { label: "Motor SRS", value: "FSRS v5" },
      { label: "Modo", value: "Cronometrado" },
    ],
    actions: [
      { label: "Abrir Prova Prática", href: "/estudar/pratica", primary: true },
      { label: "Modo Rápido", href: "/estudar/rapido" },
      { label: "Caderno de Erros", href: "/estudar/erros" },
      { label: "Simulados", href: "/simulados" },
    ],
  },
  {
    id: "ausculta",
    title: "Ausculta Cardíaca & Pulmonar",
    shortTitle: "Ausculta",
    subject: "Semiologia · HA",
    description:
      "Tórax interativo com focos reais (aórtico, pulmonar, tricúspide, mitral e campos pulmonares), fonocardiograma sincronizado ao vivo, velocidade 0,5× e treino auditivo de sopros e ruídos adventícios.",
    image: "/visuals/portal-ausculta.jpg",
    status: "em_construcao",
    badge: "Onda 3",
    icon: "ausculta",
    specs: [
      { label: "Focos", value: "Cardíacos + Pulmonares" },
      { label: "Áudio", value: "Fonocardiograma 0,5×" },
      { label: "Base", value: "DP / CC BY 4.0" },
    ],
    actions: [],
  },
  {
    id: "ecg",
    title: "Laboratório de ECG · 12 Derivações",
    shortTitle: "ECG 12D",
    subject: "Cardiologia · Semiologia",
    description:
      "Papel milimetrado clínico real (PTB-XL) com paquímetro digital para medir RR, PR, QRS e QTc, cálculo de eixo elétrico e banco interativo de arritmias e síndromes coronarianas.",
    image: "/visuals/portal-ecg.jpg",
    status: "em_construcao",
    badge: "Onda 3",
    icon: "ecg",
    specs: [
      { label: "Derivações", value: "12 simultâneas" },
      { label: "Ferramenta", value: "Paquímetro Digital" },
      { label: "Dataset", value: "PTB-XL CC BY 4.0" },
    ],
    actions: [],
  },
  {
    id: "fisiologia",
    title: "Simuladores de Fisiologia Dinâmica",
    shortTitle: "Fisiologia",
    subject: "Fisiologia · 4 Bancadas",
    description:
      "Curva Pressão-Volume (Wiggers), Espirometria + Efeito Bohr, Potencial de Ação neuronal/cardíaco e Néfron interativo reagindo em tempo real às variáveis fisiológicas.",
    image: "/visuals/portal-fisiologia.jpg",
    status: "em_construcao",
    badge: "Onda 3",
    icon: "physiology",
    specs: [
      { label: "Bancadas", value: "4 simuladores" },
      { label: "Cálculo", value: "Tempo real (60fps)" },
      { label: "Licença", value: "100% próprio" },
    ],
    actions: [],
  },
  {
    id: "bioquimica",
    title: "Mapa Metabólico Interativo",
    shortTitle: "Bioquímica",
    subject: "Bioquímica Médica",
    description:
      "Glicólise, Ciclo de Krebs, Cadeia Respiratória, Beta-oxidação e Ciclo da Ureia integrados com simulador de Jejum, Pós-prandial, Exercício e bloqueio enzimático.",
    image: "/visuals/portal-bioquimica.jpg",
    status: "em_construcao",
    badge: "Onda 3",
    icon: "biochem",
    specs: [
      { label: "Vias", value: "5 vias integradas" },
      { label: "Estados", value: "Jejum / Exercício" },
      { label: "Licença", value: "100% próprio" },
    ],
    actions: [],
  },
  {
    id: "microbiologia",
    title: "Microbiologia, Imuno & Parasitologia",
    shortTitle: "Micro & Parasito",
    subject: "Microbiologia · Parasitologia",
    description:
      "Fluxograma virtual de bancada (Gram → Catalase → Coagulase), comparador lado a lado de ovos/cistos (CDC PHIL DP) e interpretador de sorologias clínicas.",
    image: "/visuals/portal-microbiologia.jpg",
    status: "em_construcao",
    badge: "Fase 2",
    icon: "micro",
    specs: [
      { label: "Fluxograma", value: "Gram + Provas" },
      { label: "Atlas", value: "CDC PHIL (DP)" },
      { label: "Sorologia", value: "Hep B / HIV / Sífilis" },
    ],
    actions: [],
  },
  {
    id: "radiologia",
    title: "PACS Leve · Radiologia (RX & TC)",
    shortTitle: "Radiologia",
    subject: "Diagnóstico por Imagem",
    description:
      "Visualizador diagnóstico com ajuste de janela/nível (Window/Level), navegação em fatias de tomografia e modo 'Aponte o achado' com bases abertas NIH e NCI IDC.",
    image: "/visuals/portal-radiologia.jpg",
    status: "em_construcao",
    badge: "Fase 2",
    icon: "radiology",
    specs: [
      { label: "Controles", value: "Window / Level" },
      { label: "Modalidades", value: "RX Tórax + TC" },
      { label: "Bases", value: "NIH CC0 / IDC CC BY" },
    ],
    actions: [],
  },
];

export default function FerramentasPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6">
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-accent font-mono text-xs tracking-[0.12em] uppercase">
              Ecossistema Córtex Studio
            </p>
            <h1 className="text-ink mt-1 text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
              Showroom de Laboratórios
            </h1>
            <p className="text-ink-muted mt-1 max-w-2xl text-sm sm:text-base">
              Navegue pelo palco interativo para abrir qualquer laboratório ativo em 1 clique ou
              inspecionar os simuladores em construção para toda a graduação de Medicina.
            </p>
          </div>
        </div>
      </Reveal>

      <LabStage labs={LABS} />
    </div>
  );
}
