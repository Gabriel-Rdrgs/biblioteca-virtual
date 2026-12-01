"""Exporta um sistema do Z-Anatomy (Blender) para os arquivos crus do Atlas.

    blender -b --factory-startup --python scripts/anatomia/z-anatomy/exportar.py -- \\
        Startup.blend SAIDA NOME CAMADA "Coleção 1" ["Coleção 2" ...] ["obj:Objeto.l" ...]

Um argumento "obj:Nome" traz um objeto avulso (o olho e a orelha não estão
nas coleções dos sistemas).

O Startup.blend (307 MB) não cabe na memória de uma vez: o script traz só as
coleções pedidas (vínculo, sem copiar), põe na cena para a matriz de mundo
valer e grava, sem usar o exportador do Blender:

  SAIDA/NOME.glb          uma malha por objeto de lado (.l/.r) ou da linha média,
                          triângulos, Y para cima; extras {name: "Left X", layer,
                          side, colls} — o nome no formato que o visualizador já lê.
  SAIDA/NOME-curves.json  curvas (nervos, vasos): a curva amostrada (Bézier com
                          as alças), no mundo, Y para cima; raio do tubo.
  SAIDA/NOME-labels.json  rótulos: texto e a ponta da linha indicadora (.j) — o
                          ponto exato do acidente na superfície.

Depois: empacotar.mjs (simplifica e comprime) e montar.py (dados do Atlas).
Z-Anatomy: CC BY-SA 4.0 (malhas da BodyParts3D, CC BY-SA 2.1 JP).
"""
import bpy, bmesh, sys, json, re, struct
import numpy as np
from mathutils import Vector
from mathutils.geometry import interpolate_bezier

args = sys.argv[sys.argv.index("--") + 1:]
src, outdir, name, layer = args[0], args[1], args[2], args[3]
wanted = args[4:]

single = [w[4:] for w in wanted if w.startswith("obj:")]
wanted = [w for w in wanted if not w.startswith("obj:")]
with bpy.data.libraries.load(src, link=True) as (data_from, data_to):
    data_to.collections = [c for c in wanted if c in data_from.collections]
    data_to.objects = [o for o in single if o in data_from.objects]
missing = (set(wanted) - {c.name for c in data_to.collections if c is not None}) | (
    set(single) - {o.name for o in data_to.objects if o is not None})
if missing:
    print("AVISO: não encontrados:", missing)

# Na cena e com o grafo avaliado: só assim a matriz de mundo (pais, restrições) vale.
for c in data_to.collections:
    if c is not None:
        bpy.context.scene.collection.children.link(c)
loose = bpy.data.collections.new("Avulsos")
bpy.context.scene.collection.children.link(loose)
for o in data_to.objects:
    if o is not None:
        loose.objects.link(o)
bpy.context.view_layer.update()
dg = bpy.context.evaluated_depsgraph_get()

objs, colls = {}, {}
def walk(c, path):
    for o in c.objects:
        objs.setdefault(o.name, o)
        colls.setdefault(o.name, path + [c.name])
    for ch in c.children:
        walk(ch, path + [c.name])
for c in data_to.collections:
    if c is not None:
        walk(c, [])
walk(loose, [])

SIDE = re.compile(r"\.(l|r)$")
def side_of(n):
    m = SIDE.search(n)
    return {"l": "left", "r": "right"}[m.group(1)] if m else "midline"
def base(n):
    return SIDE.sub("", n)
def display(n):
    s = side_of(n)
    return f"{'Left' if s == 'left' else 'Right'} {base(n)}" if s != "midline" else base(n)
def plain(n):
    # Malha de estrutura: com lado (.l/.r) ou sem sufixo nenhum. .t/.j/.g... são rótulos.
    return not re.search(r"\.[a-z]+$", n) or bool(SIDE.search(n))
def yup(v):
    return (v.x, v.z, -v.y)
def r4(v):
    return [round(c, 4) for c in yup(v)]

