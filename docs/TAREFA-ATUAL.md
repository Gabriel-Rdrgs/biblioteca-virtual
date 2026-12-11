# Tarefa atual

## Título e objetivo

**Tópicos em módulos numerados, com capas, e imagens nos resumos.** Ao final: em `/topicos` e na
aba "Estudar" de cada matéria, os tópicos aparecem como módulos numerados (do básico ao integrado),
com progresso, capa e uma estação de prova prática por módulo; e nenhuma aula de anatomia sai sem
imagem, esquema ou 3D. Brief do Gabriel de 11/12/2026 (Partes A, B e C).

## Contexto

- A tarefa anterior (passos 2 e 3 do Cline: filtro por dificuldade e estatística por questão) ficou
  pausada; o texto dela está no histórico do Git deste arquivo (`e65ad6c`).
- Decisões do Gabriel (11/12): commits e push direto na `main`; módulos **mais divididos** (cerca de
  um por eixo ou par de eixos); **uma estação de prova prática dentro de cada módulo**.
- Numeração por área ("Anatomia · Módulo 8"): em MAC I as quatro áreas correm em paralelo.
- O container do Claude não alcança Wikimedia nem GDC e não tem `storage/`: capas e figuras são
  geradas por script que o Gabriel roda e sobe com `npm run upload:storage`. Até subir, a capa é a
  arte SVG.

## Módulos (45)

- **Anatomia (13):** linguagem · ossos e articulações · músculo · crânio · face e pescoço · coluna e
  dorso · paredes do abdome e da pelve · MS ossos/articulações · MS músculos · MS nervos e vasos ·
  MI ossos/articulações · MI músculos · MI nervos. Temas da prática (úmero, bíceps, cotovelo,
  radial, fêmur, joelho) no fim do módulo do assunto.
- **Histologia (13):** epitélios · conjuntivo · cartilagem · osso · sangue · músculo · nervo e medula
  · encéfalo · vasos · pele · pulmão · glândulas · tubo digestivo.
- **Embriologia (4):** ovário · implantação · gastrulação · neurulação.
- **Parasitologia (6):** introdução · protozoários intestinais e urogenitais · do sangue e dos
  tecidos · cestódeos · trematódeos · nematódeos.
- **IC I (5)** e **AES 2 · Biologia celular (4).**

## Estado atual

- **Feito:** Fase 1 (dados, Zod, repository `src/lib/repository/modules.ts`, testes).
- **Falta:** Fase 2 (telas), estação por módulo, Fase 3 (capas), Fase 4 (imagens da aula de
  referenciais, piloto: parar e mostrar).

## Próximos passos

1. **Fase 2:** `ModuleBrowser` em `/topicos` (chips de matéria e de área) e na aba "Estudar";
   painel do módulo aberto com a lista numerada; migalhas, faixa do módulo e anterior/próximo na
   página do tópico. E2E obrigatório (393 px e desktop, claro e escuro).
2. **Estação do módulo:** montada do que já existe (estações da prova prática, estruturas do 3D,
   lâminas em modo prova, questões do banco). Mostrar o desenho ao Gabriel antes de codar.
3. **Fase 3:** `tools/render-atlas.mjs` com manifestos; capas WebP ≤ 80 KB em `storage/resumos/`;
   rodapé de créditos.
4. **Fase 4:** bloco `esquema`, crédito em `figuras`, cobertura de imagens; piloto em referenciais.

## Critérios de aceite

- [x] Todo tópico em exatamente um módulo; nenhum slug desconhecido; ordens contíguas; capa e
      crédito em todo módulo; nenhum módulo vazio (`tests/modules.test.ts`)
- [x] Código novo lê por `src/lib/repository`, sem importar `@/lib/data` nas telas
- [ ] Em 393 px, 2 cards de módulo inteiros na primeira tela; desktop em 2 a 3 colunas
- [ ] `/topicos/<slug>` e `/topicos#<matéria>` continuam valendo
- [ ] Capas ≤ 80 KB, com `alt`, véu com contraste ≥ 4,5:1 nos dois temas, créditos no rodapé
- [ ] Aula de referenciais: ≥ 6 imagens, 1 por seção espacial, ≥ 1 esquema SVG, ≥ 1 `corpo3d`
- [ ] `npm run check` verde ao fim de cada fase

## Armadilhas e pontos de atenção

- Sem selo "Revisar" para o aluno; só tokens de `globals.css`; brasão intocado.
- Nada de figura do Moore nem do Netter em `public/`; "Figura X.Y" só com o número dado pelo Gabriel.
- Não tocar em `auth.ts`, `middleware.ts`, `src/app/api/**` nem no formato do `localStorage`.
- O `next/image` não otimiza figura atrás da senha: usar `unoptimized`.

## Registro de andamento

| Data       | Quem   | O que foi feito                                                                                                                                                                      | Próximo passo                   |
| ---------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------- |
| 11/12/2026 | Claude | Fase 1: 45 módulos validados por Zod em `data/modulos`, `repository/modules.ts` (numeração, vizinhos, "Outros", créditos) e testes. `npm run check` verde (42 arquivos, 633 testes). | Fase 2: `ModuleBrowser` e telas |
