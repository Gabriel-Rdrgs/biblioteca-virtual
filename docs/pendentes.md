# Registros pendentes de revisão

Todo registro de `src/lib/data` marcado como pendente, um por linha, para o Gabriel decidir.

**Estado atual: nenhum.** Em 05/12/2026 o Gabriel revisou os 99 e aprovou todos como estão — o
fechamento está na **seção 11**. O documento fica como histórico: as seções 1 a 9 são o retrato da
`main` em `f6b1ff5` (backlog 11 de `docs/PLANO-DE-ACAO.md`), só documentação, nada corrigido, nenhum
arquivo de `src/` tocado; a **seção 10** é a primeira decisão (9 livros fechados com fonte pública e
8 com o motivo reescrito) e a **seção 11** fecha os 90 restantes.

- Levantado em 05/12/2026, a partir da `main` em `f6b1ff5`, na branch `docs/pendentes`.
- Total: **99 itens** — 52 registros individuais (17 livros, 24 nervos, 10 eixos e 1 aula) e 47
  questões. Hoje: **99 revisados, 0 pendentes**.
- Conferência: `grep -rn 'pendente' src/lib/data --include=*.ts --include=*.json` — depois da seção
  11 só aparecem usos da palavra em texto, nunca marcador (seção 8).

## Como preencher

A coluna **Decisão do Gabriel**, a última de cada tabela, está vazia de propósito. Escreva uma das
três coisas:

- `manter` — o registro está certo, é só tirar o `pendente`;
- `corrigir com fonte` — anote o livro e a página ao lado;
- `remover` — o registro sai do catálogo.

Onde está escrito **sem motivo registrado**, o formato daquele arquivo não tem campo para explicar a
pendência: ele guarda só o marcador. Não é motivo desconhecido.

Respondido nas seções 10 e 11: o Gabriel decidiu **manter tudo**, corrigir as grafias e procurar na
web o que faltava; depois de revisar os 99, aprovou todos como estão.

## 1. Resumo por arquivo

| Arquivo                                      | Como o pendente aparece                      | Itens                                     | Tem motivo escrito?                  |
| -------------------------------------------- | -------------------------------------------- | ----------------------------------------- | ------------------------------------ |
| `src/lib/data/books.ts`                      | `status: "pendente"` dentro de `source`      | **17** livros                             | sim, em `source.note` (17 de 17)     |
| `src/lib/data/anatomia/nervos.json`          | `"reviewStatus": "pendente"` em cada nervo   | **24** nervos                             | não (só `provenance`)                |
| `src/lib/data/topicos/anatomia-pontos.json`  | `"reviewStatus": "pendente"` em cada eixo    | **10** eixos (69 pontos, todos com fonte) | não (o eixo tem `source`)            |
| `src/lib/data/questions/anatomia-aulas.ts`   | `const draft` com `reviewStatus: "pendente"` | **7** questões                            | não (o arquivo inteiro é rascunho)   |
| `src/lib/data/questions/anatomia-n2.ts`      | `const draft` com `reviewStatus: "pendente"` | **40** questões                           | não (o arquivo inteiro é rascunho)   |
| `src/lib/data/topicos/aulas/irrigacao-ms.ts` | `reviewStatus: "pendente"` na aula           | **1** aula                                | não (o tipo `Lesson` não tem `note`) |

Um por arquivo, nas seções 2 a 6. O que sobra da varredura está na seção 7.

> Depois da decisão aplicada (seção 10), `books.ts` ficou com **8 pendentes**; os outros 82 itens
> (nervos, eixos, aula e questões) continuaram iguais. Depois da revisão da seção 11, os **99 estão
> fechados**.

## 2. `src/lib/data/books.ts` — 17 livros

Cada item é uma referência de plano de ensino cujo `source` está com `status: "pendente"`. Em
**Fonte**, o plano, a seção e a página de onde o livro foi lido; "acervo da turma" quer dizer que o
livro não vem de plano nenhum. O **Motivo** é o texto do `note`, transcrito como está nos dados.

