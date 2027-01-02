# 06 — Plano de Migração de Conteúdo Próprio e Licenças

> **Navegação:** [← Ideias Priorizadas](./05-ideias-priorizadas.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Auditoria Legal](./02-auditoria-12-conteudo-legal-licencas.md) · [Arquitetura Alvo →](./07-arquitetura-alvo.md)

## 1. Princípio Arquitetural: Content Licensing Gate (Desligamento Seguro)

Antes de remover qualquer dado interno da turma, implementamos a camada de licença em `src/lib/domain/license-types.ts` e o filtro obrigatório em `src/lib/repository/`:

```ts
export type LicenseTier =
  | "proprio"        // 100% autoral do Atlas (com cessão formal)
  | "licenciado"     // Contrato comercial de terceiros
  | "cc_by"          // CC BY / CC0 / Domínio Público (com atribuição)
  | "cc_by_sa"       // CC BY-SA (com atribuição + ShareAlike do asset derivado)
  | "restrito_turma";// Material interno (PDFs comerciais, Netter, planos UNIEURO) — BLOQUEADO no SaaS
```

- **`ATLAS_CONTENT_MODE=commercial` (padrão de produção SaaS):** o `repository` exclui silenciosamente todo registro `restrito_turma`, e as APIs `/api/arquivos/*`, `/api/flashcards/figuras/*`, `/api/resumos/*` e `/api/simulados/*` retornam `404` para qualquer asset marcado como `restrito_turma`. **Zero rotas quebradas, zero vazamento comercial.**
- **`ATLAS_CONTENT_MODE=internal_class` (legado/transição):** mantém a operação interna da turma enquanto o conteúdo próprio atinge 100% de substituição.

## 2. Plano de Substituição Priorizado por Categoria de Ativo

| Prioridade | Ativo Restrito Atual | Risco | Estratégia de Substituição 100% Limpa | Prazo Alvo |
|---|---|---|---|---|
| **1 (Imediato)** | **26 PDFs de livros comerciais** (`books.ts`, `class_only`) | P0 Extremo | Desligar PDFs via gate; manter catálogo como **Guia Bibliográfico Referenciado** (título, autor, edição, ISBN, capítulos por tópico + link afiliado Amazon/editora!). | Fase 0 (Semana 1) |
| **2 (Imediato)** | **8 PDFs Planos UNIEURO + Brasão UNIEURO + `estrada.jpg`** | P0 Alto | Remover PDFs de `public/planos/`; criar marca própria **Atlas Med** (SVG vetorial); substituir `estrada.jpg` por arte/foto própria ou CC0; mover brasão para upload por tenant. | Fase 0–1 (Semanas 1–2) |
| **3 (Curto Prazo)** | **324 Flashcards Netter (`netter.json`) + 19 figuras Netter da Prova Prática** | P0 Extremo | Gerar **300+ flashcards visuais próprios de Anatomia** usando renders 2D automatizados (`tools/render-atlas.mjs`) do nosso modelo 3D (com setas/pins próprios, CC BY-SA 4.0) + textos autorais revisados; remover `NETTER_ONLY_AREAS`. | Fase 1–2 (Semanas 3–6) |
| **4 (Curto Prazo)** | **33 figuras Gartner + 11 figuras Moore na Prova Prática (`pratica/mac1.json`)** | P0 Extremo | Substituir as 33 estações de Histologia por **campos reais das nossas 26 lâminas GTEx/TCGA (CC BY)** e as 11 de Embriologia por **renders do nosso módulo próprio de Embriologia 2D/3D**! Resultado: Prova Prática ainda melhor que a original e 100% vendável. | Fase 1–2 (Semanas 3–6) |
| **5 (Médio Prazo)** | **Figuras Tortora (`virus.json`) + Fotos Semiologia/Pele (`semiologia.json`, `pele.json`)** | P0 Extremo (IP + LGPD) | `virus.json`: substituir por **esquemas SVG autorais** (mesmo padrão de `esquemas-celula.tsx`) + micrografias CDC PHIL (Domínio Público!). `semiologia`/`pele`: substituir por ilustrações vetoriais médicas próprias + fotos **CC BY / Domínio Público** verificadas (ex.: CDC PHIL, NIH Open-i com filtro CC BY, Wikimedia Commons CC BY/CC0 com checagem de anonimização). | Fase 2 (Semanas 5–8) |
| **6 (Médio Prazo)** | **37 Resumos PDF da turma (`summaries.ts`) + 42 Tópicos em rascunho** | P0 Alto | Congelar/ocultar os 36 PDFs legados no modo comercial; concluir os 42 tópicos em rascunho pela **Linha de Produção E0–E9** (`docs/produto/07-linha-de-producao-resumos.md`) com `Provenance` tipada. | Fase 2–3 (Semanas 5–12) |
| **7 (Conformidade)** | **Conformidade CC BY-SA (Z-Anatomy + 4 lâminas Commons + 7 figuras Commons)** | P1 Médio-Alto | (a) Adicionar link clicável para `https://creativecommons.org/licenses/by-sa/4.0/` e declaração de modificações em `MODEL_CREDIT` e em `/creditos`; (b) atribuir `public/estudar/corpo-3d.jpg`; (c) publicar página/bucket de download dos `.glb` e renders derivados sob CC BY-SA 4.0; (d) substituir as 4 lâminas CC BY-SA (`cerebelo-prata`, `tendao`, `ganglio-espinal`, `medula-espinal`) por equivalentes GTEx/TCGA (CC BY 4.0) para eliminar ShareAlike da histologia. | Fase 0–1 (Semanas 1–3) |
| **8 (Qualidade)** | **Revisão científica das 766 questões sem `reviewStatus: "ok"` + 240 sem `provenance` + 31 contornos de histologia ruins** | P1 Alto | Mutirão editorial assistido (E3→E6) para atingir 100% de `provenance` e `reviewStatus: "ok"` no banco comercial + recalibração dos 31 contornos de histologia (especialmente os 19 com gap negativo e `aorta/adiposo`). | Fase 1–3 (Contínuo) |

