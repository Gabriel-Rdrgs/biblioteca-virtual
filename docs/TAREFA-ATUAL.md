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

## Módulos (80, 72 tópicos previstos)

- **MAC I:** Anatomia 13 · Histologia 13 · Embriologia 5 (gametogênese e ciclo ovariano → 1ª, 2ª,
  3ª e 4ª semanas) · Parasitologia 6. Estação de prova prática só em Anatomia, Histologia e
  Embriologia (a de HA é diferente e fica para depois).
- **Demais matérias, pelos planos de ensino:** HA I 8 · IESCG I 6 · HM I 6 · IC I 6 · AES 1 4 ·
  AES 2 (Biologia celular) 7 · AES 3 6. Tópico sem material aparece como "Em breve · previsto no
  plano de ensino"; quando o material entra com o mesmo slug, o módulo passa a abri-lo.
- Músculos: cada eixo de miologia traz ação e inervação de cada músculo e os movimentos da região;
  os módulos de nervos aprofundam.

## Estado atual

- **Feito:** Fases 1 a 3 e o piloto da Fase 4 (aula de referenciais), tudo na `main`.
- **Para o Gabriel:** (1) as capas da anatomia e as fotos do Commons já estão no R2 (subidas pelo
  Claude em 11/12); (2) revisar o piloto em `/topicos/anatomia-referenciais`; (3) revisar as aulas
  de transporte (`/topicos/celula-bioquimica-homeostase-transporte`), de endomembranas
  (`/topicos/celula-bioquimica-endomembranas`) de lisossomos
  (`/topicos/celula-bioquimica-lisossomos-peroxissomos`) de mitocôndria (`/topicos/celula-bioquimica-mitocondria`) e de citoesqueleto (`/topicos/celula-bioquimica-citoesqueleto`) e de núcleo (`/topicos/celula-bioquimica-nucleo`); (4) a citologia terminou: já pode trocar as chaves do R2 (as fotos do núcleo já subiram). (5) **osteologia:** rodar `npm run upload:storage flashcards` e `npm run upload:storage simulados` (renders e figuras das questões, que estão só em `storage/`) e revisar `/topicos/anatomia-osteologia-geral`, as questões `anat-oss-*` e o baralho `anatomia-osteologia`.
- **Citologia de AES 1:** um eixo por ciclo. Feitos: visão geral, membrana, transporte,
  endomembranas, lisossomos e peroxissomos, mitocôndria, citoesqueleto e núcleo: os oito eixos estão completos. Fotos com licença livre vêm do manifesto
  `src/lib/data/figuras/commons.json`.

## Próximos passos

0. **IESCG I (brief de 12/12):** T1 a T7 prontos para o Gabriel revisar em `/topicos?materia=iescg-1`; falta o eixo das PIC (`apoio-pic-portfolio`) e o módulo 8. Questões novas usam a escala de dificuldade de 5 níveis (rubrica A–E). A BVS (portarias) ainda recusa o container; slides das professoras usados como roteiro.

1. Ajustes do Gabriel no piloto (esquemas, escolha das fotos, legendas).
2. Demais aulas de anatomia (feitas: referenciais e osteologia; `irrigacao-ms` abaixo da meta),
   um eixo por ciclo, com manifesto do `render-atlas`.
3. Capas da histologia a partir dos blocos das lâminas (estão só no R2): script para o Gabriel.

## Critérios de aceite

- [x] Todo tópico em exatamente um módulo; nenhum slug desconhecido; ordens contíguas; capa e
      crédito em todo módulo; nenhum módulo vazio (`tests/modules.test.ts`)
- [x] Código novo lê por `src/lib/repository`, sem importar `@/lib/data` nas telas
- [x] Em 393 px, 2 cards de módulo inteiros na primeira tela; desktop em 2 a 3 colunas
- [x] `/topicos/<slug>` e `/topicos#<matéria>` continuam valendo
- [x] Capas ≤ 80 KB, com `alt`, véu com contraste ≥ 4,5:1 nos dois temas, créditos no rodapé
- [x] Aula de referenciais: ≥ 6 imagens, 1 por seção espacial, ≥ 1 esquema SVG, ≥ 1 `corpo3d`
- [x] `npm run check` verde ao fim de cada fase

## Armadilhas e pontos de atenção

- Sem selo "Revisar" para o aluno; só tokens de `globals.css`; brasão intocado.
- Nada de figura do Moore nem do Netter em `public/`; "Figura X.Y" só com o número dado pelo Gabriel.
- Não tocar em `auth.ts`, `middleware.ts`, `src/app/api/**` nem no formato do `localStorage`.
- O `next/image` não otimiza figura atrás da senha: usar `unoptimized`.

## Registro de andamento

| Data       | Quem   | O que foi feito                                                                                                                                                                                                                              | Próximo passo                    |
| ---------- | ------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| 13/12/2026 | Claude | IESCG I lote T5: 6 aulas (desigualdades, população negra, indígena, campo e águas, deficiência, trabalhador), 24 quadros, 60 objetivas e 12 discursivas na escala 1–5, 150 cartões. Check verde (1005); e2e 53 ok.                           | Gabriel revisa; lote T6          |
| 13/12/2026 | Claude | IESCG I lote T6: aulas de promoção da saúde (Ottawa, prevenção × promoção, PNPS) e de educação em saúde (PNEPS, continuada, PNEP-SUS), 11 quadros, 20 objetivas e 4 discursivas na escala 1–5, 50 cartões. Check verde (1050); e2e 52 ok.    | Gabriel revisa; lote T4 (ACS)    |
| 13/12/2026 | Claude | IESCG I lote T4: aulas de visita domiciliar e ACS (Lei 11.350, AD1, CF art. 198) e de abordagem familiar (genograma, ecomapa, cuidador), 10 quadros, 20 objetivas e 5 discursivas na escala 1–5, 50 cartões. Check verde (1082); e2e 52 ok.  | Gabriel revisa; lote T7          |
| 17/12/2026 | Claude | IESCG I lote T7: aula de saúde planetária (conceitos, CF e Lei 8.080, clima pela OMS, vigilância ambiental, AdaptaSUS, do ambiente à UBS), 6 quadros, 10 objetivas e 2 discursivas na escala 1–5, 25 cartões. Check verde (1118); e2e ok.    | Gabriel revisa; eixo das PIC     |
| 15/12/2026 | Claude | Osteologia (anatomia/osteologia-geral): aula de 10 seções com 6 esquemas e renders do atlas 3D, 36 pontos com fonte, 14 objetivas e 4 discursivas (níveis 1–5), baralho de 44 cartões; atlas ganhou `?lado=`. Check verde (1101); e2e 32 ok. | Gabriel sobe as imagens e revisa |