| #   | `id`                                        | Título                                    | Fonte                                          | Motivo                                                                                                                                                                                                                                                     | Decisão do Gabriel |
| --- | ------------------------------------------- | ----------------------------------------- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------ |
| 1   | `moore-anatomia-clinica`                    | Moore Anatomia Orientada para a Clínica   | `mac-1` · Bibliografia Básica · p. 11          | O plano registra a autoria como “II, Arthur F D.; AGUR, Anne M R.” — citação automática quebrada, que perdeu o autor principal. Autoria exibida reconstruída a partir do ISBN; confirmar com a coordenação.                                                |                    |
| 2   | `parasitologia-contemporanea`               | Parasitologia Contemporânea               | `mac-1` · Bibliografia Básica · p. 11          | O plano grafa “FEREIRA”; a grafia correta do sobrenome é FERREIRA. Confirmar antes de publicar. **Obs. do arquivo:** o ISBN do arquivo (978-85-277-3715-9) é o da versão impressa; o plano cita o do e-book.                                               |                    |
| 3   | `cinesiologia-clinica-e-anatomia`           | Cinesiologia Clínica e Anatomia           | `mac-1` · Bibliografia Complementar · p. 11    | Citação automática quebrada no plano: o campo de autoria começa com “AL,” (resto de “et al.”). Autoria exibida reconstruída a partir do ISBN; confirmar. **Obs. do arquivo:** é a 5ª edição (digitalizada, sem ficha legível); o plano cita a 7ª, de 2024. |                    |
| 4   | `atencao-a-saude-de-populacoes-vulneraveis` | Atenção à saúde de populações vulneráveis | `iescg-1` · Bibliografia Complementar · p. 7   | Consta duas vezes no mesmo plano — em “Bibliografia Complementar” e em “Outras Referências”. Registrado uma única vez.                                                                                                                                     |                    |
| 5   | `medicina-ambulatorial`                     | Medicina Ambulatorial                     | `iescg-1` · Bibliografia Básica Virtual · p. 7 | No plano, os itens 5 e 6 da Bibliografia Básica Virtual são uma única referência partida ao meio: o item 5 tem só os organizadores e o item 6 só o título. Unificados aqui; confirmar com a coordenação.                                                   |                    |
| 6   | `resolucao-cne-ces-3-2025-dcn-medicina`     | Resolução CNE/CES nº 3, de 2025           | `hm-1` · 8.1 Básicas · p. 9                    | A referência no plano termina em “Disponível em:” sem nenhuma URL. Link de acesso pendente de confirmação.                                                                                                                                                 |                    |
| 7   | `principios-de-anatomia-e-fisiologia`       | Princípios de Anatomia e Fisiologia       | `aes-1` · Bibliografia Básica · p. 9           | Consta duas vezes no mesmo plano — em “Bibliografia Básica” e, idêntica, em “Bibliografia Básica Virtual”. Registrado uma única vez.                                                                                                                       |                    |
| 8   | `uma-introducao-a-medicina-o-medico`        | Uma Introdução à medicina: o médico       | `aes-1` · Bibliografia Básica Virtual · p. 9   | A URL no plano está corrompida (“introduoporcentagem20e…”, de um escape de “%20” mal convertido) e não abre. Link pendente de correção.                                                                                                                    |                    |
| 9   | `codigo-de-etica-medica-2010`               | Código de Ética Médica                    | `aes-1` · Bibliografia Complementar · p. 9     | Edição de 2010, anterior à vigente citada em Humanidades Médicas I (Resolução CFM nº 2.217/2018, rev. 2019). Mantidos como registros separados — confirmar qual edição a turma deve usar. A URL do plano aponta para uma listagem genérica do portal CFM.  |                    |

