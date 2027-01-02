# 02.10 — Auditoria de Qualidade do Conteúdo (com Rubrica 0–100 por Disciplina)

> **Navegação:** [← Segurança](./02-auditoria-09-seguranca-privacidade.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Plano de Conteúdo Próprio](./06-plano-conteudo-proprio-e-licencas.md) · [Próxima: Pedagogia →](./02-auditoria-11-pedagogia-aprendizagem.md)

## 1. Inventário Quantitativo Real do Acervo (FATO)

| Tipo de Conteúdo | Total | Detalhamento / Cobertura |
|---|---:|---|
| **Livros catalogados** (`books.ts`) | 143 | 90 visíveis, 53 ocultos; 28 com PDF (`class_only`), 62 `public`, 53 `reference_only`; **61 visíveis com `reviewStatus: "pendente"`** (diverge de `README.md:90` que cita 0 pendentes!). |
| **Tópicos de estudo** (`topicos/`) | 106 | **64 completos (60,4%)** · **42 rascunhos `draft: true` (39,6%)**; **0/106** usam `Provenance` tipada. |
| **Módulos numerados** (`modulos/`) | 84 | Cobrem as 8 UCs do 1º período (`mac-1`: 37, `ha-1`: 8, `iescg-1`: 7, `aes-1`: 7, `aes-2`: 7, `hm-1`: 6, `ic-1`: 6, `aes-3`: 6). |
| **Resumos legados PDF** (`summaries.ts`) | 37 | 28 `mac-1` + 9 `aes-2` (congelados; apenas **1** migrado para nativo: `mac-1-aula-10.json`). |
| **Questões do banco** (`questions/`) | 813 | 673 objetivas + 140 discursivas em 7 áreas / 5 UCs. **240 (29,5%) sem `provenance`**; apenas **47 (5,8%) `reviewStatus: "ok"`**; 447 `pendente`; 319 sem campo. |
| **Flashcards** (`flashcards/` + banco) | 2.393 | 111 baralhos oficiais (1.612 cartões, incl. 324 Netter) + 6 do banco (781 cartões). |
| **Anatomia 3D** (`anatomia/`) | 205 estruturas | 142 músculos (141/146 fichas completas), 52 ossos (52/58 completos), 120 acidentes ósseos, 44 nervos (**24 completos + 20 stubs**), 67 lições. |
| **Histologia** (`histologia/`) | 26 lâminas | 105 estruturas anotadas; 26 relatórios de segmentação automática. |
| **Embriologia** (`embriologia/`) | 5 estágios | 24 estruturas, 20 capítulos, 15 marcos timelapse, 5 cenários clínicos. 100% original. |
| **Prova Prática** (`pratica/mac1.json`) | 57 estações | 15 temas, 64 figuras (**63 de Gartner/Netter/Moore**). |

## 2. Rubrica Editorial de Qualidade (0–100 pontos)

Definimos uma rubrica auditável de **5 dimensões (20 pontos cada)** alinhada a `docs/produto/07-linha-de-producao-resumos.md`:
1. **Precisão Científica & Revisão (0–20):** ausência de erros conceituais, `reviewStatus: "ok"` por humano, ausência de artefatos de OCR/segmentação.
2. **Proveniência & Rastreabilidade (0–20):** `provenance` tipada com livro, edição e página (ou fonte pública verificável).
3. **Didática & Profundidade (0–20):** resumos completos (não rascunho), esquemas visuais, correlação clínica, questões com vinhetas e justificativas.
4. **Consistência de Formato & Cobertura Multimodal (0–20):** alinhamento módulo ↔ tópico ↔ flashcards ↔ questões (obj + disc) ↔ ferramentas 3D/microscópio.
5. **Prontidão Comercial / Licença Limpa (0–20):** 0% de figuras de livros comerciais/Netter/fotos sem consentimento; pronto para vender hoje.

## 3. Aplicação por Amostragem Estatística — Nota por Disciplina (1º Período)

