# Direção do 3D de Embriologia (Fase 2) e Pipeline do Colab (Fase 3)

## Decisão de direção do 3D

| Critério | Opção A — Realista (PBR / microscopia) | Opção B — Didático-esquemático (escolhida) |
| --- | --- | --- |
| **Leitura pelo aluno de 1º período** | Mais difícil distinguir limites entre epiblasto, hipoblasto, mesoderma e trofoblasto. | **Imediata:** mesma paleta universal do 2D (`azul = embrioblasto/ectoderma`, `rosa = trofoblasto/córion`, `ciano = blastocele/fluido`, `vermelho = mesoderma`, `amarelo = hipoblasto/endoderma`, `roxo = crista neural`). |
| **Consistência visual no app** | Destaca-se do 2D e exige tradução mental constante. | **100% consistente** entre 2D, 3D, plano de corte, setas de fluxo e modo comparação lado a lado. |
| **Desempenho (60 fps em notebook comum)** | Texturas PBR pesadas + shaders caros. | **Leve e nítido:** geometria orgânica limpa, sombreado suave, plano de corte real (`clippingPlanes`) e carregamento sob demanda. |

**Decisão:** adotamos **Opção B (Didático-esquemático)** com rigor anatômico (células compactadas com junções, fluxo de fluido osmótico com setas/partículas, corte real para ver a blastocele e diferenciação clara entre citotrofoblasto e sinciciotrofoblasto). Nenhuma mistura de estilos.

## Pipeline no Google Colab (`/colab/embriologia_assets_colab.ipynb`)

O notebook em `colab/embriologia_assets_colab.ipynb` permite gerar fora do navegador do aluno:
1. Malhas `.glb` orgânicas otimizadas (compactação da mórula, blastocisto em corte, disco bilaminar e neurulação) usando `trimesh` + `scipy` / `numpy` (ou Blender `bpy`).
2. O arquivo leve `public/assets/embriologia/keyframes.json` com a coreografia de câmera, etapas de Mórula → Blastocisto e transições entre semanas.
3. O app Next.js carrega **apenas os arquivos estáticos em `public/assets/embriologia/`** — nunca depende do Colab em tempo de execução.