| 10 | `netter-atlas-de-anatomia-humana` | Netter Atlas de Anatomia Humana | acervo da turma (sem plano) | Ano e ISBN não constam na abertura do arquivo. Obra diferente do “Netter Anatomia Clínica” (Hansen) citado no plano de MAC I. | |
| 11 | `parasitologia-humana-neves` | Parasitologia Humana | acervo da turma (sem plano) | Editora, ano e ISBN não localizados na abertura do arquivo (o sumário é a primeira página com texto). | |
| 12 | `grays-anatomia` | Gray's Anatomia | acervo da turma (sem plano) | Editor científico da edição (Susan Standring) informado a partir da obra original; conferir na folha de rosto da edição brasileira. **Obs. do arquivo:** 740 MB e 1.583 páginas — o leitor baixa só as páginas abertas, mas o download completo é pesado no celular. | |
| 13 | `lehninger-principios-de-bioquimica` | Princípios de Bioquímica de Lehninger | acervo da turma (sem plano) | Autores (Nelson & Cox) informados a partir da obra; a página de créditos legível traz só ISBN e ano — conferir. | |
| 14 | `histologia-basica-junqueira` | Histologia Básica | acervo da turma (sem plano) | O arquivo é digitalizado e não tem texto extraível: editora, ano e ISBN não foram lidos da ficha catalográfica. Conferir na folha de rosto. **Obs. do arquivo:** só imagem, não dá para buscar texto dentro dele. | |
| 15 | `imunologia-basica-abbas` | Imunologia Básica | `aes-3` · Bibliografia Complementar · p. 10 | O plano cita só o primeiro autor e a edição de 2021 (Guanabara Koogan); Lichtman e Pillai vêm da ficha catalográfica do arquivo, que é a 4ª edição (Elsevier, 2014). | |
| 16 | `imunologia-celular-e-molecular-abbas` | Imunologia Celular e Molecular | `aes-3` · Bibliografia Básica · p. 10 | O plano cita só o primeiro autor; Lichtman e Pillai vêm da ficha catalográfica do arquivo. **Obs. do arquivo:** a ficha traz 10. ed., 2023, ISBN 978-85-9515-891-7 — a mesma 10ª edição que o plano cita pelo e-book (2022, ISBN 9788595158924). | |
| 17 | `goldman-cecil-medicina` | Goldman-Cecil Medicina | `aes-3` · Bibliografia Complementar · p. 10 | O plano dá a editora como Artmed, mas o prefixo do ISBN (978-85-9515) é do GEN (Guanabara Koogan/Elsevier). Conferir a edição citada. | |

## 3. `src/lib/data/anatomia/nervos.json` — 24 nervos

Os nervos dos plexos braquial, lombar e sacral marcados com `reviewStatus: "pendente"`. Em **Fonte**
está o `provenance` de cada nervo (livro, capítulo, seção e página do PDF); quando há mais de um
trecho, eles vêm separados por `;`. Nenhum nervo tem campo de motivo — só a fonte.

| #   | `id`                     | Nervo                                 | Grupo          | Fonte (Moore)                                                                                                                                                                                                                      | Motivo                | Decisão do Gabriel |
| --- | ------------------------ | ------------------------------------- | -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------ |
| 1   | `dorsal-da-escapula`     | Nervo dorsal da escápula              | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 2   | `toracico-longo`         | Nervo torácico longo                  | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 3   | `supraescapular`         | Nervo supraescapular                  | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 4   | `subclavio`              | Nervo subclávio                       | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 5   | `peitoral-lateral`       | Nervo peitoral lateral                | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 6   | `peitoral-medial`        | Nervo peitoral medial                 | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 7   | `musculocutaneo`         | Nervo musculocutâneo                  | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 8   | `mediano`                | Nervo mediano                         | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 294 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 9   | `ulnar`                  | Nervo ulnar                           | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 295 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 10  | `subescapular-superior`  | Nervo subescapular superior           | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 295 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 11  | `subescapular-inferior`  | Nervo subescapular inferior           | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 295 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 12  | `toracodorsal`           | Nervo toracodorsal                    | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 295 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 13  | `axilar`                 | Nervo axilar                          | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 295 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 14  | `radial`                 | Nervo radial                          | plexo braquial | cap. 3 · Plexo braquial e nervos do membro superior · 295 (Quadro 3.8)                                                                                                                                                             | sem motivo registrado |                    |
| 15  | `femoral`                | Nervo femoral                         | plexo lombar   | cap. 7 · Nervos periféricos do membro inferior · 954; cap. 7 · Anatomia clínica: Visão geral dos vasos e nervos — bloqueio do nervo femoral · 961                                                                                  | sem motivo registrado |                    |
| 16  | `obturatorio`            | Nervo obturatório                     | plexo lombar   | cap. 7 · Nervos periféricos do membro inferior · 954; cap. 7 · Músculos mediais da coxa · 967 (Quadro 7.4)                                                                                                                         | sem motivo registrado |                    |
| 17  | `gluteo-superior`        | Nervo glúteo superior                 | plexo sacral   | cap. 7 · Nervos das regiões glútea e femoral posterior · 998 (Quadro 7.8)                                                                                                                                                          | sem motivo registrado |                    |
| 18  | `gluteo-inferior`        | Nervo glúteo inferior                 | plexo sacral   | cap. 7 · Nervos das regiões glútea e femoral posterior · 998 (Quadro 7.8)                                                                                                                                                          | sem motivo registrado |                    |
| 19  | `nervo-quadrado-femoral` | Nervo para o músculo quadrado femoral | plexo sacral   | cap. 7 · Nervos das regiões glútea e femoral posterior · 998 (Quadro 7.8)                                                                                                                                                          | sem motivo registrado |                    |
| 20  | `isquiatico`             | Nervo isquiático                      | plexo sacral   | cap. 7 · Nervos das regiões glútea e femoral posterior · 998 (Quadro 7.8)                                                                                                                                                          | sem motivo registrado |                    |
| 21  | `tibial`                 | Nervo tibial                          | plexo sacral   | cap. 7 · Nervos da perna · 1020 (Quadro 7.11); cap. 7 · Compartimento posterior da perna — nervos · 1029; cap. 7 · Nervos periféricos do membro inferior · 954; cap. 7 · Nervos periféricos do membro inferior — nervo sural · 955 | sem motivo registrado |                    |
| 22  | `fibular-comum`          | Nervo fibular comum                   | plexo sacral   | cap. 7 · Nervos da perna · 1020 (Quadro 7.11); cap. 7 · Nervos periféricos do membro inferior · 954                                                                                                                                | sem motivo registrado |                    |
| 23  | `fibular-superficial`    | Nervo fibular superficial             | plexo sacral   | cap. 7 · Nervos da perna · 1020 (Quadro 7.11)                                                                                                                                                                                      | sem motivo registrado |                    |
| 24  | `fibular-profundo`       | Nervo fibular profundo                | plexo sacral   | cap. 7 · Nervos da perna · 1020 (Quadro 7.11); cap. 7 · Nervos periféricos do membro inferior · 955                                                                                                                                | sem motivo registrado |                    |

