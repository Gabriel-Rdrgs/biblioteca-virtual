# 02.3 — Auditoria de UI (Interface e Design System)

> **Navegação:** [← Design & Identidade](./02-auditoria-02-design-identidade.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Próxima: UX →](./02-auditoria-04-ux.md)

## 1. Avaliação Geral

O projeto já possui uma base bem pensada de primitivos em `src/components/ui/` (`button.tsx`, `card.tsx`, `dialog.tsx`, `tabs.tsx`, `badge.tsx`, `field.tsx`, `primitives.tsx`, `states.tsx`), com boa tipagem e documentação. O problema central é **adoção fragmentada**: a maioria das telas mais recentes e complexas foi construída com `<button>` nativos, modais customizados e estilos inline de Tailwind em vez de consumir o Design System.

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **UI-01** | **Baixa adoção dos primitivos de UI:** `Card` é usado em apenas **2 arquivos** (`discipline-grades.tsx`, `grade-panel.tsx`); `CardLink` em **0**; `ErrorState` em **0**; `Skeleton`/`ListSkeleton` em **0**; `IconButton` em **2**. Em contrapartida, há **241 `<button>` nativos fora de `src/components/ui/`** espalhados por 59 arquivos. | **P1** | **M** | Padronização de estados hover/active/disabled/focus e velocidade de desenvolvimento. |
| **UI-02** | **4 modais/drawers customizados fora de `ui/dialog.tsx`:** `catalog-browser.tsx:195`, `card-figure.tsx:94`, `practice-figure.tsx:145` e `entity-drawer.tsx:115` recriam overlays com `<div role="dialog" aria-modal="true">` em vez de usar `<Dialog>` nativo (`showModal()`, bottom-sheet mobile automático, focus trap e `Esc`). | **P1** | **P** | Consistência mobile (bottom-sheet) e correção de acessibilidade de modais. |
| **UI-03** | **Oclusão do rodapé e do canvas 3D pela `MobileNav` (393×852):** Verificado no navegador em `/`, `/estudar`, `/anatomia/atlas` e `/livros`: a barra fixa inferior (`y: 774.4px`, altura `77.6px`) cobre a última linha do `<footer>` mesmo no final da rolagem (`pb-24` em `src/app/layout.tsx:83` é insuficiente para a combinação `Footer` + `safe-area-inset-bottom`) e cobre os ~78 px inferiores do Atlas 3D no mobile. | **P1** | **P** | Correção de defeito visual evidente em 100% das telas mobile. |
| **UI-04** | **Sobreposição no enquadramento inicial do Atlas 3D (Desktop 1280×800):** Verificado em `/anatomia/atlas`: o painel superior flutuante de controles sobrepõe levemente o topo da cabeça/pescoço na vista inicial da câmera, e pernas/pés ficam abaixo da dobra de 800 px. | **P2** | **P** | Primeira impressão impecável do principal ativo visual do produto. |
| **UI-05** | **Ausência de `loading.tsx` (54/55 rotas) e `error.tsx` (55/55 rotas):** Apenas `src/app/livros/loading.tsx` existe; nenhuma rota possui `error.tsx` ou `global-error.tsx`. Em rotas dinâmicas lentas (`/topicos/[slug]`, `/anatomia/atlas`), não há skeleton de transição. | **P1** | **P** | Reduz percepção de lentidão e evita tela branca em erros de runtime. |
| **UI-06** | **Botão "Sair da biblioteca" exibido na própria tela `/entrar` em produção:** Verificado no navegador em `https://biblioteca-virtual-cyan.vercel.app/entrar?proximo=%2F`: o `Header` renderiza o ícone de logout ao lado do alternador de tema antes mesmo de o usuário estar autenticado (`src/components/app-shell/header.tsx`). | **P2** | **P** | Elimina ruído visual na primeira tela vista por novos visitantes. |
| **UI-07** | **19 tags `<img>` ocultas com `src=""` no DOM de tópicos e 3 visíveis quebradas em `/estudar` e `/histologia`:** Verificado no navegador em `/topicos/anatomia-osteologia-geral`, `/estudar` e `/histologia`. | **P1** | **P** | Evita requisições inválidas do navegador e ícones de imagem quebrada. |
| **UI-08** | **Ausência de catálogo vivo de componentes (Storybook / página `/design-system`):** Com vários agentes de IA e humanos criando telas em paralelo, não há referência visual interativa dos tokens, variantes de `Button`, `Card`, `Badge`, `Tabs`, `Dialog` e `States` nos temas claro e escuro. | **P2** | **M** | Evita divergência visual entre WPs paralelos. |

## 3. Proposta de Design System (Storybook leve ou Rota Interna)

Para evitar peso extra de build no Next.js 15, recomenda-se **Storybook 8 (Vite builder)** como ferramenta de dev isolada (`npm run storybook`, não entra no bundle de produção) **OU** uma rota protegida `/dev/design-system` (disponível apenas em `NODE_ENV=development` / admin) documentando:
1. Paleta Córtex (Claro/Escuro) com badge automático de razão de contraste WCAG.
2. Escala tipográfica (`Inter Tight` + `Geist Mono`, incluindo `--text-micro` e `--text-body-sm`).
3. Primitivos obrigatórios: `Button`, `IconButton`, `Card`, `Badge`, `Tabs`, `Dialog`/`Drawer`, `PageHeader`, `EmptyState`, `ErrorState`, `Skeleton`, `Field`.
4. Regra ESLint/code-review proibindo novos `<div role="dialog">` ou cores HEX fora de `globals.css` (exceto shaders WebGL/Canvas documentados).
