# 02.2 — Auditoria de Design e Identidade Visual

> **Navegação:** [← Produto & Mercado](./02-auditoria-01-produto-mercado.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Próxima: UI →](./02-auditoria-03-ui.md)

## 1. Avaliação Geral

A estética **Córtex** (`src/app/globals.css`) é um dos **maiores acertos** do Atlas: o contraste entre o preto profundo (`#0b0b0c` / `#0a0a0b`), superfícies limpas (`#ffffff` / `#141416`), o dourado editorial (`#e2b552`) e a dupla tipográfica **Inter Tight + Geist Mono** confere uma identidade madura, técnica e memorável — muito acima da estética genérica "azul-hospitalar" da maioria das edtechs médicas brasileiras.

Porém, há **três problemas críticos** para a virada comercial:
1. A marca está fundida ao **brasão da Turma XVI do UNIEURO**.
2. Há **vazamento massivo de cores hardcoded** fora dos tokens (547 linhas entre HEX, RGBA e classes Tailwind soltas).
3. O uso de `text-gold` (`#e2b552`) e `--ink-faint` (`#7c8596`) no tema claro compromete legibilidade e contraste.

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **DS-01** | **Marca acoplada ao brasão institucional da Turma XVI / UNIEURO:** `src/components/ui/brasao.tsx` e `public/brasao/*.png` (1,29 MB) aparecem no Header, Footer, Home e `/entrar`. `CLAUDE.md:86` proíbe alterar o brasão, mas um SaaS nacional não pode usar o brasão de uma turma/IES específica como logo comercial. | **P0** | **M** | Cria marca comercial própria ("Atlas Med" / símbolo proprietário) e move brasão da turma para slot configurável de tenant (white-label de turma). |
| **DS-02** | **547 linhas de cores hardcoded fora dos tokens Córtex:** `src/components/` contém **402 linhas HEX** em 30 arquivos (`embryo-timelapse.tsx` 162L, `stage-diagram.tsx` 45L, `morula-blastocyst-lab.tsx` 35L, `cover-motifs.tsx` 28L, `home-dashboard.tsx` 24L, `focus-pill.tsx:43`), **128 linhas RGB/RGBA** em 12 arquivos e **17 classes Tailwind fora do sistema** (`text-emerald-600`, `bg-emerald-500`, `text-amber-400`, `bg-red-500/20` em `practice-exam.tsx:311`, `lessons-board.tsx:153`, `name-trainer.tsx:521`). | **P1** | **M** | Consistência visual entre módulos e dark mode impecável. |
| **DS-03** | **Uso indevido de `--gold` (`#e2b552`) em texto sobre fundo claro:** Apesar do comentário explícito em `src/app/globals.css:32` (*"`--gold` para preencher, `--accent` para texto"*), `text-gold` ocorre **56 vezes** em `src/`, incluindo sobre fundos claros (`histologia/[slug]/page.tsx:80`, `histologia/page.tsx:52`, `summary-view.tsx:614`, `topic-trail.tsx:292`), resultando em contraste **1.92:1**. | **P1** | **P** | Correção imediata de legibilidade e conformidade WCAG AA. |
| **DS-04** | **Duplicação verbatim dos tokens de Dark Mode:** `src/app/globals.css:62-108` (`@media (prefers-color-scheme: dark)`) e `L110-154` (`:root[data-theme="dark"]`) repetem os mesmos 45 tokens manualmente. Qualquer ajuste em um bloco pode dessincronizar o outro. | **P2** | **P** | Reduz risco de regressão visual entre preferência do SO e toggle manual. |
| **DS-05** | **Foto de capa da Home sem curadoria de marca/licença:** `public/home/estrada.jpg` (401 KB) usada em `home-dashboard.tsx:345` não tem licença documentada e comunica "estrada genérica" em vez de medicina/estudo de precisão. | **P2** | **P** | Elimina risco de copyright e eleva o "uau" dos primeiros 60s. |
| **DS-06** | **Estados vazios e ilustrações inconsistentes:** `EmptyState` (`src/components/ui/states.tsx`) só é usado em 6 arquivos; em `/histologia` sem tiles R2, o visor fica em branco total e o card "Microscópio virtual" em `/estudar` exibe 3 ícones de imagem quebrada (verificado no navegador). | **P1** | **P** | Elimina aparência de "app quebrado" em estados vazios/offline. |
| **DS-07** | **Motion e microinterações:** `motion` (`^12.4.7`) está em `package.json:35` com **0 imports**; todas as animações são CSS puro em `globals.css` (o que é positivo para bundle!). Porém, faltam microinterações de recompensa (conclusão de lição, streak, acerto de sequência) e `prefers-reduced-motion` nos `requestAnimationFrame` de embriologia. | **P2** | **P** | Remove dependência morta e eleva sensação tátil de produto premium. |

## 3. Recomendações de Identidade Visual (OPINIÃO fundamentada)

1. **Preservar o DNA Córtex:** Manter o binômio `night` (`#0b0b0c`) + `gold` (`#e2b552` para preenchimento/dark; `#8a6114` como `--accent` em texto claro) + `Inter Tight` + `Geist Mono`. É distinto, elegante e reconhecível em prints no Instagram/WhatsApp.
2. **Criar símbolo proprietário do Atlas (SVG vetorial < 4 KB):** Um monograma minimalista (ex.: linha anatômica/esfera estilizada em ouro sobre preto) para o produto comercial, mantendo o brasão da turma como **emblema do tenant** (cada turma/atlética/liga pode subir seu próprio brasão na página `/turma` e na capa da Home — excelente gatilho de pertencimento e viralidade!).
3. **Criar tokens semânticos de domínio em `globals.css`:** Formalizar `--domain-anatomy`, `--domain-histology`, `--domain-embryology`, `--domain-clinical`, `--domain-sus` e substituir os 402 HEX soltos nos diagramas e badges por variáveis CSS.