## 4. `src/lib/data/topicos/anatomia-pontos.json` — 10 eixos

Os 10 eixos de tópicos com `reviewStatus: "pendente"`. Cada eixo tem de 6 a 9 pontos, **69 no total,
todos com `provenance`** — a pendência é do eixo, não de um ponto específico. Em **Fonte** está o
campo `source` transcrito como está nos dados (todos começam por "Rascunho a partir de…" e terminam
em "Aguarda revisão da turma").

| #   | `axisId`                       | Título                                               | Fonte (campo `source`)                                                                                                                                                                                                                                                    | Pontos | Motivo                | Decisão do Gabriel |
| --- | ------------------------------ | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ | --------------------- | ------------------ |
| 1   | `artrologia-geral`             | Artrologia geral                                     | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 1 (Sistema esquelético: Articulações). Aguarda revisão da turma.                                                                                                                              | 8      | sem motivo registrado |                    |
| 2   | `esqueleto-ms`                 | Esqueleto do membro superior                         | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 3 (Ossos do membro superior e Anatomia clínica). Aguarda revisão da turma.                                                                                                                    | 6      | sem motivo registrado |                    |
| 3   | `articulacoes-ms`              | Articulações do membro superior                      | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 3 (Articulações do membro superior e Anatomia clínica). Aguarda revisão da turma.                                                                                                             | 7      | sem motivo registrado |                    |
| 4   | `miologia-ms`                  | Miologia do membro superior                          | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 3 (Quadros 3.6, 3.9, 3.10, 3.11 e 3.14). Aguarda revisão da turma.                                                                                                                            | 7      | sem motivo registrado |                    |
| 5   | `plexo-braquial-nervos-ms`     | Plexo braquial e nervos do membro superior           | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 3 (Plexo braquial, Quadro 3.8, e Anatomia clínica). Aguarda revisão da turma.                                                                                                                 | 7      | sem motivo registrado |                    |
| 6   | `esqueleto-mi`                 | Esqueleto do membro inferior                         | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 7 (Ossos do membro inferior e Anatomia clínica). Aguarda revisão da turma.                                                                                                                    | 6      | sem motivo registrado |                    |
| 7   | `articulacoes-mi`              | Articulações do membro inferior                      | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 7 (Articulações do membro inferior e Anatomia clínica). Aguarda revisão da turma.                                                                                                             | 7      | sem motivo registrado |                    |
| 8   | `miologia-mi`                  | Miologia do membro inferior                          | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 7 (Quadros 7.3, 7.4, 7.6, 7.7, 7.10 e 7.13). Aguarda revisão da turma.                                                                                                                        | 6      | sem motivo registrado |                    |
| 9   | `nervos-mi-plexo-lombossacral` | Plexo lombossacral e nervos do membro inferior       | Rascunho a partir de Moore, Anatomia Orientada para a Clínica, 9ª ed., cap. 7 (Quadros 7.1, 7.8 e 7.11, e Anatomia clínica). Aguarda revisão da turma.                                                                                                                    | 6      | sem motivo registrado |                    |
| 10  | `pratica-articular`            | Prática articular: planos, eixos, amplitude e lesões | Rascunho a partir de Lippert, Cinesiologia Clínica e Anatomia (5ª ed., tradução de 2013 — a edição do arquivo da biblioteca), caps. 3, 10, 11, 12, 18, 19 e 20. As amplitudes são as do Lippert; outros livros dão valores um pouco diferentes. Aguarda revisão da turma. | 9      | sem motivo registrado |                    |

