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

## Histologia (79 objetivas; amostra de 8)

| Arquivo              | Amostra                                                                                                 | Divergências de 1 nível | De 2 ou mais |
| -------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------- | ------------ |
| histologia-objetivas | aorta-03, cerebelo-01, medula-espinal-04, esfregaco-sangue-05, colon-01, tireoide-03, card-01, nervo-03 | tireoide-03 (1→2)       | 0            |

Resultado: 1 de 8 (12,5%) diverge em 1 nível e nenhuma em 2 ou mais; o arquivo fica.

A histologia concentra-se em Muito fácil (43 de 79, 54%) e todos os eixos passam de 60% num nível
(são eixos de 3 a 6 questões). Relida a rubrica e confirmado: quase todas são de reconhecer uma
estrutura ou um fato a partir de uma descrição curta, sem caso nem integração. Na releitura, as
questões cujos distratores são a tríade de nomes vizinhos (epineuro/perineuro/endoneuro,
epimísio/perimísio/endomísio, limitante elástica interna/externa, epitélio queratinizado/não
queratinizado) passaram de D1 para D2, porque essa troca é a confusão típica. Observação para o
Gabriel: faltam questões de histologia de nível 4 e 5 (caso, comparação entre lâminas, integração
com fisiologia).

## Parasitologia (60 questões; amostra de 8)

| Arquivo                   | Amostra                       | Divergências de 1 nível | De 2 ou mais |
| ------------------------- | ----------------------------- | ----------------------- | ------------ |
| parasitologia-objetivas   | paras-o34, o38, o49, o46, o53 | paras-o49 (2→3)         | 0            |
| parasitologia-discursivas | paras-d13, d8, d10            | nenhuma                 | 0            |

Resultado: 1 de 8 (12,5%) diverge em 1 nível e nenhuma em 2 ou mais; os arquivos ficam.

Eixo com mais de 60% num nível, relido e confirmado: `leishmania-toxo` (5 de 8 em Média: casos
clínicos com reconhecimento de padrão e sorologia). As discursivas do caderno de parasitologia ficam
entre Difícil e Muito difícil: cada uma pede ciclo, mecanismo e conduta a partir de um caso com
figura, com 8 a 10 ideias esperadas.

## IC I (60 questões; amostra de 8)

| Arquivo          | Amostra                    | Divergências de 1 nível | De 2 ou mais |
| ---------------- | -------------------------- | ----------------------- | ------------ |
| ic-1-objetivas   | ic-o34, o38, o49, o46, o53 | ic-o38 (3→4)            | 0            |
| ic-1-discursivas | ic-d13, d8, d10            | nenhuma                 | 0            |

Resultado: 1 de 8 (12,5%) diverge em 1 nível e nenhuma em 2 ou mais; os arquivos ficam. (Os ids
sorteados repetem as posições da parasitologia porque os arquivos têm o mesmo tamanho e a semente é
fixa.) Nenhum eixo passa de 60% num nível.

## AES 2 (60 questões; amostra de 8)

| Arquivo           | Amostra                     | Divergências de 1 nível | De 2 ou mais |
| ----------------- | --------------------------- | ----------------------- | ------------ |
| aes-2-objetivas   | aes-o34, o38, o49, o46, o53 | aes-o34 (3→4)           | 0            |
| aes-2-discursivas | aes-d13, d8, d10            | nenhuma                 | 0            |

Resultado: 1 de 8 (12,5%) diverge em 1 nível e nenhuma em 2 ou mais; os arquivos ficam.

Eixo com mais de 60% num nível, relido e confirmado: `regulacao-epigenetica` (8 de 13 em Média:
mecanismos como metilação, acetilação e splicing aplicados a um caso clínico com dados claros).

## AES 1 (155 questões; amostra de 27)

| Arquivo             | Amostra                        | Divergências de 1 nível | De 2 ou mais |
| ------------------- | ------------------------------ | ----------------------- | ------------ |
| aes-1-objetivas     | aes1-cel-o05, cel-o06, cel-o12 | aes1-cel-o05 (1→2)      | 0            |
| aes-1-discursivas   | aes1-cel-d02, cel-d03, cel-d01 | nenhuma                 | 0            |
| aes-1-membrana      | aes1-mem-o10, mem-o12, mem-d03 | nenhuma                 | 0            |
| aes-1-transporte    | aes1-tra-o10, tra-o12, tra-d03 | nenhuma                 | 0            |
| aes-1-endomembranas | aes1-end-o10, end-o12, end-d03 | aes1-end-d03 (5→4)      | 0            |
| aes-1-lisossomos    | aes1-lis-o10, lis-o12, lis-d03 | nenhuma                 | 0            |
| aes-1-mitocondria   | aes1-mit-o10, mit-o12, mit-d03 | nenhuma                 | 0            |
| aes-1-citoesqueleto | aes1-cit-o10, cit-o12, cit-d03 | nenhuma                 | 0            |
| aes-1-nucleo        | aes1-nuc-o10, nuc-o12, nuc-d03 | aes1-nuc-o10 (2→3)      | 0            |

Resultado: 3 de 27 (11%) divergem em 1 nível e nenhuma em 2 ou mais; nenhum arquivo refeito.
Nenhum eixo passa de 60% num nível. As objetivas de AES 1 concentram-se em Fácil e Média (95 de
131): muitas são perguntas diretas de estrutura e função; as de caso clínico ou experimento ficam
em Média e Difícil. As discursivas são em geral descritivas (dois itens, 3 a 5 ideias cada) e ficam
entre Média e Difícil; só as que pedem cadeia causal ou experimento chegam a Muito difícil.

## Estações da prova prática (57 estações de `mac1.json`; amostra de 6)

Cada estação tem um nível só, pesando a pergunta mais exigente (as perguntas não têm id próprio).
Convenção: ler o número ou a seta numa figura conta como contexto C1 (o dado está na imagem, não no
enunciado). As figuras do Netter e dos livros não foram abertas: a classificação usa o texto da
estação e as opções.

| Arquivo   | Amostra                                      | Divergências de 1 nível | De 2 ou mais |
| --------- | -------------------------------------------- | ----------------------- | ------------ |
| mac1.json | st19, st23, seta-moore_145, st34, st31, st38 | nenhuma                 | 0            |

Resultado: nenhuma divergência na amostra.

Distribuição: 45 Fácil e 12 Média; nenhuma Muito fácil, Difícil ou Muito difícil. Os eixos passam
quase todos de 60% em Fácil; relidos e confirmados: a estação típica pede identificar uma estrutura
numerada e dizer um fato dela (inervação, articulação, origem), com distratores plausíveis. Só as
estações com caso clínico (st4, st22, st24, st25), com tríade de nomes vizinhos ou com pergunta
negativa chegam a Média. A pressão de tempo da prova (1:30 de leitura e 1:30 de resposta) não entra
na rubrica. Observação para o Gabriel: não há estação de nível 4 ou 5.
