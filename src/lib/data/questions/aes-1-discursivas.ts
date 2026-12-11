import type { BankQuestion, DiscursiveQuestion } from "@/lib/domain/exam-types";
import { CELULA_SRC as S } from "@/lib/data/topicos/aulas/celula-organelas-membrana";

/**
 * As discursivas de AES 1 (célula e biomoléculas). O padrão de resposta vem
 * quebrado em uma ideia por linha, para o aluno marcar o que escreveu e
 * treinar o que é essencial dizer primeiro. Tudo pendente de revisão.
 */

const base = {
  kind: "discursiva",
  areaId: "celula-bioquimica",
  axisId: "celula-organelas-membrana",
  points: 1,
  reviewStatus: "pendente",
} as const;

const celula: DiscursiveQuestion[] = [
  {
    ...base,
    id: "aes1-cel-d01",
    topic: "Via secretora e lisossomo",
    difficulty: 2,
    stem: 'Uma criança tem acúmulo progressivo de material não digerido dentro dos lisossomos de várias células. O estudo mostra que as hidrolases lisossômicas são fabricadas normalmente, mas saem da célula por exocitose em vez de chegar aos lisossomos. A família pergunta por que uma enzima "normal" vai para o lugar errado.',
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o caminho de uma hidrolase lisossômica desde o ribossomo até o lisossomo, citando as organelas e a marca de endereçamento.",
        expected: [
          "A síntese começa no ribossomo; a sequência sinal leva o ribossomo ao RER e a cadeia entra na cisterna.",
          "Do RER a proteína segue em vesículas para a face cis do Golgi.",
          "No Golgi a enzima recebe resíduos de manose-6-fosfato.",
          "Receptores da rede trans reconhecem a marca e enviam a enzima em vesícula ao endossomo tardio/lisossomo.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique por que a falta dessa marca leva a enzima para fora da célula e causa acúmulo no lisossomo.",
        expected: [
          "Sem a manose-6-fosfato o receptor da rede trans não separa a enzima.",
          "Ela segue a via que leva à secreção e é exocitada.",
          "O lisossomo fica sem a hidrolase e não digere o substrato, que se acumula (doença de depósito).",
        ],
      },
    ],
    provenance: [S.sequenciaSinal, S.reRoteiro, S.golgiM6p, S.endossomoTardio, S.pompe],
  },
  {
    ...base,
    id: "aes1-cel-d02",
    topic: "Doenças das organelas",
    difficulty: 3,
    stem: "No ambulatório de genética, dois meninos têm doença hereditária de peroxissomo. No primeiro, com síndrome de Zellweger, os peroxissomos do fígado estão vazios e as enzimas aparecem no citosol. No segundo, com adrenoleucodistrofia ligada ao X, os peroxissomos têm as enzimas, mas acumulam-se ácidos graxos saturados de cadeia muito longa. Uma terceira família tem miopatia por mutação no DNA mitocondrial, com gravidade diferente entre irmãos.",
    items: [
      {
        label: "a",
        points: 0.4,
        prompt: "Compare o mecanismo das duas doenças peroxissomais.",
        expected: [
          "Zellweger: as enzimas são sintetizadas no citosol, mas falha a maquinaria de importação; o peroxissomo fica vazio.",
          "Adrenoleucodistrofia: falta uma única enzima; os ácidos graxos de cadeia muito longa não são oxidados e se acumulam.",
          "Normalmente as proteínas peroxissomais entram por um sinal de três aminoácidos reconhecido por receptores da membrana da organela.",
        ],
      },
      {
        label: "b",
        points: 0.6,
        prompt:
          "Explique por que, na doença mitocondrial, a gravidade varia entre irmãos e por que os tecidos mais atingidos são músculo e rim.",
        expected: [
          "As mitocôndrias do embrião vêm do óvulo (herança materna).",
          "Cada mitocôndria tem várias cópias de DNA, que podem diferir; nas divisões elas se distribuem ao acaso.",
          "A doença aparece quando um tecido acumula muitas mitocôndrias defeituosas, o que varia de pessoa para pessoa.",
          "Músculo estriado e túbulo renal consomem muito ATP e dependem mais da mitocôndria.",
        ],
      },
    ],
    provenance: [S.peroxissomos, S.peroxDoencas, S.mitoGenoma, S.mitoDoencas],
  },
  {
    ...base,
    // Do piloto; passou para a aula de membrana (o id não muda).
    axisId: "membrana-plasmatica",
    id: "aes1-cel-d03",
    topic: "Membrana e fármacos",
    difficulty: 3,
    stem: "Na tutoria, o grupo discute por que alguns medicamentos tomados por via oral entram facilmente nas células e outros precisam de proteínas transportadoras. O tutor pede que expliquem a resposta a partir da estrutura da membrana plasmática.",
    items: [
      {
        label: "a",
        points: 0.5,
        prompt:
          "Descreva o modelo do mosaico fluido, citando lipídios, colesterol, proteínas e glicocálice.",
        expected: [
          "Bicamada de lipídios anfipáticos: cabeças polares voltadas para a água dos dois lados, caudas apolares no meio.",
          "Proteínas integrais (presas por interação hidrofóbica, algumas transmembrana) e periféricas (presas por forças fracas).",
          "Colesterol entre os fosfolipídios, modulando a fluidez.",
          "Componentes unidos por interações não covalentes, por isso se movem no plano da membrana.",
          "Açúcares só na face externa (glicocálice): a membrana é assimétrica.",
        ],
      },
      {
        label: "b",
        points: 0.5,
        prompt:
          "Explique por que um fármaco lipossolúvel atravessa a membrana sem transportador e um fármaco iônico não.",
        expected: [
          "O miolo da bicamada é apolar.",
          "Moléculas apolares/lipossolúveis se dissolvem nele e passam por difusão simples, a favor do gradiente, sem gastar ATP.",
          "Íons e moléculas polares teriam de perder a camada de hidratação: a barreira de energia é alta.",
          "Por isso precisam de proteínas (canais ou transportadores) que ofereçam um caminho hidrofílico.",
        ],
      },
    ],
    provenance: [
      S.mosaicoJc,
      S.proteinasJc,
      S.colesterolLeh,
      S.mosaicoLeh,
      S.difusaoSimples,
      S.barreiraPolar,
      S.permeabilidade,
    ],
  },
];

export const aes1Discursivas: BankQuestion[] = [...celula];