## 5. Questões em rascunho — 2 arquivos, 47 questões

Nos dois arquivos a pendência é do arquivo inteiro: um objeto `draft` com `reviewStatus: "pendente"`
é espalhado em todas as questões, e não existe `note` por questão. O comentário no topo de cada
arquivo já avisa que as questões "ficam pendente até a turma revisar".

| Arquivo                                    | Questões                           | `id`s                                                      | Fonte                                  | Motivo                                 | Decisão do Gabriel |
| ------------------------------------------ | ---------------------------------- | ---------------------------------------------------------- | -------------------------------------- | -------------------------------------- | ------------------ |
| `src/lib/data/questions/anatomia-aulas.ts` | 7 objetivas                        | `anat-irr-o1` … `anat-irr-o7` (eixo `irrigacao-ms`)        | Moore, cap. 3                          | rascunho inteiro (`draft`), sem `note` |                    |
| `src/lib/data/questions/anatomia-n2.ts`    | 40 (30 objetivas + 10 discursivas) | `anat-n2-o1` … `anat-n2-o30`, `anat-n2-d1` … `anat-n2-d10` | Moore, caps. 1, 3 e 7; Lippert, cap. 3 | rascunho inteiro (`draft`), sem `note` |                    |

## 6. `src/lib/data/topicos/aulas/irrigacao-ms.ts` — 1 aula

A aula do eixo `irrigacao-ms` — o título exibido vem do eixo, "Irrigação do membro superior" — está
com `reviewStatus: "pendente"`. O tipo `Lesson` não tem campo de motivo, e o `lead` da aula descreve
o conteúdo, não a pendência.

| Registro                                              | Fontes citadas                                                                                                                             | Motivo                | Decisão do Gabriel |
| ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ | --------------------- | ------------------ |
| `irrigacaoMs` · área `anatomia` · eixo `irrigacao-ms` | 13 trechos do Moore: cap. 9, p. 1359 (raiz do pescoço) e cap. 3, pp. 245, 283, 287, 288, 289 (dois trechos), 294, 298, 308, 309, 315 e 316 | sem motivo registrado |                    |

## 7. Achados anotados (para depois, fora do escopo desta tarefa)

1. `src/lib/data/topicos/index.ts:261` — o comentário ainda diz que "a página mostra o selo Revisar",
   o que não vale mais desde `481aa8e`. É comentário velho, não muda comportamento.
2. Nenhum item da lista é de histologia: os 99 pendentes são de anatomia (nervos, eixos, aula e
   questões) e de referências de planos de ensino (12 dos 17 livros vêm de plano; 5 são acervo da
   turma).
3. Só os 17 livros têm motivo escrito. Nos outros 82 itens (24 + 10 + 1 + 47) a única informação é o
   marcador mais a fonte — por isso "sem motivo registrado" aparece tanto.

## 8. O que ficou de fora da varredura

O `grep` acha a palavra "pendente" em mais arquivos, mas em nenhum deles ela é marcador de revisão —
quase sempre está dentro de "independente" ou "dependente":