curves, labels, prims = {}, {}, []
for n, o in objs.items():
    ev = o.evaluated_get(dg)
    mw = ev.matrix_world
    if o.type == "CURVE" and plain(n):
        lines = []
        for sp in o.data.splines:
            if sp.type == "BEZIER":
                bp = sp.bezier_points
                pts = []
                for i in range(len(bp) - 1):
                    seg = interpolate_bezier(bp[i].co, bp[i].handle_right, bp[i + 1].handle_left, bp[i + 1].co, 6)
                    pts.extend(seg if i == 0 else seg[1:])
                if sp.use_cyclic_u and len(bp) > 1:
                    pts.extend(interpolate_bezier(bp[-1].co, bp[-1].handle_right, bp[0].handle_left, bp[0].co, 6)[1:])
                pts = [mw @ p for p in pts]
            else:
                pts = [mw @ Vector(p.co[:3]) for p in sp.points]
            if len(pts) >= 2:
                lines.append([r4(p) for p in pts])
        if lines:
            curves[n] = {"name": display(n), "side": side_of(n), "r": round(o.data.bevel_depth * max(mw.to_scale()), 5),
                         "lines": lines, "parent": o.parent.name if o.parent else None, "colls": colls[n]}
    elif o.type == "MESH" and n.endswith(".j") and len(o.data.vertices) == 2:
        a, b = (mw @ v.co for v in o.data.vertices)
        lab = o.parent
        anchor = lab.evaluated_get(dg).matrix_world.translation if lab is not None else a
        tip = a if (a - anchor).length > (b - anchor).length else b
        labels[n[:-2]] = {"text": lab.data.body if lab is not None and lab.type == "FONT" else None,
                          "tip": r4(tip), "on": lab.parent.name if lab is not None and lab.parent else None,
                          "colls": colls[n]}
    elif o.type == "MESH" and plain(n) and len(o.data.vertices) > 8:
        bm = bmesh.new()
        bm.from_mesh(o.data)
        bmesh.ops.triangulate(bm, faces=bm.faces[:])
        bm.transform(mw)
        bm.normal_update()
        v = np.array([yup(x.co) for x in bm.verts], dtype=np.float32)
        nrm = np.array([yup(x.normal) for x in bm.verts], dtype=np.float32)
        idx = np.array([[x.index for x in f.verts] for f in bm.faces], dtype=np.uint32).reshape(-1)
        bm.free()
        if len(idx):
            prims.append((n, v, nrm, idx))

# ------------------------------------------------------------ GLB cru (float32)
bin_parts, views, accessors, meshes, nodes = [], [], [], [], []
offset = 0
def add_view(data, target):
    global offset
    b = data.tobytes()
    pad = (-len(b)) % 4
    bin_parts.append(b + b"\x00" * pad)
    views.append({"buffer": 0, "byteOffset": offset, "byteLength": len(b), "target": target})
    offset += len(b) + pad
    return len(views) - 1
for n, v, nrm, idx in prims:
    pa = add_view(v, 34962)
    accessors.append({"bufferView": pa, "componentType": 5126, "count": len(v), "type": "VEC3",
                      "min": v.min(0).tolist(), "max": v.max(0).tolist()})
    na_ = add_view(nrm, 34962)
    accessors.append({"bufferView": na_, "componentType": 5126, "count": len(nrm), "type": "VEC3"})
    ia = add_view(idx, 34963)
    accessors.append({"bufferView": ia, "componentType": 5125, "count": len(idx), "type": "SCALAR"})
    k = len(accessors)
    meshes.append({"name": display(n), "primitives": [{"attributes": {"POSITION": k - 3, "NORMAL": k - 2}, "indices": k - 1}]})
    nodes.append({"name": display(n), "mesh": len(meshes) - 1,
                  "extras": {"name": display(n), "layer": layer, "side": side_of(n), "zanatomy": n, "colls": colls[n]}})
gltf = {"asset": {"version": "2.0", "generator": "atlas: exportar.py (Z-Anatomy)"},
        "scene": 0, "scenes": [{"nodes": list(range(len(nodes)))}], "nodes": nodes, "meshes": meshes,
        "accessors": accessors, "bufferViews": views, "buffers": [{"byteLength": offset}]}
js = json.dumps(gltf, ensure_ascii=False).encode("utf8")
js += b" " * ((-len(js)) % 4)
binb = b"".join(bin_parts)
with open(f"{outdir}/{name}.glb", "wb") as f:
    f.write(struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(binb)))
    f.write(struct.pack("<II", len(js), 0x4E4F534A)); f.write(js)
    f.write(struct.pack("<II", len(binb), 0x004E4942)); f.write(binb)
json.dump(curves, open(f"{outdir}/{name}-curves.json", "w", encoding="utf8"), ensure_ascii=False)
json.dump(labels, open(f"{outdir}/{name}-labels.json", "w", encoding="utf8"), ensure_ascii=False)
print("OK", name, "malhas", len(prims), "curvas", len(curves), "rótulos", len(labels),
      "triângulos", sum(len(p[3]) // 3 for p in prims))