| Disciplina (UC) | Amostra Inspecionada | Precisão (20) | Proven. (20) | Didática (20) | Cobertura (20) | Comercial (20) | **Nota (0–100)** | Diagnóstico |
|---|---|---:|---:|---:|---:|---:|---:|---|
| **`aes-1` (Biologia Celular / Bioq.)** | 8/8 tópicos, 155 q, 8 baralhos (196 c) | 15 | 14 | 18 | 17 | 18 | **82** | **Melhor equilíbrio comercial.** 8 eixos completos com esquemas SVG próprios; falta revisar `reviewStatus: "ok"` nas 155 questões. |
| **`iescg-1` (SUS / APS)** | 17/17 tópicos, 209 q, 17 baralhos (425 c) | 15 | 15 | 17 | 18 | 17 | **82** | **Muito madura.** Lotes T1–T7 completos com esquemas SUS; faltam módulo 8/PIC e aprovação `reviewStatus: "ok"` nas questões. |
| **`mac-1` — Embriologia** | 5/5 estágios, 20 cap., 5 cenários | 17 | 15 | 19 | 14 | 19 | **84** | **Joia comercial 100% limpa.** Falta conectar banco de questões próprio de embriologia sem figuras do Moore. |
| **`mac-1` — Anatomia (3D + Tópicos)** | 205 estr., 44 nervos, 140 q, 324 Netter | 15 | 13 | 17 | 17 | 9 | **71** | **Excelente 3D, penalizada pelo Netter.** 28 artefatos OCR residuais no Netter (`Linha miIo-hióidea`, `Processo pa|atino`, `mescIam-se`); 20/44 nervos são stubs; 60/140 questões sem proveniência. |
| **`mac-1` — Histologia** | 26 lâminas, 26 relatórios segm., 129 q | 11 | 16 | 15 | 13 | 15 | **70** | **Microscópio excelente, mas 37,3% dos contornos têm aderência fraca/negativa** (`aorta/adiposo` com 0 peças; 19 com gap negativo); 0 questões discursivas; 4 lâminas CC BY-SA. |
| **`mac-1` — Parasitologia** | 60 q, 10 baralhos (46 c), tópicos | 13 | 6 | 11 | 11 | 16 | **57** | **100% das 60 questões sem `provenance`**; muitos tópicos em rascunho. |
| **`aes-2` (Metabolismo / Bio. Celular)** | 7/7 tópicos (rascunho), 60 q, 7 baralhos | 11 | 5 | 7 | 10 | 14 | **47** | **7/7 tópicos em rascunho**; 60/60 questões sem `provenance`; depende de 9 PDFs legados congelados. |
| **`ic-1` (Iniciação Científica)** | 8/8 tópicos (rascunho), 60 q, 8 baralhos | 11 | 5 | 7 | 10 | 16 | **49** | **8/8 tópicos em rascunho**; 60/60 questões sem `provenance`. |
| **`ha-1` (Habilidades / Semiologia)** | 6 baralhos (227 c), 0 tópicos, 0 q | 10 | 4 | 9 | 5 | 3 | **31** | **0 tópicos, 0 questões**; fotos de `semiologia.json` e `pele.json` sem autoria nem consentimento de pacientes. |
| **`aes-3` (Microbiologia / Vírus)** | 5 baralhos (119 c), 0 tópicos, 0 q | 11 | 8 | 8 | 5 | 4 | **36** | **0 tópicos, 0 questões**; figuras de `virus.json` copiadas do Tortora (copyright). |
| **`hm-1` (Humanidades Médicas)** | 6 módulos, 0 tópicos, 0 q, 0 baralhos | 8 | 4 | 4 | 2 | 16 | **34** | **Praticamente vazia** (apenas esqueleto de módulos e plano de ensino). |
| **Média Ponderada do Acervo Atual** | — | **12,5** | **9,5** | **12,1** | **10,6** | **13,4** | **58,1 / 100** | **Núcleo forte em AES-1, IESCG-1 e Embriologia; lacunas severas de revisão, proveniência e licença no restante.** |

## 4. Achados Específicos com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **CONT-01** | **94,2% das questões (766/813) não têm `reviewStatus: "ok"` e 29,5% (240/813) não têm `provenance`:** 100% de `parasitologia`, `iniciacao-cientifica` e `biologia-celular`, e 60/140 de `anatomia` estão sem proveniência. | **P0** | **G** | Qualidade médica auditável é o maior ativo de confiança de um SaaS médico (evita reputação de "app com erro de gabarito"). |
| **CONT-02** | **37,3% das estruturas de histologia (31/83) têm segmentação automática ruim ou pior que controle aleatório:** `scripts/histologia/segmentar/relatorios/*.json` revela **19 estruturas com gap negativo** (ex.: `musculo-esqueletico/fasciculo-muscular` −0,442, `ganglio-espinal/corpo-neuronio` −0,360, `glandula-salivar/ducto` −0,283, `tireoide/coloide` −0,188) e **1 com 0 peças** (`aorta/adiposo`). | **P1** | **M** | Corrige erro pedagógico grave no modo Prova/Estudo do Microscópio (onde o aluno clica na estrutura correta e o app diz que errou). |
| **CONT-03** | **42/106 tópicos (39,6%) ainda são rascunhos curtos e 0/106 usam `Provenance` tipada:** Toda `ic-1` (8/8) e `aes-2` (7/7) estão em rascunho; `ha-1`, `hm-1` e `aes-3` têm 0 tópicos. | **P1** | **G** | Completa a promessa de valor do 1º período comercial limpo. |
| **CONT-04** | **28 artefatos residuais de OCR em `netter.json`:** Mesmo após 357 correções em `versos-correcoes.json`, persistem `Linha miIo-hióidea`, `Processo pa|atino`, `mescIam-se` (7 fichas). Como o Netter sairá do produto comercial, não vale investir em corrigi-lo além do uso interno — priorizar substituição por pranchas 3D próprias. | **P2** | **P** | Evita retrabalho em ativo que será descontinuado. |
| **CONT-05** | **Divergência factual sobre livros pendentes:** `README.md:90` declara *"0 pendentes"*, mas `src/lib/data/books.ts` contém **61 livros visíveis com `reviewStatus: "pendente"`**. | **P2** | **P** | Alinha documentação à realidade do código. |
| **CONT-06** | **20 de 44 nervos (`nervos.ts`) são stubs mínimos** sem trajeto clínico, lesões ou proveniência. | **P2** | **M** | Completa o módulo de neuroanatomia periférica no Atlas 3D. |