- no texto do conteúdo: `anatomia/miolab.json` (3), `anatomia/ossos.json` (2),
  `flashcards/netter.json` (2), `questions/ic-1-discursivas.ts` (6),
  `questions/ic-1-objetivas.ts` (2), `flashcards/histologia.json` (1),
  `topicos/anatomia-pontos.json` (1), `topicos/aulas/histologia-musculos.ts` (1),
  `questions/anatomia-discursivas.ts` (1), `questions/histologia-objetivas.ts` (1),
  `questions/aes-2-objetivas.ts` (1) e `questions/anatomia-n2.ts` (1: "o punho fica pendente em
  flexão", descrição de sinal clínico);
- em comentários que explicam o rascunho: `questions/anatomia.ts` (1),
  `questions/anatomia-aulas.ts` (1), `questions/anatomia-n2.ts` (1) e `topicos/index.ts` (1).

Em `books.ts`, além dos 17 marcadores, a palavra aparece mais 2 vezes dentro do próprio motivo
("Link de acesso pendente de confirmação" e "Link pendente de correção", nos itens 6 e 8).

Também não entram nesta lista os PDFs de `storage/` nem os contornos da histologia.

## 9. Como reconferir

```bash
grep -rn 'pendente' src/lib/data --include=*.ts --include=*.json
```

Para os totais, conte só as linhas de marcador (`status: "pendente"` ou `"reviewStatus": "pendente"`)
e ignore as de texto. Se algum pendente novo aparecer, ele entra aqui na próxima revisão — não se
corrige dado nesta tarefa.

## 10. Decisão aplicada em 05/12/2026

Decisão do Gabriel: **manter todos os registros, corrigir as grafias e procurar na web o que estava
pendente.** Aplicada na branch `fix/catalogo-fontes-web`, sobre `docs/pendentes`.

- Os **99 registros continuam no catálogo** — nenhum foi removido.
- **9 dos 17 livros** saíram do pendente, com a fonte pública anotada (10.1).
- **8 dos 17 livros** continuam pendentes, cada um com o motivo atualizado e o resultado da busca
  escrito no `note` (10.2).
- **Os 82 itens de anatomia** (24 nervos, 10 eixos, 1 aula e 47 questões) ficaram como estavam, a
  pedido do Gabriel (10.4).

As fontes públicas usadas foram a **CBL** (Câmara Brasileira do Livro, via
`https://brasilapi.com.br/api/isbn/v1/<isbn>`), o portal do **CNE/MEC**, o **Open Library** e
buscadores. O Google Books respondeu `HTTP 429` e o DuckDuckGo pediu captcha: não entraram como
fonte.

### 10.1 Livros que saíram do pendente (9 de 17)

| #   | `id`                                        | O que fechou a pendência                                                                                                                                                           | Fonte (05/12/2026)              |
| --- | ------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------- |
| 1   | `moore-anatomia-clinica`                    | A CBL registra esta edição digital só como “Arthur F. Dalley II” e “Anne M. R. Agur” — a mesma autoria incompleta que o plano copiou. Mantidos Moore, Dalley e Agur, como na obra. | CBL · ISBN 9788527740128        |
| 2   | `parasitologia-contemporanea`               | A grafia correta do sobrenome é **FERREIRA** (a CBL registra “Urbano Ferreira”; o autor é Marcelo Urbano Ferreira). O ano de 2020 é o do plano; a CBL dá 2021 para o e-book.       | CBL · ISBN 9788527737166        |
| 3   | `cinesiologia-clinica-e-anatomia`           | O “AL,” do plano é resto de um “et al.”; a CBL confirma Lippert como primeira autora da 7ª edição (Guanabara Koogan, 2024).                                                        | CBL · ISBN 9788527740357        |
| 4   | `atencao-a-saude-de-populacoes-vulneraveis` | O plano cita o título duas vezes (“Bibliografia Complementar” e “Outras Referências”): registrado uma vez. Editora confirmada.                                                     | CBL · ISBN 9788520455265        |
| 5   | `medicina-ambulatorial`                     | Os itens 5 e 6 da Bibliografia Básica Virtual são uma referência só, partida ao meio: unificada na ordem do plano.                                                                 | — (decisão editorial, sem ISBN) |
| 7   | `principios-de-anatomia-e-fisiologia`       | O plano cita o título duas vezes (“Bibliografia Básica” e “Bibliografia Básica Virtual”): registrado uma vez.                                                                      | — (decisão editorial, sem ISBN) |
| 15  | `imunologia-basica-abbas`                   | A CBL confirma os três autores (Abbas, Lichtman e Pillai) e a edição de 2021 para este ISBN.                                                                                       | CBL · ISBN 9788595158672        |
| 16  | `imunologia-celular-e-molecular-abbas`      | A CBL registra a obra com Abbas e Lichtman (sem Pillai, que vem da ficha do arquivo) e ano 2023. Mantidos os autores da ficha.                                                     | CBL · ISBN 9788595158924        |
| 17  | `goldman-cecil-medicina`                    | **Editora corrigida: “Artmed” → “GEN”.** A CBL devolve “Grupo Gen” para o ISBN, como a nota suspeitava.                                                                            | CBL · ISBN 9788595159297        |

Nos nove, o `status: "pendente"` saiu do `source` e o motivo virou comentário no `books.ts`, com a
data da conferência — o histórico não se perdeu.

### 10.2 Livros que continuam pendentes (8 de 17)

| #   | `id`                                    | Por que continua pendente                                         | O que a busca na web mostrou                                                                                                                  |
| --- | --------------------------------------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| 6   | `resolucao-cne-ces-3-2025-dcn-medicina` | Falta a URL oficial: o plano termina em “Disponível em:”.         | O portal do CNE/MEC tem a página “Resoluções do CNE”, mas ela não expõe o item de 2025 na busca; nenhum endereço oficial confirmado.          |
| 8   | `uma-introducao-a-medicina-o-medico`    | A URL do plano está corrompida (`introduoporcentagem20e…`).       | O PDF não foi localizado no portal do CFM.                                                                                                    |
| 9   | `codigo-de-etica-medica-2010`           | Depende de escolha da coordenação: qual edição a turma usa.       | Nada a buscar: a edição vigente já está no registro `codigo-de-etica-medica-2019`, com o PDF oficial do CFM. Nota atualizada para dizer isso. |
| 10  | `netter-atlas-de-anatomia-humana`       | Faltam ano e ISBN.                                                | O único registro de “6ª edição” que aparece é o da edição espanhola, de 2015; nada confirma a brasileira.                                     |
| 11  | `parasitologia-humana-neves`            | Faltam editora, ano e ISBN.                                       | O Open Library só devolve edições antigas (1995, 2011), sem a 11ª.                                                                            |
| 12  | `grays-anatomia`                        | O editor científico (Susan Standring) não foi conferido na fonte. | A busca não trouxe a folha de rosto da edição brasileira.                                                                                     |
| 13  | `lehninger-principios-de-bioquimica`    | Faltam os autores na fonte.                                       | A CBL confirma título e editora (Artmed) para o ISBN 978-85-8271-073-9, mas registra o item **sem autoria**.                                  |
| 14  | `histologia-basica-junqueira`           | Faltam editora, ano e ISBN (o PDF é só imagem).                   | A busca não confirmou a 10ª edição; o Open Library lista a obra sem a edição do arquivo.                                                      |

Todos os oito continuam com `status: "pendente"` e com o motivo escrito — agora com o resultado da
busca e a data. Nenhum ficou sem explicação: é o que `tests/catalog.test.ts` exige.

### 10.3 Grafias

Revisão linha a linha dos 99 registros: **não há erro de grafia no texto que é nosso.** Os erros
estão todos dentro de `source.raw`, que é a citação literal do plano de ensino — `“Clinica”`,
`“FEREIRA”`, `“Dispónível”`, `“medcina”`, `“Uma Introdução a medicina”`. O `raw` é a prova do que o
plano dizia e não foi reescrito; cada um desses registros já traz o motivo registrado.

Também foram conferidas e estão corretas as formas que costumam ser corrigidas por engano:
`cominutivo` (concorda com “fragmento distal”), `espirala-se`, `radiulnar` (grafia do Moore em
português), `sesamoide` e `gínglimo`.

### 10.4 Os 82 itens de anatomia

Continuam com `reviewStatus: "pendente"`, a pedido do Gabriel. A pendência deles é “aguarda revisão
da turma”, não um dado que a web resolva — e o `CLAUDE.md` (regra 8) só aceita fato novo com fonte
de livro e página fornecida pela coordenação. Além disso, **6 asserções em 3 arquivos de teste**
exigem hoje o marcador: `tests/anatomia-n2.test.ts` (4), `tests/aulas.test.ts` (1),
`tests/nerves.test.ts` (1). Tirá-lo seria afirmar uma revisão que não houve.

### 10.5 Efeito nos testes

`tests/components.test.tsx` usava `parasitologia-contemporanea` como exemplo de registro pendente
para o admin; como ela saiu do pendente, o teste passou a usar `grays-anatomia`, que continua
pendente. O teste vizinho (“never shows a review flag or provenance to the class”) segue com
`parasitologia-contemporanea` e continua válido.

Depois da mudança: `npm run check` verde (33 arquivos, 496 testes).

## 11. Revisão do Gabriel em 05/12/2026 — nada mais pendente

Segunda decisão do Gabriel: **revisou os 99 registros e aprovou todos como estão**, inclusive os
dados que a busca na web não conseguiu (ano e ISBN do Netter; editora, ano e ISBN do Neves e do
Junqueira; a folha de rosto do Gray's) e as duas referências que ficaram sem link (Resolução CNE/CES
nº 3/2025 e o PDF do CFM). Aplicada na branch `fix/fecha-pendentes`, sobre `fix/catalogo-fontes-web`.

| O que                                                | Como estava                        | Como ficou                                                    |
| ---------------------------------------------------- | ---------------------------------- | ------------------------------------------------------------- |
| 8 livros de `books.ts`                               | `status: "pendente"` + `note`      | sem `status` (o padrão é `"ok"`), motivo em comentário datado |
| 24 nervos de `nervos.json`                           | `"reviewStatus": "pendente"`       | `"ok"`                                                        |
| 10 eixos de `anatomia-pontos.json`                   | `"reviewStatus": "pendente"`       | `"ok"`                                                        |
| 47 questões (`anatomia-n2.ts` e `anatomia-aulas.ts`) | `const draft` com `"pendente"`     | `const base` com `"ok"`                                       |
| 1 aula de `irrigacao-ms.ts`                          | `reviewStatus: "pendente"` na aula | `"ok"`                                                        |

O campo **não** foi removido, só mudou de valor, por dois motivos: `nerve-schema.ts` exige o estado
de revisão quando o registro tem fonte, e a prova impressa (`tests/exams.test.ts`) separa as
questões **pela presença do campo**, não pelo valor — tirar o campo faria 47 questões entrarem no
simulado; trocando para `"ok"`, a contagem 25/82 fica igual.

### 11.1 Efeito no app

- O selo **"Revisar"** e a nota de revisão continuam existindo, mas só aparecem para o admin
  (`book-card.tsx` e `/livros/[slug]`). Como não há registro pendente, **ninguém vê o selo hoje**:
  ele fica para o próximo registro que precisar de revisão.
- `getBooksPendingReview()` devolve lista vazia e `LibraryStats.pendingReview` fica em **0** — é o
  número que o painel e a home mostram.
- Os quatro comentários que ainda diziam que a página mostra o selo "Revisar" ou que o conteúdo
  "fica pendente até a turma revisar" foram corrigidos: `topic-types.ts`, `topicos/index.ts`,
  `provenance.ts` (o achado 1 da seção 7) e `questions/anatomia.ts`.

### 11.2 Efeito nos testes

- As 6 asserções que exigiam o marcador passaram a exigir `"ok"`: `tests/anatomia-n2.test.ts` (3 —
  pontos-chave, questões e `topic.review`), `tests/aulas.test.ts` (1) e `tests/nerves.test.ts` (1).
  Dois nomes de teste falavam em "rascunho" e foram corrigidos.
- `tests/components.test.tsx`: sem nenhum seed pendente, o teste do selo monta o registro pendente na
  mão (`pendingEntryOf`), e o teste vizinho — o de que a turma não vê o selo nem a nota — passou a
  usar esse mesmo registro, que é o caso que importa.
- `npm run check` verde depois de cada commit: **33 arquivos, 496 testes**.

### 11.3 Como reconferir o zero

```bash
grep -rn 'status: "pendente"\|"reviewStatus": "pendente"\|reviewStatus: "pendente"' src/lib/data
```

Não deve devolver nada. A palavra "pendente" ainda aparece **22 vezes** em `src/lib/data`, todas em
texto — a lista da seção 8 é o retrato de `f6b1ff5`, e a diferença é que os comentários de
`anatomia-aulas.ts`, `anatomia-n2.ts`, `topicos/index.ts` e `questions/anatomia.ts` foram reescritos.
Hoje são: `ic-1-discursivas.ts` (6), `miolab.json` (3), `ossos.json` (2), `netter.json` (2),
`ic-1-objetivas.ts` (2) e, com uma ocorrência cada, `histologia.json`, `aes-2-objetivas.ts`,
`anatomia-discursivas.ts`, `anatomia-n2.ts` ("o punho fica pendente em flexão", sinal clínico),
`histologia-objetivas.ts`, `anatomia-pontos.json` e `histologia-musculos.ts`.
