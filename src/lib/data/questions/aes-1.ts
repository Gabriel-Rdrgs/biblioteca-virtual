import type { BankQuestion, QuestionArea } from "@/lib/domain/exam-types";
import { aes1Discursivas } from "./aes-1-discursivas";
import { aes1Objetivas } from "./aes-1-objetivas";

/**
 * AES 1 — Introdução ao Estudo da Medicina: a parte de célula e
 * biomoléculas da ementa ("Introdução ao estudo da célula", macromoléculas,
 * vitaminas e processos celulares ligados à homeostase).
 *
 * Os eixos seguem a ordem de aprendizado: primeiro a célula e a membrana,
 * depois as moléculas que a constroem, por fim o que mantém o meio interno
 * constante. História da Medicina e saúde pública ficam numa área própria
 * (`historia-saude`), com as fontes de história, quando forem escritas.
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
      label: "Célula, organelas e membrana plasmática",
      group: "a célula",
      remedy:
        "Para cada organela: membrana (uma, duas ou nenhuma), o que faz e a doença que aparece quando falha. Depois desenhe a bicamada com o colesterol e as proteínas.",
    },
    {
      id: "carboidratos-lipideos",
      label: "Carboidratos e lipídeos",
      group: "biomoléculas",
      remedy:
        "Monômero, ligação que une os monômeros e função de cada classe: reserva, estrutura ou sinal.",
    },
    {
      id: "proteinas-enzimas-acidos-nucleicos",
      label: "Proteínas, enzimas e ácidos nucleicos",
      group: "biomoléculas",
      remedy:
        "Os quatro níveis de estrutura da proteína, o que uma enzima muda (e o que não muda) numa reação, e a diferença entre DNA e RNA.",
    },
    {
      id: "vitaminas",
      label: "Vitaminas",
      group: "biomoléculas",
      remedy:
        "Separe as lipossolúveis das hidrossolúveis e ligue cada vitamina à coenzima que forma e à carência que causa.",
    },
    {
      id: "homeostase-transporte",
      label: "Homeostase e transporte pela membrana",
      group: "a célula",
      remedy:
        "Gradiente, gasto de energia e proteína envolvida: com essas três perguntas se separa difusão simples, facilitada e transporte ativo.",
    },
  ],
  figures: [],
};

export const aes1Questions: BankQuestion[] = [...aes1Discursivas, ...aes1Objetivas];
