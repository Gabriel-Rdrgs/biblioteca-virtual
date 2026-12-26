# Pipeline de GPU no Google Colab — Embriologia (Atlas)

Estes notebooks usam a **GPU Tesla T4** do Google Colab para gerar assets 3D animados (`.glb` com Draco), vídeos cinemáticos (Cycles GPU) e texturas PBR/normal maps **sem que a aplicação web dependa do Colab em tempo de execução**.

Todos os notebooks salvam checkpoints em `/content/drive/MyDrive/atlas-embriologia-checkpoints/` — se a sessão do Colab expirar, basta executar novamente e o pipeline retoma de onde parou.

## Ordem de execução

1. **[01_blender_glb_animado_colab.ipynb](./01_blender_glb_animado_colab.ipynb)** (~3–4 min na T4)
   - Instala **Blender 4.2.3 LTS headless**, cria modelos orgânicos com **keyframes + shape keys** (cavitação do blastocisto, crescimento do sinciciotrofoblasto) e exporta `.glb` com compressão **Draco** + checkpoints `.blend`.
2. **[02_render_cinematico_cycles_colab.ipynb](./02_render_cinematico_cycles_colab.ipynb)** (~4–6 min na T4)
   - Renderiza os `.blend` em **Cycles CUDA + Denoiser** (1280×720, 30 fps) e gera `.webm` (VP9) e `.mp4` (H.264) para o modo cinemático / fallback.
3. **[03_texturas_normalmaps_posproc_colab.ipynb](./03_texturas_normalmaps_posproc_colab.ipynb)** (~1–2 min)
   - Gera **Normal Map** e **Roughness Map** celulares (CC0, procedural em NumPy/OpenCV), valida o orçamento de tamanho (`GLB <= 3 MB`, `textura <= 512 KB`) e baixa `embriologia_gpu_assets.zip`.

## Como instalar os assets baixados no projeto (1 comando)

Depois que o Colab baixar `embriologia_gpu_assets.zip` para sua pasta `Downloads`:

```powershell
npm run embriologia:instalar-gpu
```

Recarregue `http://localhost:3000/embriologia` — o visualizador 3D detecta e reproduz automaticamente os `.glb` animados (com `THREE.AnimationMixer` + `DRACOLoader`).
