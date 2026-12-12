import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { aes1Discursivas } from "./aes-1-discursivas";
import { aes1MembranaDiscursivas, aes1MembranaObjetivas } from "./aes-1-membrana";
import { aes1Objetivas } from "./aes-1-objetivas";
import { aes1TransporteDiscursivas, aes1TransporteObjetivas } from "./aes-1-transporte";
import { aes1EndomembranasDiscursivas, aes1EndomembranasObjetivas } from "./aes-1-endomembranas";
import { aes1LisossomosDiscursivas, aes1LisossomosObjetivas } from "./aes-1-lisossomos";
import { aes1MitocondriaDiscursivas, aes1MitocondriaObjetivas } from "./aes-1-mitocondria";
import { aes1CitoesqueletoDiscursivas, aes1CitoesqueletoObjetivas } from "./aes-1-citoesqueleto";
import { aes1NucleoDiscursivas, aes1NucleoObjetivas } from "./aes-1-nucleo";

/**
 * AES 1 — Introdução ao Estudo da Medicina: a parte de célula e
 * biomoléculas da ementa ("Introdução ao estudo da célula", macromoléculas,
 * vitaminas e processos celulares ligados à homeostase).
 *
 * Os eixos seguem a ordem de aprendizado: primeiro a citologia, em oito
 * aulas (visão geral, membrana, transporte e cada grupo de organelas), depois
 * as moléculas que constroem a célula. O eixo `celula-organelas-membrana`
 * guarda o id do piloto (endereço, baralho e questões já publicados) e hoje
 * é a visão geral. História da Medicina e saúde pública ficam numa área própria
 * (`historia-saude`), com as fontes de história, quando forem escritas.
 *
 * Cada eixo diz o seu campo do conhecimento (`field`): é por ele que a
 * citologia, a bioquímica, a biologia molecular e a bioenergética poderão
 * virar trilhas próprias, levando aula, questões e baralho juntos. Proteínas,
 * enzimas e ácidos nucleicos ainda é um eixo só; ao ser aprofundado, os
 * ácidos nucleicos viram um eixo de biologia molecular.
 */
export const aes1Area: QuestionArea = {
  id: "celula-bioquimica",
  disciplineId: "aes-1",
  label: "Célula e biomoléculas",
  shortLabel: "AES",
  sourceNote:
    "Questões autorais de treino, elaboradas no formato da avaliação de AES 1 (casos contextualizados, metade discursivas). Não é avaliação institucional.",
  axes: [
    {
      id: "celula-organelas-membrana",
      label: "A célula: visão geral",
      group: "citologia",
      field: "citologia",
      remedy:
        "Procarioto × eucarioto pela tabela (núcleo, membranas internas, ribossomo, parede), depois cada organela com o número de membranas e a doença que aparece quando falha.",
    },
    {
      id: "membrana-plasmatica",
      label: "Membrana plasmática",
      group: "citologia",
      field: "citologia",
      remedy:
        "Desenhe a bicamada: quais lipídeos ficam em cada folheto, onde entra o colesterol, os seis jeitos de uma proteína se prender e de que lado ficam os açúcares.",
    },
    {
      id: "homeostase-transporte",
      label: "Transporte e homeostase",
      group: "citologia",
      field: "citologia",
      remedy:
        "Gradiente, gasto de energia e proteína envolvida: com essas três perguntas se separa difusão simples, facilitada e transporte ativo.",
    },
    {
      id: "endomembranas",
      label: "Retículo, Golgi e via secretora",
      group: "citologia",
      field: "citologia",
      remedy:
        "Siga uma proteína de secreção do ribossomo à exocitose: sequência-sinal, RER, Golgi (cis → trans), vesícula.",
    },
    {
      id: "lisossomos-peroxissomos",
      label: "Lisossomos, peroxissomos e autofagia",
      group: "citologia",
      field: "citologia",
      remedy:
        "Para cada organela: o que digere ou oxida, como as enzimas chegam lá e a doença de depósito que aparece quando uma enzima falta.",
    },
    {
      id: "mitocondria",
      label: "Mitocôndria",
      group: "citologia",
      field: "citologia",
      remedy:
        "Duas membranas, matriz, genoma próprio e herança materna; ligue cada compartimento ao que acontece nele.",
    },
    {
      id: "citoesqueleto",
      label: "Citoesqueleto",
      group: "citologia",
      field: "citologia",
      remedy:
        "Microtúbulo, actina e filamento intermediário: monômero, espessura, proteínas motoras e o fármaco que age em cada um.",
    },
    {
      id: "nucleo",
      label: "Núcleo",
      group: "citologia",
      field: "citologia",
      remedy:
        "Envoltório com poros, lâmina nuclear, cromatina e nucléolo: a estrutura e a função de cada um.",
    },
    {
      id: "carboidratos-lipideos",
      label: "Carboidratos e lipídeos",
      group: "biomoléculas",
      field: "bioquimica",
      remedy:
        "Monômero, ligação que une os monômeros e função de cada classe: reserva, estrutura ou sinal.",
    },
    {
      id: "proteinas-enzimas-acidos-nucleicos",
      label: "Proteínas, enzimas e ácidos nucleicos",
      group: "biomoléculas",
      field: "bioquimica",
      remedy:
        "Os quatro níveis de estrutura da proteína, o que uma enzima muda (e o que não muda) numa reação, e a diferença entre DNA e RNA.",
    },
    {
      id: "vitaminas",
      label: "Vitaminas",
      group: "biomoléculas",
      field: "bioquimica",
      remedy:
        "Separe as lipossolúveis das hidrossolúveis e ligue cada vitamina à coenzima que forma e à carência que causa.",
    },
  ],
  figures: [],
};

export const aes1Questions: BankQuestion[] = [
  ...aes1Discursivas,
  ...aes1MembranaDiscursivas,
  ...aes1TransporteDiscursivas,
  ...aes1EndomembranasDiscursivas,
  ...aes1LisossomosDiscursivas,
  ...aes1MitocondriaDiscursivas,
  ...aes1CitoesqueletoDiscursivas,
  ...aes1NucleoDiscursivas,
  ...aes1Objetivas,
  ...aes1MembranaObjetivas,
  ...aes1TransporteObjetivas,
  ...aes1EndomembranasObjetivas,
  ...aes1LisossomosObjetivas,
  ...aes1MitocondriaObjetivas,
  ...aes1CitoesqueletoObjetivas,
  ...aes1NucleoObjetivas,
];
