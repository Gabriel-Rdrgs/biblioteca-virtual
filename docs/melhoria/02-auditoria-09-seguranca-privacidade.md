# 02.9 — Auditoria de Segurança e Privacidade (LGPD)

> **Navegação:** [← Dados & Backend](./02-auditoria-08-dados-backend.md) · [Resumo Executivo](./00-resumo-executivo.md) · [Próxima: Qualidade de Conteúdo →](./02-auditoria-10-qualidade-conteudo.md)

## 1. Pontos Positivos Verificados (FATO)

- **Proteção contra Path Traversal sólida:** todas as rotas de arquivo (`/api/arquivos/[id]`, `/api/histologia/[...caminho]`, `/api/flashcards/figuras/[arquivo]`, `/api/resumos/[arquivo]`, `/api/simulados/[arquivo]`, `/api/planos/[id]`) aplicam `basename()`, regex estrita, whitelist de extensão e checagem `startsWith(STORAGE_DIR + sep)`.
- **Validação de upload PDF consistente:** `catalog-admin.ts:50-101` verifica tamanho exato e magic bytes `%PDF-` pós-upload (local e R2), deletando o arquivo se falhar.
- **Cookies de sessão bem configurados:** `httpOnly: true`, `sameSite: "lax"`, `secure` em HTTPS (`src/lib/auth.ts:110-125`).
- **Sem vazamento de stack trace** em `_shared.ts` (admin e flashcards).

## 2. Achados Críticos com Evidências

| ID | Achado (FATO / evidência) | Sev. | Esforço | Impacto Esperado |
|---|---|---|---|---|
| **SEC-01** | **Vulnerabilidades críticas em dependências de produção (`npm audit --omit=dev`):** `next@15.1.7` (em `package.json`, resolvida para `15.5.25` no lockfile) apresenta **1 vulnerabilidade CRÍTICA** (multi-advisory: exposição de cookie `HttpOnly` em Edge routes `GHSA-f3mh-rxg3-f5g2`, SSG/ISR cache poisoning, RCE via SVG no Image Optimization, DoS em Server Actions) e **4 ALTAS** (`postcss`, `sharp`, `source-map-js`, `zod <4.6.6`). | **P0** | **P** | Elimina CVEs críticos antes de abrir para contas reais e pagamentos. |
| **SEC-02** | **Escalação de privilégio para Admin se `ATLAS_COOKIE_SECRET` não estiver definida:** `src/lib/auth.ts:35` faz fallback para `ATLAS_SENHA_TURMA`. Como todos os alunos conhecem a senha da turma, qualquer aluno poderia forjar um cookie `atlas_admin` válido (`admin:<exp>.<hmac>`). | **P0** | **P** | Falhar explicitamente (fail-closed) se `ATLAS_COOKIE_SECRET` estiver ausente ou < 32 bytes. |
| **SEC-03** | **Autenticação por senha compartilhada incompatível com SaaS:** Impossível revogar um aluno inadimplente, impedir compartilhamento de conta, auditar acessos ou isolar dados por usuário. | **P0** | **G** | Substituir por Supabase Auth (email/senha, Google OAuth, Magic Link) + JWT/sessão com limite de dispositivos simultâneos (antifraude). |
| **SEC-04** | **Ausência total de Rate Limiting:** `/api/entrar`, `/api/admin/entrar`, `/api/flashcards/turma` e `/api/flashcards/erros` aceitam requisições ilimitadas — vulnerável a força bruta de senha e spam/DoS no bucket R2. | **P0** | **P** | Aplicar rate limit distribuído (Upstash Redis / Cloudflare WAF) por IP e por usuário. |
| **SEC-05** | **Ausência global de Headers de Segurança:** `next.config.ts` e `src/middleware.ts` não configuram `Content-Security-Policy` (CSP), `Strict-Transport-Security` (HSTS), `X-Frame-Options: DENY` / `frame-ancestors 'none'`, `Referrer-Policy` ou `Permissions-Policy`. `X-Content-Type-Options: nosniff` só existe em `/api/arquivos/[id]:89`. | **P1** | **P** | Bloqueia clickjacking, MIME sniffing e mitiga XSS. |
| **SEC-06** | **SVG servido inline sem sandbox CSP:** `/api/flashcards/figuras/[arquivo]:17,58` e `/api/simulados/[arquivo]:18,60` servem `.svg` com `Content-Disposition: inline` e sem `Content-Security-Policy: sandbox`. Qualquer SVG malicioso executaria JS na origem do Atlas. | **P1** | **P** | Adicionar `Content-Security-Policy: sandbox` + `X-Content-Type-Options: nosniff` (ou converter SVGs para WebP/sanitizar). |
| **SEC-07** | **Open Redirect via barra invertida em `safeNext`:** `src/app/api/entrar/route.ts:11-14` e `api/admin/entrar/route.ts:13-16` permitem `/\evil.com`, que `new URL("/\\evil.com", origin)` normaliza para `https://evil.com/`. | **P1** | **P** | Validar `value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")` e conferir `url.origin === request.nextUrl.origin`. |
| **SEC-08** | **Não conformidade LGPD (Lei 13.709/2018):** `/uso-responsavel/page.tsx:110-115` afirma que *"não coleta dados pessoais"*, mas `SharedDeckRecord.author` (`src/lib/shared-decks.ts:36,107`) é enviado ao servidor e salvo no R2. Não existem `/privacidade`, `/termos`, canal do DPO/Encarregado, registro de consentimento nem fluxo unificado de portabilidade/exclusão (Art. 18 LGPD). | **P0** | **M** | Obrigatório antes de cadastrar e-mails, CPFs (nota fiscal) e métricas de estudo de estudantes. |
| **SEC-09** | **Ausência de verificação `Origin`/`Referer` (CSRF) e vazamento de tamanho de senha por timing:** `src/lib/auth.ts:58` retorna cedo se `a.length !== b.length`; rotas mutáveis dependem apenas de `SameSite=Lax`. | **P2** | **P** | Usar `crypto.timingSafeEqual` sobre hashes SHA-256 e validar `Origin` em `POST/PUT/PATCH/DELETE`. |
| **SEC-10** | **Vazamento de `error.message` cru e sobrescrita arbitrária em `/api/admin/upload/[name]`:** `route.ts:58-59` devolve erro interno de disco ao cliente; `:15,24` não verifica se o nome foi emitido por `/api/admin/upload-url`. | **P2** | **P** | Sanitizar erro e restringir upload local a tokens assinados de curta duração. |

## 3. Pagamentos (PCI-DSS) e Antifraude de Conta (Para Fase 2)

- **Pagamentos (PCI-DSS SAQ A):** Nunca trafegar nem armazenar dados de cartão no servidor do Atlas. Usar **Checkout hospedado / Elements** de gateway certificado no Brasil (**Stripe Brasil** ou **Asaas / Pagar.me** para suportar Pix recorrente + cartão em 12x, essencial para o plano anual no Brasil — como faz o SanarFlix!). Webhooks sempre validados por assinatura HMAC e processados de forma idempotente.
- **Antifraude contra compartilhamento de conta (rateio de turma):**
  - Limite de **2 sessões/dispositivos ativos simultâneos** (ex.: 1 desktop + 1 mobile) com revogação automática da sessão mais antiga (estilo Spotify/Netflix).
  - Telemetria de anomalia (múltiplos IPs/cidades simultâneos no mesmo minuto) com aviso amigável e convite ao plano Turma (desconto progressivo converte "rateadores" em pagantes!).
  - Marca d'água invisível/discreta em PDFs gerados pelo usuário (se aplicável).
