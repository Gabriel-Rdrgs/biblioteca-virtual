# 02.5 — Auditoria de Acessibilidade (WCAG 2.2 AA)

> **Navegação:** [← UX](./02-auditoria-04-ux.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Próxima: Desempenho →](./02-auditoria-06-desempenho.md)

## 1. Pontos Positivos Verificados (FATO)

- `<html lang="pt-BR">` e skip-link `"Pular para o conteúdo"` → `#conteudo` presentes em `src/app/layout.tsx:59,64-69`.
- Landmarks semânticos presentes: `<header>`, `<nav aria-label="...">`, `<main id="conteudo">`, `<footer>`.
- Regra global `:focus-visible { outline: 2px solid var(--ring); outline-offset: 2px; }` em `src/app/globals.css:279-283`.
- CSS global `@media (prefers-reduced-motion: reduce)` em `src/app/globals.css:362-371,431-436,507-513,585-596` e checagem JS em `src/components/anatomia/anatomy-viewer.tsx:325`.
- Todas as 9 tags `<img>` em `src/` possuem atributo `alt`.
- **Tema Escuro:** todos os tokens principais passam WCAG 2.2 AA/AAA (`--ink-faint` `#8e8e96` = 5.12–6.09:1; `--gold` `#e2b552` = 8.68–10.33:1; `--sage` = 8.43:1; `--danger` = 5.99:1).

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Critério WCAG | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|---|
| **A11Y-01** | **Contraste insuficiente de `text-gold` (`#e2b552`) em Tema Claro:** razão **1.92:1** sobre `--surface` (`#ffffff`) e **1.79:1** sobre `--canvas` (`#f6f7f9`). Ocorre **56 vezes** em `src/`, inclusive sobre fundos claros (`src/app/histologia/page.tsx:52`, `histologia/[slug]/page.tsx:80`, `summary-view.tsx:614`, `topic-trail.tsx:292`). | 1.4.3 (AA 4.5:1) / 1.4.11 (3:1) | **P0** | **P** | Elimina falha mais grave de contraste no tema claro trocando para `text-accent` (`#8a6114`, 5.53:1). |
| **A11Y-02** | **Contraste insuficiente de `--ink-faint` (`#7c8596`) em Tema Claro:** razão **3.47:1** sobre `--canvas`, **3.72:1** sobre `--surface`, **3.35:1** sobre `--surface-sunken`. Amplamente usado em texto pequeno (`text-xs`/`text-sm` em `footer.tsx:14,47`, `primitives.tsx:71,100,124`, `field.tsx:41`). | 1.4.3 (AA 4.5:1) | **P1** | **P** | Escurecer `--ink-faint` no `:root` para `#596273` (~5.9:1) corrige dezenas de telas de uma vez. |
| **A11Y-03** | **6 locais removem `outline` sem substituto visível de foco:** `embriologia/stage-diagram.tsx:62`, `flashcards/deck-hub.tsx:146`, `histologia/slide-library.tsx:100`, `topics/entity-drawer.tsx:119`, `topics/module-browser.tsx:261`, `ui/tabs.tsx:143`. | 2.4.7 / 2.4.11 (Focus Visible) | **P1** | **P** | Garante navegação por teclado sem perder o cursor de foco. |
| **A11Y-04** | **4 modais customizados sem focus-trap nativo:** `catalog-browser.tsx:195`, `card-figure.tsx:94`, `practice-figure.tsx:145`, `entity-drawer.tsx:115` usam `<div role="dialog" aria-modal="true">` em vez de `<Dialog>` (`showModal()`). Tab escapa para elementos atrás do modal. | 2.1.2 / 2.4.3 | **P1** | **P** | Migrar para `src/components/ui/dialog.tsx` resolve focus-trap e retorno de foco. |
| **A11Y-05** | **Loops `requestAnimationFrame` em Embriologia ignoram `prefers-reduced-motion`:** `embryo-3d-viewer.tsx`, `embryo-timelapse.tsx` e `morula-blastocyst-lab.tsx` não checam `matchMedia("(prefers-reduced-motion: reduce)")`. | 2.3.3 | **P2** | **P** | Evita desconforto vestibular em usuários sensíveis a movimento. |
| **A11Y-06** | **Canvas 3D sem controles de câmera por teclado:** `anatomy-viewer.tsx:342` e `embryo-3d-viewer.tsx` não permitem rotacionar/aproximar câmera via setas/+/- quando o canvas está focado. | 2.1.1 (Keyboard) | **P2** | **M** | Permite operar o Atlas 3D 100% por teclado/tecnologia assistiva. |
| **A11Y-07** | **Daltonismo em feedbacks de acerto/erro e destaques de acidentes ósseos:** Em `anatomy-viewer.tsx` (mancha vermelha → verde no acerto) e em `practice-exam.tsx` (`text-emerald-600` vs vermelho), a diferenciação depende fortemente de vermelho/verde. | 1.4.1 (Use of Color) | **P2** | **P** | Adicionar ícones explícitos (`Check`/`X`), padrões tracejados e opção "Modo daltônico" (azul/laranja). |
| **A11Y-08** | **`autoFocus` em `/busca` (`global-search.tsx:93`) e dois `<nav aria-label="Navegação principal">` simultâneos no DOM** (`header.tsx:38` e `mobile-nav.tsx:20`). | 2.4.3 / 1.3.1 | **P3** | **P** | Melhora experiência com NVDA/VoiceOver. |
