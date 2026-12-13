# Auditoria da classificação de dificuldade

Como manda o brief de 13/12/2026 (passo 3c): depois da primeira passada, uma amostra de 10% de cada
arquivo (mínimo 3) é sorteada (semente fixa `20261213`), relida e reclassificada **sem olhar** a nota
da primeira passada. Refaz-se o arquivo se mais de 10% da amostra divergir em mais de 1 nível.

Limite honesto: quem reclassifica é o mesmo avaliador da primeira passada (Claude), então a amostra
mede a coerência da rubrica, não a concordância entre pessoas. A conferência entre avaliadores fica
para a revisão humana.

## Anatomia (122 questões; amostra de 16)

| Arquivo                                   | Amostra                           | Divergências de 1 nível    | De 2 ou mais |
| ----------------------------------------- | --------------------------------- | -------------------------- | ------------ |
| anatomia-objetivas + anatomia-discursivas | anat-o19, o23, o60, o57, o34, o31 | nenhuma                    | 0            |
| anatomia-n2                               | anat-n2-o28, n2-o20, n2-d8, n2-d2 | nenhuma                    | 0            |
| anatomia-aulas (irrigação)                | anat-irr-o3, irr-o2, irr-o7       | irr-o3 (5→4), irr-o7 (3→2) | 0            |
| anatomia-referenciais                     | anat-ref-o10, ref-o8, ref-d2      | nenhuma                    | 0            |

Resultado: 2 de 16 (12,5%) divergem em 1 nível e nenhuma em 2 ou mais. Nenhum arquivo refeito; as
notas da primeira passada ficam.

Eixos com mais de 60% num nível só, relidos e confirmados: `cranio` (5 de 8 em Fácil: identificação
de ossos e forames), `coluna` (5 de 8 em Média), `dorso` (4 de 5 em Fácil), `artrologia-geral`,
`esqueleto-ms` e `miologia-ms` (eixos de 4 questões).
