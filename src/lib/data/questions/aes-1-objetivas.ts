import type { BankQuestion, ObjectiveQuestion } from "@/lib/domain/exam-types";
import { CELULA_SRC as S } from "@/lib/data/topicos/aulas/celula-organelas-membrana";

/**
 * As objetivas de AES 1 (célula e biomoléculas), um eixo por vez, no estilo
 * da prova de AES: caso curto (paciente, achado, mecanismo) e comando claro.
 * `explanation` diz por que a certa é certa e por que as outras não são; só
 * aparece depois de corrigir. Tudo pendente de revisão da turma.
 */

const base = {
  kind: "objetiva",
  areaId: "celula-bioquimica",
  axisId: "celula-organelas-membrana",
  points: 1,
  reviewStatus: "pendente",
} as const;

const celula: ObjectiveQuestion[] = [
  {
    ...base,
    id: "aes1-cel-o01",
    topic: "Procariotos e eucariotos",
    difficulty: 1,
    stem: "No laboratório de microbiologia, um estudante compara ao microscópio eletrônico uma bactéria isolada de urocultura e uma célula do epitélio urinário descamada na mesma amostra.",
    command: "Qual estrutura ele encontrará nas duas células?",
    options: {
      a: "Envoltório nuclear com poros.",
      b: "Ribossomos.",
      c: "Mitocôndrias.",
      d: "Retículo endoplasmático rugoso.",
    },
    answer: "b",
    explanation:
      "Toda célula tem ribossomos: 70S na bactéria, 80S na célula humana. Envoltório nuclear, mitocôndrias e retículo são organelas de membrana, exclusivas da eucariótica.",
    provenance: [S.tabelaMic, S.ribossomos70],
  },
  {
    ...base,
    id: "aes1-cel-o02",
    topic: "Organelas",
    difficulty: 1,
    stem: "Ao estudar a eletromicrografia de um hepatócito, a tutora pede ao grupo que aponte as organelas delimitadas por duas membranas.",
    command: "Assinale a alternativa que traz apenas organelas de duas membranas.",
    options: {
      a: "Lisossomo e peroxissomo.",
      b: "Complexo de Golgi e retículo endoplasmático liso.",
      c: "Ribossomo e centríolo.",
      d: "Núcleo e mitocôndria.",
    },
    answer: "d",
    explanation:
      "O envoltório nuclear e a mitocôndria têm duas membranas. Lisossomo, peroxissomo, Golgi e retículo têm uma; ribossomo e centríolo não têm membrana.",
    provenance: [S.compartimentos, S.nucleoJc],
  },
  {
    ...base,
    // Do piloto; passou para a aula de membrana (o id não muda).
    axisId: "membrana-plasmatica",
    id: "aes1-cel-o03",
    topic: "Membrana plasmática",
    difficulty: 1,
    stem: "Antes de uma transfusão, o banco de sangue faz a tipagem ABO do paciente. O grupo sanguíneo depende de pequenas diferenças em cadeias de açúcar presas a lipídios e proteínas da membrana do eritrócito.",
    command: "Em que lugar da membrana estão essas cadeias de açúcar?",
    options: {
      a: "Na face externa, formando parte do glicocálice.",
      b: "Na face citoplasmática, presas à espectrina.",
      c: "No centro da bicamada, entre as caudas dos fosfolipídios.",
      d: "Distribuídas por igual nas duas faces.",
    },
    answer: "a",
    explanation:
      "Os açúcares de glicolipídios e glicoproteínas ficam sempre na face externa e formam o glicocálice, uma das marcas da assimetria da membrana. A face interna não tem açúcares, e o miolo da bicamada é apolar.",
    provenance: [S.assimetriaJc, S.glicocalice],
  },
  {
    ...base,
    id: "aes1-cel-o04",
    topic: "Lisossomos",
    difficulty: 2,
    stem: "Uma criança de 2 anos é investigada por alterações no fígado e nos músculos. As biópsias mostram células carregadas de glicogênio dentro de lisossomos, e o diagnóstico é doença de Pompe.",
    command: "Qual mecanismo explica o achado?",
    options: {
      a: "Falha da importação de enzimas para o peroxissomo.",
      b: "Excesso de síntese de glicogênio no retículo endoplasmático liso.",
      c: "Deficiência de uma glicosidase lisossômica que degrada o glicogênio.",
      d: "Mutação no DNA mitocondrial que bloqueia a cadeia respiratória.",
    },
    answer: "c",
    explanation:
      "Na doença de Pompe falta a glicosidase do lisossomo: o glicogênio que chega ali não é degradado e se acumula, sobretudo no fígado e no músculo. A falha de importação peroxissomal é a síndrome de Zellweger; o REL não produz o excesso; a doença não é mitocondrial.",
    provenance: [S.pompe],
  },
  {
    ...base,
    id: "aes1-cel-o05",
    topic: "Endereçamento",
    difficulty: 2,
    stem: "Em cultura de fibroblastos de um paciente, as enzimas lisossômicas são secretadas para o meio em vez de chegarem aos lisossomos. Descobre-se que elas não recebem a marca adicionada no complexo de Golgi.",
    command: "Que marca falta a essas enzimas?",
    options: {
      a: "A sequência sinal no início da cadeia, que leva o ribossomo ao RER.",
      b: "Resíduos de manose-6-fosfato, reconhecidos por receptores da rede trans do Golgi.",
      c: "Um sinal de três aminoácidos na extremidade carboxila, reconhecido pelo peroxissomo.",
      d: "Uma âncora de GPI, que as prende à face externa da membrana.",
    },
    answer: "b",
    explanation:
      "As hidrolases lisossômicas recebem no Golgi a manose-6-fosfato; sem ela os receptores da rede trans não as separam, e elas seguem a via de secreção. A sequência sinal age antes, no RER; o sinal carboxiterminal é do peroxissomo; a âncora de GPI prende proteínas à membrana.",
    provenance: [S.golgiM6p, S.endossomoTardio],
  },
  {
    ...base,
    id: "aes1-cel-o06",
    topic: "Retículo endoplasmático liso",
    difficulty: 2,
    stem: "Um homem usa fenobarbital, um barbitúrico, há meses para epilepsia. O neurologista nota que a mesma dose controla menos as crises e precisa aumentá-la.",
    command: "A explicação celular mais provável é:",
    options: {
      a: "proliferação do retículo endoplasmático liso do hepatócito, com mais enzimas que metabolizam o fármaco.",
      b: "destruição dos lisossomos do hepatócito, que deixam de armazenar o fármaco.",
      c: "aumento do número de ribossomos livres no neurônio, que passam a degradar o fármaco.",
      d: "perda da assimetria da membrana do neurônio, que deixa de reconhecer o fármaco.",
    },
    answer: "a",
    explanation:
      "Barbitúricos fazem o REL do hepatócito crescer e aumentam as enzimas que os hidroxilam (citocromo P450): mais fármaco é destruído e a dose precisa subir. Lisossomos não armazenam o remédio, ribossomos não o degradam e a assimetria da membrana não explica a tolerância.",
    provenance: [S.relDetox, S.relCalcio],
  },
  {
    ...base,
    id: "aes1-cel-o07",
    topic: "Peroxissomos",
    difficulty: 2,
    stem: "Um recém-nascido tem alterações neurológicas, hepáticas e renais. A investigação confirma síndrome de Zellweger: os peroxissomos do fígado aparecem vazios, e as enzimas peroxissomais estão no citosol.",
    command: "O defeito está:",
    options: {
      a: "na síntese das enzimas peroxissomais pelos polirribossomos livres.",
      b: "na catalase, que deixa de decompor o peróxido de hidrogênio.",
      c: "na maquinaria que importa as enzimas para dentro do peroxissomo.",
      d: "na manose-6-fosfato que endereça as enzimas ao peroxissomo.",
    },
    answer: "c",
    explanation:
      "As enzimas são fabricadas (estão no citosol), mas mutações nas proteínas de importação impedem a entrada. Não falta uma enzima isolada, como na adrenoleucodistrofia; e a manose-6-fosfato é o endereço do lisossomo, não do peroxissomo.",
    provenance: [S.peroxissomos, S.peroxDoencas],
  },
  {
    ...base,
    id: "aes1-cel-o08",
    topic: "Mitocôndria",
    difficulty: 2,
    stem: "Uma mulher tem miopatia por mutação no DNA mitocondrial. O marido é saudável. Ela pergunta à geneticista qual o risco de transmissão.",
    command: "Assinale a afirmação correta.",
    options: {
      a: "Só os filhos homens podem herdar, porque o DNA mitocondrial acompanha o cromossomo Y.",
      b: "Os filhos podem herdar dela, porque as mitocôndrias do zigoto vêm do óvulo; a gravidade pode variar entre eles.",
      c: "Nenhum filho herda, porque as mitocôndrias do zigoto vêm do espermatozoide.",
      d: "Todos os filhos terão a mesma gravidade, porque cada mitocôndria tem uma única cópia de DNA.",
    },
    answer: "b",
    explanation:
      "A herança é materna. Como há várias cópias de DNA por mitocôndria e elas se repartem ao acaso nas divisões, a proporção de mitocôndrias defeituosas, e a gravidade, varia entre os filhos. O DNA mitocondrial não está no Y nem vem do espermatozoide.",
    provenance: [S.mitoGenoma, S.mitoDoencas],
  },
  {
    ...base,
    // Do piloto; passou para a aula de membrana (o id não muda).
    axisId: "membrana-plasmatica",
    id: "aes1-cel-o09",
    topic: "Fármacos e membrana",
    difficulty: 3,
    stem: "Dois fármacos têm o mesmo tamanho molecular. O primeiro é muito lipossolúvel e sem carga; o segundo é um íon de alta polaridade. Nenhum dos dois tem transportador conhecido na membrana das células-alvo.",
    command: "Qual a previsão correta sobre a entrada nas células?",
    options: {
      a: "Os dois atravessam igualmente, porque a membrana é permeável a moléculas pequenas.",
      b: "Só o iônico atravessa, porque as cabeças polares dos fosfolipídios o atraem para dentro.",
      c: "O lipossolúvel atravessa por difusão simples, a favor do gradiente; o iônico fica barrado pelo miolo apolar da bicamada.",
      d: "O lipossolúvel só atravessa com gasto de ATP, por ser apolar.",
    },
    answer: "c",
    explanation:
      "A bicamada é permeável a compostos apolares e quase impermeável a íons e moléculas polares, que teriam de deixar a camada de água para entrar no miolo hidrofóbico. A difusão simples não gasta ATP. O tamanho, sozinho, não decide.",
    provenance: [S.mosaicoLeh, S.difusaoSimples, S.barreiraPolar, S.permeabilidade],
  },
  {
    ...base,
    // Do piloto; passou para a aula de membrana (o id não muda).
    axisId: "membrana-plasmatica",
    id: "aes1-cel-o10",
    topic: "Assimetria da membrana",
    difficulty: 3,
    stem: "Em cultura, células em apoptose passam a ser englobadas por macrófagos. Um corante que se liga à fosfatidilserina, adicionado ao meio sem atravessar a membrana, marca só essas células.",
    command: "O que o experimento mostra?",
    options: {
      a: "A fosfatidilserina, normalmente na lâmina citosólica, passou para a face externa, o que sinaliza a apoptose.",
      b: "A fosfatidilserina, normalmente na face externa, foi destruída nas células saudáveis.",
      c: "As células em apoptose ganharam glicocálice na face interna da membrana.",
      d: "Os lipídios passaram a atravessar a bicamada sem catálise, o que é a regra nas células saudáveis.",
    },
    answer: "a",
    explanation:
      "Na célula saudável, flipases que gastam ATP mantêm a fosfatidilserina na lâmina citosólica; exposta fora, ela marca a célula para apoptose e engolfamento. O flip-flop sem catálise é muito lento, e não há glicocálice na face interna.",
    provenance: [S.bicamadaLeh, S.psExterna, S.flipFlop, S.flipases],
  },
  {
    ...base,
    id: "aes1-cel-o11",
    topic: "Antibióticos e organelas",
    difficulty: 3,
    stem: "O cloranfenicol é um antibiótico que inibe a síntese proteica bacteriana. Em células humanas cultivadas com ele, porém, as mitocôndrias perdem cristas, enquanto o restante da célula parece preservado.",
    command: "Qual a explicação mais coerente?",
    options: {
      a: "O cloranfenicol destrói o peptideoglicano da membrana mitocondrial.",
      b: "O cloranfenicol age no ribossomo 80S do citosol, igual ao bacteriano.",
      c: "O cloranfenicol rompe a membrana plasmática por ser lipossolúvel.",
      d: "A mitocôndria tem ribossomos 70S, semelhantes aos bacterianos, alvo do cloranfenicol; isso reforça a origem endossimbiótica da organela.",
    },
    answer: "d",
    explanation:
      "O cloranfenicol se liga à subunidade 50S do ribossomo 70S. A mitocôndria tem ribossomos desse tipo, uma das evidências da teoria endossimbiótica, e sua síntese proteica pode ser afetada. Mitocôndria não tem peptideoglicano, e o ribossomo 80S não é o alvo.",
    provenance: [S.ribossomos70, S.ribossomos80, S.endossimbioseMic, S.mitoDoencas],
  },
  {
    ...base,
    id: "aes1-cel-o12",
    topic: "Citoesqueleto",
    difficulty: 3,
    stem: "No mesmo esquema de quimioterapia, um paciente recebe vincristina, que impede a montagem dos microtúbulos, e depois paclitaxel (taxol), que os estabiliza. Um colega estranha usar fármacos de efeito oposto para o mesmo fim.",
    command: "Como os dois interrompem a divisão das células tumorais?",
    options: {
      a: "Ambos destroem os filamentos intermediários de queratina, que formam o fuso.",
      b: "Ambos impedem a formação do fuso mitótico: um porque desmonta os microtúbulos, outro porque esgota a tubulina livre ao estabilizá-los.",
      c: "A vincristina bloqueia a mitose e o taxol a acelera, e o efeito líquido é a morte celular.",
      d: "Ambos inibem os ribossomos que sintetizam tubulina.",
    },
    answer: "b",
    explanation:
      "O fuso depende do equilíbrio entre tubulina livre e polimerizada. Vincristina (como a colchicina) impede o crescimento do microtúbulo; o taxol estabiliza tudo e não sobra tubulina livre. Nos dois casos não há fuso. O fuso não é de queratina, e nenhum dos dois age no ribossomo.",
    provenance: [S.microtubulos],
  },
];

export const aes1Objetivas: BankQuestion[] = [...celula];
