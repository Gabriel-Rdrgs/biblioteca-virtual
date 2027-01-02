# 02.12 — Auditoria Legal, Propriedade Intelectual e Licenças

> **Navegação:** [← Pedagogia](./02-auditoria-11-pedagogia-aprendizagem.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Plano de Conteúdo Próprio & Licenças](./06-plano-conteudo-proprio-e-licencas.md) · [Próxima: Crescimento →](./02-auditoria-13-crescimento-monetizacao.md)

> [!CAUTION]
> **Aviso Consultivo (Não Constitui Parecer Jurídico Definitivo):** Esta auditoria mapeia riscos técnicos e de propriedade intelectual com base na legislação brasileira aplicável (Lei nº 9.610/1998 — LDA; Lei nº 9.279/1996 — LPI; Lei nº 13.709/2018 — LGPD) e nos termos públicos das licenças Creative Commons. **Antes do lançamento comercial pago, recomenda-se revisão formal por advogado especialista em Propriedade Intelectual e Direito Digital.**

## 1. Matriz Completa de Ativos e Licenças (FATO)

| Ativo / Categoria | Quantidade / Localização | Licença Atual | Status Comercial | Risco | Ação Obrigatória |
|---|---|---|---|---|---|
| **Livros PDF da turma** | 28 PDFs (`books.ts`, `class_only`): 26 livros comerciais (Guanabara Koogan 12, Elsevier 5, Artmed 4, GEN 2, AMGH 1, 2 s/ editora) + Lei 15.378/2026 + slides UBS | **Copyright integral** (exceto Lei federal = DP) | **PROIBIDO** | **P0 Extremo** | Desligar/remover 100% dos PDFs comerciais via Content Licensing Gate; manter apenas metadados bibliográficos de referência. |
| **Netter Flash Cards** | 29 baralhos / 324 fichas (`netter.json`) + 19 figuras em `pratica/mac1.json` | **Copyright Elsevier / Netter** | **PROIBIDO** | **P0 Extremo** | Remover 100% no modo comercial; substituir por baralhos gerados de renders próprios do Atlas 3D e textos autorais. |
| **Figuras Gartner, Moore, Tortora** | 33 Gartner + 11 Moore (`pratica/mac1.json`) + figuras Tortora (`virus.json`) | **Copyright Elsevier / GEN / Artmed** | **PROIBIDO** | **P0 Extremo** | Remover; substituir por lâminas GTEx/TCGA (CC BY), renders de Embriologia própria e esquemas SVG autorais. |
| **Fotos clínicas Semiologia & Pele** | `semiologia.json` (84 c) e `pele.json` (122 c) — *"Fotos reunidas de material didático"* | **Desconhecida + Direito de imagem de pacientes (LGPD/CC)** | **PROIBIDO** | **P0 Extremo** | Remover imagens; substituir por acervo licenciado (ex.: DermNet CC BY-NC **NÃO** — usar apenas Wikimedia Commons CC BY/CC0 ou banco médico licenciado comercialmente com TCLE). |
| **Resumos PDF da turma (37)** | `summaries.ts` (37 PDFs: 28 `mac-1`, 9 `aes-2`) | **Autoria coletiva sem cessão + figuras de Alberts/Moore/Gartner/Netter** | **PROIBIDO** | **P0 Alto** | Manter congelados fora do produto comercial; substituir 100% por tópicos/resumos nativos próprios. |
| **Planos de Ensino UNIEURO** | 8 PDFs (`public/planos/*.pdf`, 8,53 MB) | **Copyright institucional UNIEURO / docentes** | **PROIBIDO** | **P0 Alto** | Remover de `public/planos/`; no SaaS, cada turma/representante sobe o próprio plano privado (termos de responsabilidade do uploader). |
| **Brasão e Marca UNIEURO / Turma XVI** | `public/brasao/*.png` (5 arquivos), `brasao.tsx`, `course.ts`, `layout.tsx` | **Marca registrada UNIEURO** | **PROIBIDO** | **P0 Alto** | Criar marca comercial própria (ex.: **Atlas Med**); desacoplar Turma XVI para configuração de tenant. |
| **Modelo 3D Z-Anatomy + BodyParts3D** | `public/anatomia/z-anatomy.meshopt.glb` + 13 capas de módulos + `anatomia.json` + `public/estudar/corpo-3d.jpg` | **CC BY-SA 4.0** (Z-Anatomy) sobre **CC BY-SA 2.1 JP** (BodyParts3D) | **PERMITIDO COM CONDIÇÕES (ShareAlike)** | **P1 Médio-Alto** | (1) Adicionar link clicável para a licença e declaração de modificações em `MODEL_CREDIT` (`anatomy-types.ts`); (2) adicionar crédito em `corpo-3d.jpg` (`estudar/page.tsx:310`); (3) disponibilizar download/repositório público dos `.glb` e renders derivados sob CC BY-SA 4.0; (4) avaliar licenciamento comercial futuro de modelo 3D proprietário se quiser fechar assets. |
| **Lâminas de Histologia (26)** | 16 GTEx (`CC BY 4.0`), 3 TCGA (`CC BY 3.0`), 1 CMB (`CC BY 4.0`), 2 Commons (`CC0`/`CC BY 4.0`), **4 Commons (`CC BY-SA 3.0/4.0`)** | 22 limpas (CC BY/CC0) · **4 com ShareAlike** (`cerebelo-prata`, `tendao`, `ganglio-espinal`, `medula-espinal`) | **PERMITIDO COM CONDIÇÕES** | **P2 Médio** | Manter atribuição completa com URL da licença; para as 4 lâminas CC BY-SA, disponibilizar os contornos/tiles derivados sob CC BY-SA ou substituí-las por lâminas GTEx/TCGA/CC BY (eliminando 100% do ShareAlike na histologia!). |
| **Figuras Wikimedia Commons (27)** | `src/lib/data/figuras/commons.json`: 12 DP, 2 CC0, 6 CC BY, **7 CC BY-SA** | Validadas sem NC/ND (`module-schema.ts`); 7 com ShareAlike | **PERMITIDO COM CONDIÇÕES** | **P2 Baixo-Médio** | Garantir link da licença e indicação de modificações em `CreditLine`; priorizar CC0/CC BY/SVG próprio em novos conteúdos. |
| **Foto da Home (`estrada.jpg`)** | `public/home/estrada.jpg` (401 KB) | **Não documentada** | **RISCO** | **P1 Médio** | Substituir imediatamente por imagem própria ou CC0/Unsplash com licença registrada em `CREDITS.md`. |
| **Embriologia 2D/3D** | `public/assets/embriologia/` (183 arquivos, 30,67 MB) + `/colab` | **100% Própria** (Blender 4.2 + Draco/Depth-Anything Apache 2.0) | **100% LIMPO** | **P3 Baixo** | Preservar e destacar como ativo-estrela proprietário. Refletir `CREDITS.md` em página `/creditos` no app. |
| **Sons ambiente (5 MP3)** | `public/sons/*.mp3` (10,57 MB) | **Domínio Público / CC0** (`src/lib/ambient.ts`) | **100% LIMPO** | **P3 Baixo** | Manter créditos no painel e em `/creditos`. |
| **Textos autorais (Questões/Tópicos/Flashcards)** | `curados.json`, `questions/`, `topicos/`, `esquemas-*.tsx` | **Própria** (Gabriel / Antônio) | **LIMPO APÓS CESSÃO** | **P1 Médio** | Formalizar **Termo de Cessão de Direitos Autorais** entre coautores/monitores e a pessoa jurídica (CNPJ do Atlas) + rodar checagem antiplágio (defeito D3) antes da venda. |

