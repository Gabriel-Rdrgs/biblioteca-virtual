import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { anatomiaAulasObjetivas } from "./anatomia-aulas";
import { anatomiaDiscursivas } from "./anatomia-discursivas";
import { anatomiaN2Discursivas, anatomiaN2Objetivas } from "./anatomia-n2";
import { anatomiaObjetivas } from "./anatomia-objetivas";
import { anatomiaOsteologiaQuestoes } from "./anatomia-osteologia";
import { anatomiaReferenciaisQuestoes } from "./anatomia-referenciais";

/**
 * Anatomia clínica — a outra área que a N1 de MAC I cobra junto com
 * parasitologia. Mesma estrutura: eixos próprios, figuras próprias, e as
 * questões no banco comum.
 */
export const anatomiaArea: QuestionArea = {
  id: "anatomia",
  disciplineId: "mac-1",
  label: "Anatomia clínica",
  shortLabel: "Anatomia",
  sourceNote:
    "Questões elaboradas a partir do Moore Anatomia Orientada para a Clínica. Figuras do Netter Flash Cards de Anatomia (3ª ed.), reproduzidas do material do estudante, para estudo pessoal.",
  axes: [
    {
      id: "referenciais",
      label: "Referenciais anatômicos",
      group: "orientação",
      remedy:
        "Posição anatômica, planos e termos de relação: desenhe os três planos e nomeie tudo a partir deles.",
    },
    {
      id: "osteologia-geral",
      label: "Osteologia e remodelação óssea",
      group: "ossos",
      remedy:
        "Tipos de osso, partes do osso longo e o trio osteoclasto–osteoblasto–osteócito; ligue cada um a uma doença.",
    },
    {
      id: "cranio",
      label: "Osteologia do crânio",
      group: "ossos",
      remedy:
        "Decore os forames pelo que passa por eles, e não pelo nome: é assim que a questão cobra.",
    },
    {
      id: "contracao",
      label: "Contração muscular",
      group: "músculos",
      remedy:
        "Refaça o caminho do potencial de ação até a ponte cruzada, citando onde cada fármaco do caso age.",
    },
    {
      id: "miologia",
      label: "Miologia da face e do pescoço",
      group: "músculos",
      remedy:
        "Separe expressão facial (NC VII) de mastigação (NC V3): quase toda questão do eixo vive nessa fronteira.",
    },
    {
      id: "coluna",
      label: "Coluna vertebral",
      group: "ossos",
      remedy:
        "Curvaturas primárias e secundárias, atlas e áxis, e por que a hérnia vai para posterolateral.",
    },
    {
      id: "dorso",
      label: "Músculos do dorso",
      group: "músculos",
      remedy:
        "Extrínseco move o braço e vem de ramo anterior; próprio move a coluna e vem de ramo posterior.",
    },
    {
      id: "parede-abdominal",
      label: "Parede abdominal",
      group: "músculos",
      remedy:
        "Camadas da superfície à profundidade, bainha do reto acima e abaixo da linha arqueada, e o canal inguinal.",
    },
    {
      id: "assoalho-pelvico",
      label: "Assoalho pélvico",
      group: "músculos",
      remedy: "Diafragma da pelve: quem o forma, o que sustenta e o papel do puborretal.",
    },
    // ------------------------------------------------ N2: artrologia e membros
    {
      id: "artrologia-geral",
      label: "Artrologia geral",
      group: "articulações",
      remedy:
        "As três classes de articulação, os componentes da sinovial e os seis tipos sinoviais com eixo e exemplo.",
    },
    {
      id: "esqueleto-ms",
      label: "Esqueleto do membro superior",
      group: "ossos",
      remedy:
        "Ossos do membro superior e as fraturas que levam um nervo junto: colo cirúrgico, sulco do radial, epicôndilo medial, escafoide.",
    },
    {
      id: "articulacoes-ms",
      label: "Articulações do membro superior",
      group: "articulações",
      remedy:
        "Ombro, cotovelo, radiulnares e punho: tipo, faces, ligamentos e a lesão típica de cada um.",
    },
    {
      id: "miologia-ms",
      label: "Miologia do membro superior",
      group: "músculos",
      remedy:
        "Compartimentos do braço e do antebraço, manguito rotador e mão: músculo, ação e nervo.",
    },
    {
      id: "plexo-braquial-nervos-ms",
      label: "Plexo braquial e nervos do membro superior",
      group: "nervos",
      remedy:
        "Do plexo ao sinal clínico: Erb-Duchenne, Klumpke, escápula alada, punho caído, mão em garra, túnel do carpo.",
    },
    {
      id: "irrigacao-ms",
      label: "Irrigação do membro superior",
      group: "vasos",
      remedy:
        "Subclávia, axilar e braquial: os marcos que trocam o nome, os ramos de cada parte da axilar, as anastomoses da escápula e do cotovelo e o nervo que anda com cada artéria.",
    },
    {
      id: "esqueleto-mi",
      label: "Esqueleto do membro inferior",
      group: "ossos",
      remedy:
        "Osso do quadril, fêmur, patela, tíbia, fíbula e tarso: o que sustenta peso e onde fratura.",
    },
    {
      id: "articulacoes-mi",
      label: "Articulações do membro inferior",
      group: "articulações",
      remedy:
        "Quadril, joelho e tornozelo: tipo, ligamentos (iliofemoral, cruzados, talofibular anterior) e lesões típicas.",
    },
    {
      id: "miologia-mi",
      label: "Miologia do membro inferior",
      group: "músculos",
      remedy: "Compartimentos da coxa e da perna, glúteos e tríceps sural: músculo, ação e nervo.",
    },
    {
      id: "nervos-mi-plexo-lombossacral",
      label: "Plexo lombossacral e nervos do membro inferior",
      group: "nervos",
      remedy:
        "Femoral, obturatório, glúteos, isquiático e seus ramos: território, lesão e sinal (Trendelenburg, pé em gota).",
    },
    {
      id: "pratica-articular",
      label: "Prática articular",
      group: "articulações",
      remedy:
        "Plano e eixo de cada movimento, graus de liberdade, amplitude das grandes articulações e os termos de lesão.",
    },
  ],
  figures: [
    {
      id: "af1",
      number: 1,
      path: "anat-fig-01.jpg",
      width: 942,
      height: 992,
      caption: "Crânio, vista lateral",
      source: "Netter Flash Cards de Anatomia, card 1-2",
    },
    {
      id: "af2",
      number: 2,
      path: "anat-fig-02.jpg",
      width: 942,
      height: 992,
      caption: "Músculos do pescoço, vista anterior",
      source: "Netter Flash Cards de Anatomia, card 1-44",
    },
    {
      id: "af3",
      number: 3,
      path: "anat-fig-03.jpg",
      width: 942,
      height: 992,
      caption: "Ligamentos vertebrais, região lombar",
      source: "Netter Flash Cards de Anatomia, card 2-6",
    },
    {
      id: "af4",
      number: 4,
      path: "anat-fig-04.jpg",
      width: 942,
      height: 992,
      caption: "Parede anterior do abdome, dissecação profunda",
      source: "Netter Flash Cards de Anatomia, card 4-6",
    },
    {
      id: "af5",
      number: 5,
      path: "anat-fig-05.jpg",
      width: 942,
      height: 992,
      caption: "Crânio, vista anterior",
      source: "Netter Flash Cards de Anatomia, card 1-1",
    },
    {
      id: "af6",
      number: 6,
      path: "anat-fig-06.jpg",
      width: 942,
      height: 992,
      caption: "Forames da base do crânio, vista superior",
      source: "Netter Flash Cards de Anatomia, card 1-6",
    },
    {
      id: "af7",
      number: 7,
      path: "anat-fig-07.jpg",
      width: 942,
      height: 992,
      caption: "Mandíbula, vista anterolateral superior",
      source: "Netter Flash Cards de Anatomia, card 1-7",
    },
    {
      id: "af8",
      number: 8,
      path: "anat-fig-08.jpg",
      width: 942,
      height: 992,
      caption: "Vista lateral da cabeça",
      source: "Netter Flash Cards de Anatomia, card 1-28",
    },
    {
      id: "af9",
      number: 9,
      path: "anat-fig-09.jpg",
      width: 942,
      height: 992,
      caption: "Coluna vertebral",
      source: "Netter Flash Cards de Anatomia, card 2-1",
    },
    {
      id: "af10",
      number: 10,
      path: "anat-fig-10.jpg",
      width: 942,
      height: 992,
      caption: "Vértebras cervicais: atlas e áxis",
      source: "Netter Flash Cards de Anatomia, card 1-12",
    },
    {
      id: "af11",
      number: 11,
      path: "anat-fig-11.jpg",
      width: 942,
      height: 992,
      caption: "Vértebras torácicas",
      source: "Netter Flash Cards de Anatomia, card 2-3",
    },
    {
      id: "af12",
      number: 12,
      path: "anat-fig-12.jpg",
      width: 942,
      height: 992,
      caption: "Músculos do dorso",
      source: "Netter Flash Cards de Anatomia, card 2-8",
    },
    {
      id: "af13",
      number: 13,
      path: "anat-fig-13.jpg",
      width: 942,
      height: 992,
      caption: "Canal inguinal e funículo espermático",
      source: "Netter Flash Cards de Anatomia, card 4-14",
    },
    {
      id: "af14",
      number: 14,
      path: "anat-fig-14.jpg",
      width: 942,
      height: 992,
      caption: "Pelve, vista superior, vísceras removidas",
      source: "Netter Flash Cards de Anatomia, card 5-2",
    },
    // Figuras próprias da osteologia (tools/render-osteologia.mjs e
    // tools/draw-figuras.mjs): nenhuma figura de livro.
    {
      id: "af15",
      number: 15,
      path: "anat-fig-oss-01.jpg",
      width: 1000,
      height: 1000,
      caption: "Membro superior esquerdo no atlas 3D, com um osso do punho aceso",
      source:
        "Gerada do modelo 3D Z-Anatomy (Gauthier Kervyn e colaboradores, sobre a BodyParts3D) · CC BY-SA 4.0",
    },
    {
      id: "af16",
      number: 16,
      path: "anat-fig-oss-02.svg",
      width: 440,
      height: 600,
      caption: "Osso longo em crescimento, corte frontal, com estruturas numeradas",
      source: "Esquema próprio do Atlas (Moore, cap. 1; Gartner, cap. 7)",
    },
  ],
};

export const anatomiaQuestions: readonly BankQuestion[] = [
  ...anatomiaDiscursivas,
  ...anatomiaObjetivas,
  // N2: escritas da bibliografia, revisadas pelo Gabriel em 05/12/2026.
  ...anatomiaN2Discursivas,
  ...anatomiaN2Objetivas,
  // As questões dos eixos com aula escrita (data/topicos/aulas).
  ...anatomiaAulasObjetivas,
  // Referenciais: escritas do Moore (cap. 1), "pendente" até a revisão do Gabriel.
  ...anatomiaReferenciaisQuestoes,
  ...anatomiaOsteologiaQuestoes,
];
