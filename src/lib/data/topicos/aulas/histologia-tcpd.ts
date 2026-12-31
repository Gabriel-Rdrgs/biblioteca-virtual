import { GARTNER as G } from "@/lib/data/questions/histologia-fontes";
import { toSourceRefs, type Provenance } from "@/lib/domain/provenance";
import type { Lesson, SummaryBlock } from "@/lib/domain/topic-types";

/**
 * Aula: Tecido Conjuntivo Propriamente Dito (TCPD) e Variedades Especiais.
 * Baseada no Capítulo 6 do Gartner, integrando o Capítulo 5 e os Apêndices A e B
 * (Quadro Panorâmico e Compêndio de Colorações) do Tratado Ilustrado.
 */

const fontes = (...list: Provenance[]): SummaryBlock => ({
  type: "fontes",
  sources: toSourceRefs(list),
});

const q = (question: string, answer: string, ...src: Provenance[]) => ({
  q: question,
  a: answer,
  sources: toSourceRefs(src),
});

export const histologiaTcpd: Lesson = {
  areaId: "histologia",
  axisId: "tcpd",
  lead: "Frouxo, denso não modelado, denso modelado e variedades especiais (elástico, reticular e mucoso) — mais o quadro panorâmico e o compêndio de colorações de todos os conjuntivos.",
  reviewStatus: "pendente",
  next: [
    {
      kind: "topico",
      slug: "histologia-tecido-adiposo",
      why: "Seguir para o tecido adiposo unilocular e multilocular",
    },
    {
      kind: "topico",
      slug: "histologia-cartilagem",
      why: "Avançar para os conjuntivos especializados de sustentação",
    },
  ],
  sources: G,
  blocks: [
    {
      type: "panorama",
      items: [
        {
          eyebrow: "TCPD Clássico",
          title: "Frouxo (areolar), denso não modelado e denso modelado",
        },
        {
          eyebrow: "Variedades Especiais",
          title: "Tecido elástico, reticular (Prata+) e mucoso (gelatina de Wharton)",
        },
        {
          eyebrow: "Visão Panorâmica",
          title: "Comparativo integrado de todos os tecidos conjuntivos",
        },
        {
          eyebrow: "Atlas de Colorações",
          title: "HE, PAS, Prata, Orceína/Weigert, Azul de Toluidina, Wright e Sudan",
        },
      ],
    },
    {
      type: "secao",
      eyebrow: "Capítulo 5",
      title: "1. Tecido conjuntivo propriamente dito (TCPD)",
    },
    {
      type: "texto",
      text: "Todos os subtipos de TCPD compartilham os mesmos ingredientes estudados em [MEC, fibras e células](topico:histologia-conjuntivo-geral): células, SFA e fibras. O que muda radicalmente sua biofísica e aparência na lâmina é a **proporção relativa** e o **arranjo espacial** das fibras colágenas.",
    },
    {
      type: "cartoes",
      items: [
        {
          title: "1. Frouxo (areolar)",
          blocks: [
            {
              type: "texto",
              text: "Abundância de **SFA e fluido tecidual**, fibras frouxas em rede e **alta celularidade** (fibroblastos, macrófagos, mastócitos e transitórias). Forma a **lâmina própria** das mucosas e a **derme papilar**; palco do 1º ataque imune e do edema.",
            },
          ],
        },
        {
          title: "2. Denso não modelado",
          blocks: [
            {
              type: "texto",
              text: "Predomínio de feixes espessos de **colágeno tipo I orientados ao acaso**, resistindo à **tração multidirecional**. Presente na **derme reticular**, submucosa, cápsulas de órgãos e camada fibrosa externa do **periósteo** e do **pericôndrio**.",
            },
          ],
        },
        {
          title: "3. Denso modelado",
          blocks: [
            {
              type: "texto",
              text: "Feixes de colágeno I **paralelos e compactos** em um único eixo, alternados com fileiras de fibroblastos achatados (**tendões, ligamentos e aponeuroses**). Tração unidirecional máxima, porém **baixa vascularização** (reparo lento).",
            },
          ],
        },
      ],
    },
    {
      type: "destaque",
      tone: "prova",
      title: "Armadilhas clássicas do TCPD",
      text: "• **Periósteo e pericôndrio (camada externa):** são tecido conjuntivo **denso não modelado**.\n• **Por que o tendão cicatriza mal?** Pela escassa densidade de capilares sanguíneos entre os feixes paralelos compactos de colágeno tipo I.\n• **Na lâmina:** tendão tem feixes paralelos uniformes e núcleos em fileira reta; derme reticular mostra feixes rosados grossos cortados em todos os planos (longitudinal, oblíquo e transversal).",
    },
    fontes(G.conjuntivoFrouxoDenso, G.conjuntivoDensoModelado),
    {
      type: "secao",
      eyebrow: "Variedades especiais",
      title: "2. Tecidos elástico, reticular e mucoso",
    },
    {
      type: "tabela",
      caption: "Comparativo completo dos subtipos de TCPD e variedades especiais.",
      head: ["Subtipo", "Elemento predominante", "Organização microscópica", "Propriedade / função", "Localização clássica"],
      rows: [
        ["**Frouxo (areolar)**", "SFA e fluido intersticial", "Fibras frouxas + alta celularidade", "Nutrição epitelial, defesa inicial, edema", "Lâmina própria, derme papilar, hipoderme"],
        ["**Denso não modelado**", "Colágeno tipo I", "Feixes grosseiros em direções aleatórias", "Tração multidirecional", "Derme reticular, cápsulas, periósteo, pericôndrio"],
        ["**Denso modelado**", "Colágeno tipo I", "Feixes paralelos + núcleos em fileira", "Tração unidirecional extrema", "Tendões, ligamentos, aponeuroses"],
        ["**Elástico**", "Elastina + fibrilina", "Feixes curtos paralelos ou 40–70 lâminas fenestradas", "Distensibilidade e recolhimento passivo", "[Aorta](topico:histologia-aorta), ligamentos amarelos, cordas vocais"],
        ["**Reticular**", "Colágeno III glicosilado", "Rede argirófila (**Prata+ / PAS+**)", "Estroma de células linfoides e hematopoéticas", "Medula óssea, baço, linfonodos, fígado"],
        ["**Mucoso**", "Ácido hialurônico (SFA)", "Matriz gelatinosa abundante, poucas fibras", "Amortecimento e suporte embrionário", "**Gelatina de Wharton** (cordão umbilical), polpa dental jovem, humor vítreo"],
      ],
    },
    fontes(G.conjuntivoEspeciais, G.arteriaElastica),
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "tendao" } },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "pele" } },
    { type: "ligacao", link: { kind: "ferramenta", tool: "histologia", ref: "aorta" } },
    {
      type: "secao",
      eyebrow: "Apêndice A",
      title: "3. Quadro panorâmico integrado dos tecidos conjuntivos",
    },
    {
      type: "tabela",
      caption: "Visão transversal ligando TCPD, adiposo, cartilagem, osso e sangue.",
      head: ["Tecido", "Células-chave", "Matriz extracelular", "Vascularização", "Função principal"],
      rows: [
        ["**TCPD frouxo**", "Fibroblastos, macrófagos, mastócitos, transitórias", "SFA e fluido abundantes; fibras frouxas", "Rica", "Trocas, defesa inicial, reparo"],
        ["**TCPD denso modelado**", "Fibroblastos achatados paralelos", "Feixes paralelos de colágeno I", "**Escassa**", "Tração unidirecional (tendões)"],
        ["**[Adiposo branco](topico:histologia-tecido-adiposo)**", "Adipócito unilocular (anel de sinete)", "Escassa; fibras reticulares e lâmina externa", "Moderada", "Reserva, isolamento, leptina"],
        ["**Adiposo pardo**", "Adipócito multilocular (múltiplas gotas)", "Escassa; intensa rede capilar lobular", "**Muito rica**", "Termogênese (termogenina)"],
        ["**[Cartilagem hialina](topico:histologia-cartilagem)**", "Condroblastos e condrócitos em lacunas", "Colágeno II + agrecanos (80% água)", "**Avascular**", "Amortecimento, molde ósseo"],
        ["**[Osso](topico:histologia-tecido-osseo)**", "Osteoprogen., osteoblasto, osteócito, osteoclasto", "Colágeno I (35%) + hidroxiapatita (65%)", "Rica (Havers/Volkmann)", "Sustentação, reserva de 99% do Ca²⁺"],
        ["**[Sangue](topico:histologia-esfregaco-sangue)**", "Hemácias, leucócitos, plaquetas", "Plasma fluido (90% água, 9% proteínas)", "Circulante", "Transporte gasoso e defesa"],
      ],
    },
    fontes(G.conjuntivoFrouxoDenso, G.adiposo, G.cartilagem, G.ossoMatriz, G.sangueTecido),
    {
      type: "secao",
      eyebrow: "Apêndice B",
      title: "4. Compêndio completo de colorações histológicas",
    },
    {
      type: "tabela",
      caption: "Guia rápido de colorações de rotina e especiais nos tecidos conjuntivos.",
      head: ["Técnica / Corante", "Princípio / Afinidade", "O que evidencia nos conjuntivos"],
      rows: [
        ["**H&E**", "Hematoxilina (básica → azul) + Eosina (ácida → rosa)", "Núcleos e matriz cartilaginosa (azul); colágeno I, osso calcificado e hemácias (rosa); adipócito unilocular vazio"],
        ["**PAS**", "Grupos vic-glicol de carboidratos → **magenta**", "Membrana basal, matriz territorial cartilaginosa, fibras reticulares (colágeno III), vesículas de osteoblastos"],
        ["**Sais de Prata**", "Impregnação argêntica (argirofilia) → **negro**", "Fibras reticulares (colágeno III glicosilado) em baço, linfonodos e medula óssea"],
        ["**Orceína / Weigert**", "Afinidade seletiva por elastina", "Orceína: **castanho** | Weigert: **azul** — fibras elásticas e cartilagem elástica"],
        ["**Azul de Toluidina**", "**Metacromasia** diante de poliânions → **púrpura**", "Grânulos de mastócitos (heparina) e matriz cartilaginosa rica em GAGs sulfatados"],
        ["**Wright / Giemsa**", "Corantes de Romanovsky (azul de metileno + eosina + azures)", "Esfregaços sanguíneos: hemácias/eosinófilos (rosa), núcleos/basófilos (púrpura), citoplasma linfocitário (azul)"],
        ["**Sudan / Azul-de-Cresil**", "Sudan: lipossolúvel | Cresil: RNA ribossomal", "Sudan: lipídios em cortes congelados | Azul-de-cresil: retículo azulado em **reticulócitos**"],
      ],
    },
    fontes(G.mecMembranaBasal, G.mecReticularesElastinas, G.conjuntivoEspeciais, G.sangueEsfregaco),
    { type: "secao", title: "Para revisar" },
    {
      type: "perguntas",
      items: [
        q(
          "Por que tendões (denso modelado) têm reparo espontâneo lento e difícil?",
          "Pela **escassa vascularização capilar** entre os feixes paralelos compactos de colágeno tipo I.",
          G.conjuntivoDensoModelado,
        ),
        q(
          "Qual a diferença entre a derme papilar e a derme reticular quanto ao tipo de conjuntivo?",
          "A **derme papilar** é conjuntivo **frouxo** (logo abaixo da epiderme); a **derme reticular** é conjuntivo **denso não modelado** (feixes grossos em várias direções).",
          G.conjuntivoFrouxoDenso,
          G.pele,
        ),
        q(
          "Qual coloração revela a rede de fibras reticulares de um linfonodo?",
          "**Sais de prata** (impregnação argêntica em negro; fibras argirófilas de colágeno III) ou **PAS** (magenta).",
          G.mecReticularesElastinas,
          G.conjuntivoEspeciais,
        ),
        q(
          "Onde se encontra o tecido conjuntivo mucoso e qual seu principal componente?",
          "Na **gelatina de Wharton** do cordão umbilical (e na polpa dental jovem); predomina SFA gelatinosa rica em **ácido hialurônico**.",
          G.conjuntivoEspeciais,
        ),
        q(
          "Qual a diferença entre macrófagos como células fixas vs. transitórias?",
          "Existem como **fixos residentes** (ex.: células de Kupffer no fígado) e como **migrantes induzidos** derivados de monócitos circulantes.",
          G.conjuntivoCelulasFixas,
        ),
      ],
    },
  ],
};
