# O modelo 3D: Z-Anatomy

O corpo do atlas é o [Z-Anatomy](https://github.com/Z-Anatomy/Models-of-human-anatomy)
(CC BY-SA 4.0, sobre as malhas da BodyParts3D). Ele traz ossos, músculos,
nervos (curvas), vasos e os rótulos dos acidentes. Este pipeline tira do
arquivo do Blender o que o Atlas usa e grava num GLB leve para a web.

## O que é preciso

- `Z-Anatomy.zip` do repositório acima (87 MB). Dentro, `Z-Anatomy/Startup.blend` (307 MB).
- Blender 4.2 LTS (o zip portátil serve; nada é instalado). O arquivo inteiro não
  cabe na memória de uma máquina de 8 GB; os scripts trazem uma coleção por vez.
- Python com numpy (`acidentes.py`, `casamento.py`, `montar.py`) e Node (`empacotar.mjs`,
  que usa o `meshoptimizer` já em `node_modules`).

## Os passos

```sh
B=blender.exe; Z=Startup.blend; OUT=pasta-de-trabalho
# 1. Exportar cada sistema (malhas cruas, curvas e rótulos)
$B -b --factory-startup --python exportar.py -- $Z $OUT esqueleto skeleton "Skeletal system"
$B -b --factory-startup --python exportar.py -- $Z $OUT musculos muscles "Muscular system"
$B -b --factory-startup --python exportar.py -- $Z $OUT nervos nerves "Peripheral nervous system"
$B -b --factory-startup --python exportar.py -- $Z $OUT sentidos skeleton \
  obj:Sclera.l obj:Sclera.r obj:Cornea.l obj:Cornea.r obj:Helix.l obj:Helix.r ...  # orelha: ver casamento.py
# 2. Casar as peças das fichas com as do Z-Anatomy -> src/lib/data/anatomia/z-anatomy/pecas.json
python casamento.py $OUT
# 3. Nervos do Atlas e plano do modelo (camadas) -> z-anatomy/nervos.json, $OUT/plano.json
python montar.py $OUT
# 4. Simplificar, quantizar, comprimir -> public/anatomia/z-anatomy.meshopt.glb
node empacotar.mjs ../../../public/anatomia/z-anatomy.meshopt.glb --plano $OUT/plano.json \
  $OUT/esqueleto.glb:0.5 $OUT/sentidos.glb:0.6 $OUT/musculos.glb:0.3
```

`aplicar.py` e `acidentes.py` fizeram a troca do modelo antigo (écorché) para
este, em 30/11/2026: reescreveram as peças das fichas e levaram os 120 acidentes
para os ossos novos (alinhamento por osso, erro mediano de 1,8 mm). Não precisam
rodar de novo; ficam como registro de como os dados foram feitos.

## Conferências

- `tests/nerves-3d.test.ts` lê o GLB publicado: toda peça citada por uma ficha ou
  acidente existe no modelo, na camada da ficha; os nervos estão dentro do corpo.
- Uma peça nova numa ficha precisa existir no Z-Anatomy com o mesmo nome (em
  minúsculas, sem "Left/Right").