## 3. Cronograma de Cobertura Editorial por Disciplina (Ciclo Básico → ENAMED)

| Trimestre | Escopo Curricular Próprio (100% Limpo e Revisado) | Meta de Volume Acumulado |
|---|---|---|
| **Q1 (Meses 1–3) — 1º Semestre Completo** | Fechar 100% das 8 áreas iniciais (Anatomia Locomotora + Crânio, Histologia 26 lâminas calibradas, Embriologia Semanas 1–4, Citologia/Biologia Celular, Bioquímica M1–M2, SUS/APS, Parasitologia, Iniciação Científica, Semiologia Geral limpa). | 120 tópicos completos · 1.500 questões revisadas (`ok`) · 3.000 flashcards limpos · 60 estações práticas limpas. |
| **Q2 (Meses 4–6) — Ciclo Básico Core (2º–3º Sem.)** | Neuroanatomia (expandindo os 44 nervos + encéfalo 3D), Fisiologia (Cardio, Respiratório, Renal, Neuro), Microbiologia & Imunologia (com esquemas SVG + CDC PHIL), Patologia Geral. | 240 tópicos · 3.500 questões · 6.000 flashcards · 40 lâminas histológicas. |
| **Q3 (Meses 7–9) — Ponte Clínica & Farmacologia (4º–5º Sem.)** | Farmacologia Clínica, Semiologia por Sistemas (com Ausculta HA), 50 Casos Clínicos Interativos, Banco ENAMED 4º Ano (1.000 questões estilo INEP). | 350 tópicos · 6.000 questões · 9.000 flashcards · 50 casos clínicos. |
| **Q4 (Meses 10–12) — Ciclo Clínico + Marketplace** | Grandes Áreas (Clínica Médica, Cirurgia, Pediatria, GO, MFC/Preventiva) + abertura do **Marketplace Curado de Alunos/Monitores** (multiplicando cobertura por faculdade sem custo fixo). | 500+ tópicos · 10.000+ questões · 20.000+ flashcards (próprios + comunidade curada). |

## 4. Governança Jurídica Editorial
- **Termo de Cessão de Direitos Autorais (e licença de imagem/voz):** assinado por todo autor/coautor/monitor antes da publicação.
- **Checagem automatizada (P2 — Validador E4):** bloqueia no CI qualquer texto sem `provenance`, sem `licenseTier`, com menção a `"Figura X"`, ou com similaridade textual excessiva (defeito D3).
- **Revisão advocatícia recomendada:** revisão dos Termos de Uso, Política de Privacidade (LGPD), política de compliance CC BY-SA e contrato do Marketplace antes da abertura de cobrança pública.
