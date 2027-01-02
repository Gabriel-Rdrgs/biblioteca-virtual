# 02.6 — Auditoria de Desempenho (Core Web Vitals, Bundle e Infraestrutura)

> **Navegação:** [← Acessibilidade](./02-auditoria-05-acessibilidade.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Próxima: Arquitetura →](./02-auditoria-07-arquitetura-codigo.md)

## 1. Métricas Medidas no Build e no Navegador (FATO)

### Build de Produção (`npm run build` — Next.js 15.5.25)
- **Tempo de compilação:** 88 s (VM Linux); **161 páginas estáticas geradas** (`○` e `●`).
- **First Load JS compartilhado por todas as rotas:** `103 kB` (`chunks/1255` 46,1 kB + `chunks/4bd1b696` 54,2 kB).
- **Middleware:** `34,7 kB`.
- **Rotas mais pesadas (First Load JS):**
  1. `/topicos/[slug]`: **180 kB**
  2. `/topicos/modulo/[id]/estacao`: **175 kB**
  3. `/embriologia`: **163 kB** (page JS sozinha: **48,1 kB**)
  4. `/anatomia/atlas`: **155 kB** (page JS: **23,6 kB**)
  5. `/resumos/[slug]`: **150 kB**
  6. `/` (Home): **147 kB** (page JS: **19,4 kB**)
- **Tempo de resposta percebido no navegador:**
  - Local (`localhost:3000`): rotas leves 183–380 ms; `/` 882 ms; `/topicos/anatomia-osteologia-geral` 783 ms; `/anatomia/atlas` **5.131 ms** (download + decodificação do GLB de 8,99 MB).
  - Produção (`biblioteca-virtual-cyan.vercel.app/entrar`): **2.501 ms** (cold start serverless + redirecionamento).
- **Nota sobre o que não foi possível medir:** Lighthouse automatizado não pôde ser executado via CLI nesta VM porque o binário Chromium do Playwright (`chromium_headless_shell-1243`) não está instalado localmente; a coleta de Core Web Vitals reais (LCP, INP, CLS) em campo (RUM) e Lighthouse CI deve ser adicionada no WP de Performance/Observabilidade.

### Inventário de Assets em `public/` (**61 MB total**, 204 arquivos)
| Pasta | Tamanho | Conteúdo | Risco / Impacto |
|---|---:|---|---|
| `public/assets/embriologia/` | **32 MB** | 7 `.mp4` (15 MB), sprites `.webp`/`.png` (15 MB), frames (2 MB), 6 `.glb` (300 KB) | Aumenta deploy Vercel; consumo pesado em 4G/celular barato |
| `public/sons/` | **11 MB** | 5 `.mp3` (1,13 a 3,05 MB cada) | Sem header de cache imutável; baixa tudo da Vercel em vez de R2/CDN |
| `public/anatomia/` | **8,6 MB** | `z-anatomy.meshopt.glb` (**8,99 MB**) | Gargalo de LCP/TTI em `/anatomia/atlas` (~5,1 s mesmo em localhost!) |
| `public/planos/` | **8,6 MB** | 8 PDFs de planos de ensino (`mac-1.pdf` = 5,07 MB) | Será removido/migrado para R2 por licença |
| `public/brasao/` | **1,4 MB** | `brasao-detalhado.png` (682 KB), `-480.png` (385 KB usada como CSS `mask`) | PNG sem compressão WebP/AVIF; carregada em toda visita à Home |
| `public/home/` | **400 KB** | `estrada.jpg` (401 KB) | Hero da Home sem versão WebP/AVIF otimizada |

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **PERF-01** | **35 de 55 páginas usam `dynamic = "force-dynamic"` desnecessariamente:** Inclusive páginas quase estáticas como `/uso-responsavel`, `/turma`, `/topicos/[slug]`, `/disciplinas`, `/livros` (`src/app/**/page.tsx`). Isso impede cache de borda (CDN/ISR) e gera cold starts na Vercel (2,5 s medidos em produção). | **P0** | **M** | Reduz TTFB de ~1.5–2.5 s para < 150 ms via ISR/edge cache e reduz custo de invocação Vercel. |
| **PERF-02** | **Modelo 3D `z-anatomy.meshopt.glb` (8,99 MB) sem LOD/streaming progressivo:** Leva ~5,1 s mesmo em rede local; em 4G brasileiro (5–10 Mbps) ou celular de entrada (2–3 GB RAM), trava o carregamento inicial e pode causar OOM no WebGL. | **P1** | **G** | Dividir GLB por região/sistema (esqueleto base ~1,5 MB + camadas sob demanda) reduz carregamento inicial em ~75%. |
| **PERF-03** | **Zero uso de `next/dynamic` em componentes monolíticos:** `three`, `openseadragon` e `pdfjs-dist` usam `await import(...)` corretamente, mas wrappers gigantes (`embryo-timelapse.tsx` 2.643L, `embryo-3d-viewer.tsx` 1.909L, `home-dashboard.tsx` 1.954L, `esquemas-*.tsx` 5× >1.000L) entram no bundle inicial das rotas (`/topicos/[slug]` = 180 kB, `/embriologia` = 163 kB). | **P1** | **M** | Reduz First Load JS das rotas mais pesadas em 30–50 kB e melhora INP. |
| **PERF-04** | **`next.config.ts` mínimo (8 linhas) sem otimizações nem cache headers:** Sem `images: { formats: ['image/avif', 'image/webp'] }`, sem `experimental.optimizePackageImports: ['lucide-react']`, sem `Cache-Control: public, max-age=31536000, immutable` para `.glb`, `.mp3` e assets versionados. | **P1** | **P** | Melhora imediata de LCP, cache de retorno e redução de banda. |
| **PERF-05** | **61 MB de mídia estática em `public/` servida pela Vercel (banda paga):** Vídeos MP4 (15 MB), sprites (15 MB), MP3 (11 MB) e GLB (9 MB) consomem Fast Data Transfer da Vercel (caro em escala) em vez de Cloudflare R2 com domínio customizado/CDN (egress grátis!). | **P1** | **M** | Evita explosão de conta da Vercel com 10k+ alunos ativos (economia de centenas de dólares/mês). |
| **PERF-06** | **Dependência morta `motion` (`^12.4.7`) em `package.json:35`:** 0 imports em todo o código. | **P3** | **P** | Limpeza de `node_modules` e tempo de install/CI. |
| **PERF-07** | **9 tags `<img>` nativas em 7 arquivos + `brasao-detalhado-480.png` (385 KB) via CSS mask:** `estudar/page.tsx:309,341`, `histologia/page.tsx:46`, `home-dashboard.tsx:439,1694`, `summary-view.tsx:363,511` não usam `next/image` nem WebP/AVIF. | **P2** | **P** | Reduz peso de imagens acima da dobra em ~60–70%. |
| **PERF-08** | **`/histologia/[slug]` sem `generateStaticParams`:** Todas as 26 lâminas poderiam ser pré-renderizadas estaticamente (como `/anatomia/licao/[id]`). | **P2** | **P** | Carregamento instantâneo das páginas de lâminas + ganho de SEO. |