## 2. Análise Especial da Cláusula ShareAlike (`CC BY-SA`) e `CREDITS.md`

- **O que a cláusula ShareAlike exige (e o que NÃO exige):**
  - **NÃO contamina** o código-fonte Next.js/React, o banco de questões nem a marca do SaaS (são obras independentes / coleções).
  - **EXIGE** que qualquer **obra derivada direta** do asset CC BY-SA (ex.: o arquivo `z-anatomy.meshopt.glb` simplificado/comprimido, os renders 2D gerados a partir dele como as 13 capas e cartas, e os tiles/contornos das 4 lâminas CC BY-SA) seja licenciada sob **CC BY-SA 4.0**, com: (a) nome do autor/projeto original, (b) link para o texto da licença, (c) indicação explícita das modificações feitas, e (d) **sem medidas tecnológicas efetivas (DRM)** que impeçam quem recebe o arquivo de exercer os direitos da licença.
- **Lacuna atual em `CREDITS.md`:** Hoje `CREDITS.md` cobre **apenas o módulo de Embriologia** (`CREDITS.md:1`). Ele precisa ser expandido (e espelhado em uma rota pública `/creditos` no app) para consolidar **todos** os ativos de terceiros (Z-Anatomy, BodyParts3D, GTEx, TCGA, Cancer Moonshot Biobank, Wikimedia Commons, Radio Aporee, bibliotecas open-source) com URL da licença e descrição das adaptações.

## 3. Arquitetura do Content Licensing Gate (Requisito 2.b)

Todo item de conteúdo (livro, resumo, tópico, baralho, cartão, questão, estação prática, lâmina, figura, modelo 3D) passará a carregar um campo obrigatório `licenseTier`:
- `proprio`: 100% autoral do Atlas (com cessão de direitos).
- `licenciado`: licenciado comercialmente de terceiros (com contrato).
- `cc_by`: CC BY / CC0 / Domínio Público (uso comercial livre com atribuição).
- `cc_by_sa`: CC BY-SA (uso comercial com atribuição + ShareAlike no asset derivado).
- `restrito_turma`: material interno não comercial (PDFs de livros, Netter, planos UNIEURO, resumos legados).

Uma variável de ambiente `ATLAS_CONTENT_MODE=commercial | internal_class` (padrão `commercial` em produção SaaS) filtrará automaticamente todo item `restrito_turma` **dentro de `src/lib/repository/`**, garantindo que rotas, contagens, simulados e buscas nunca quebrem nem vazem um único byte protegido.
