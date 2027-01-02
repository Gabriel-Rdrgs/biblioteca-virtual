# 02.4 — Auditoria de UX (Experiência e Jornadas do Usuário)

> **Navegação:** [← UI](./02-auditoria-03-ui.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Próxima: Acessibilidade →](./02-auditoria-05-acessibilidade.md)

## 1. Avaliação das 5 Jornadas Críticas do Estudante

### Jornada 1 — Onboarding (Primeiros 60 segundos)
- **FATO:** Não existe nenhum fluxo de onboarding em `src/`. Em produção (`https://biblioteca-virtual-cyan.vercel.app/`), o visitante cai em `/entrar` pedindo uma senha compartilhada. Após entrar, cai direto na Home Córtex (`/`), com metas zeradas, nome genérico e sem explicação de por onde começar.
- **Diagnóstico:** **Zero "momento uau" guiado.** O visitante não experimenta o Atlas 3D, o Microscópio nem o `Estudar Agora` nos primeiros 60 segundos.

### Jornada 2 — Primeiro Estudo
- **FATO:** O aluno que clica em `Estudar` (`/estudar`) vê um hub rico, com 4 abas (`Visão geral`, `Praticar`, `Atlas`, `Desempenho`) e uma segunda barra de ferramentas (`Anatomia 3D`, `Microscópio`, `Embriologia em breve`, `HA · ausculta em breve`). A trilha de tópico (`/topicos/[slug]`) é excelente (Resumo → Cartões → Questões → Concluir).
- **Fricção encontrada:** `/embriologia` existe e funciona, mas está inacessível pela navegação (`study-nav.tsx:L151` marca `"em breve"`). A busca global (`/busca`) não encontra tópicos, resumos, flashcards, questões nem estruturas 3D (`global-search.tsx:66-68`).

### Jornada 3 — Rotina Diária (Hábito)
- **FATO:** A Home Córtex + `Estudar Agora` (15/30/60 min) + `Modo Foco` + `FocusPill` no cabeçalho formam um excelente loop de rotina diária.
- **Fricção encontrada:** `Estudar Agora` (`src/lib/domain/session-plan.ts`) **ignora Anatomia 3D, Histologia e Prova Prática**. Além disso, como o progresso fica no `localStorage`, estudar no notebook à noite e revisar no celular no ônibus de manhã **não sincroniza nada** — quebrando o hábito diário!

### Jornada 4 — Véspera de Prova
- **FATO:** `/provas/[id]` oferece o semáforo "Como estou para a prova" (`readiness.ts`), o "Plano até a prova" (`study-plan.ts`) e os materiais ligados.
- **Fricção encontrada:** Se o aluno abrir a página a 2 dias da prova, o plano linear gera apenas 1 revisão (ou 0 no último dia) e não adapta a carga ao tempo real disponível nem prioriza os eixos onde o aluno tem menor acerto.

### Jornada 5 — Retorno Após 7 Dias de Ausência
- **FATO:** Não há fluxo de "Bem-vindo de volta" nem alívio de backlog (*catch-up mode*). Se o aluno ficar 7 dias sem abrir (ex.: semana de provas de outra matéria), acumula dezenas/centenas de cartões vencidos em `flashcards` e `anatomia/revisar`, sem opção de recalibrar ou fazer uma sessão de retomada de 10 min — gerando culpa e abandono (churn).

## 2. Achados com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **UX-01** | **Ausência total de onboarding e personalização inicial:** Nenhum componente de onboarding em `src/`; usuário novo cai na Home vazia sem configurar faculdade, período, próxima prova ou meta diária. | **P0** | **M** | Aumenta taxa de ativação D1 (meta ≥ 60% completam 1ª sessão em 24h). |
| **UX-02** | **Busca global obsoleta e sem `Cmd+K`:** `src/components/search/global-search.tsx:66-68` pesquisa apenas livros, disciplinas e planos de ensino. Não encontra os 106 tópicos, 2.393 flashcards, 813 questões, 205 estruturas 3D, 26 lâminas ou 5 estágios de embriologia. | **P0** | **M** | Transforma busca em hub central de navegação (estilo AMBOSS/Notion). |
| **UX-03** | **Rota `/embriologia` funcional escondida como `"em breve"`:** `src/components/app-shell/study-nav.tsx:151` define `href: null` e `src/lib/navigation.ts:37` não inclui `/embriologia` em `alsoMatches`. | **P1** | **P** | Desbloqueia instantaneamente um dos módulos mais impressionantes do app. |
| **UX-04** | **`MobileNav` permanece visível em telas imersivas:** `IMMERSIVE` em `study-nav.tsx:75-80` oculta a subbarra de abas em simulados, prova prática e leitor de PDF, mas `mobile-nav.tsx` continua ocupando 78 px fixos no rodapé do celular. | **P1** | **P** | Ganha ~10% de área útil em simulados, leitor e Atlas 3D no celular. |
| **UX-05** | **Rota `/disciplinas/mac-1` retorna 404 (slug não intuitivo):** Verificado no navegador: ID da disciplina é `mac-1`, mas a URL exige `/disciplinas/morfofuncional-aplicado-a-clinica-i`. Links diretos por sigla falham. | **P2** | **P** | Redirecionamento automático por sigla/ID melhora compartilhamento de links. |
| **UX-06** | **Sem "Modo Retomada" após ausência (7+ dias):** Acúmulo de cartões vencidos em Leitner sem opção de "Sessão leve de retorno (10 min)" ou redistribuição de atrasados. | **P1** | **P** | Reduz churn de estudantes que perdem o ritmo em semanas corridas. |
| **UX-07** | **Atalhos de teclado inconsistentes e sem ajuda (`?`):** Existem atalhos locais em 15 componentes (`1-4`, `Espaço`, `Enter`, setas), mas não há atalho global (`Cmd/Ctrl+K` busca, `?` folha de atalhos) nem padronização visível. | **P2** | **P** | Power users (perfil clássico de estudante de Medicina/Anki) ganham fluidez. |
| **UX-08** | **Arquitetura de informação (5 destinos + 2 níveis de abas):** Em `/anatomia` e `/histologia`, há 3 níveis horizontais simultâneos no desktop: `Header` → `StudyNav` (abas de Estudar) → `AtlasTools` (pílulas de Anatomia/Microscópio/Embriologia), além de filtros internos da página. Carga cognitiva alta em telas menores. | **P2** | **M** | Simplificar hierarquia para no máximo 2 níveis de navegação visíveis. |
