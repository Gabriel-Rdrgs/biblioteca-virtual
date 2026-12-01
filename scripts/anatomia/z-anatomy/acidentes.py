"""Leva os acidentes ósseos do modelo antigo (écorché) para os ossos do Z-Anatomy.

    python scripts/anatomia/z-anatomy/acidentes.py ECORCHE.glb SAIDA_DO_EXPORTAR

Os dois modelos vêm da BodyParts3D: o osso tem a mesma forma, com posição e
escala um pouco diferentes. Para cada osso, alinha o do écorché ao do
Z-Anatomy (ICP com escala: Umeyama nos pares mais próximos), leva o ponto
(e a linha, nas cristas) e encaixa na superfície nova; a normal vem da malha
nova. Grava src/lib/data/anatomia/z-anatomy/acidentes.json (mesma forma do
acidentes.json, com `part` no nome do Z-Anatomy) e um relatório do quanto
cada ponto andou.
"""
import json, pickle, re, struct, sys, tempfile
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from glbgeom import load  # noqa: E402

ROOT = Path(__file__).resolve().parents[3]
ECORCHE, ZOUT = Path(sys.argv[1]), Path(sys.argv[2])
PECAS = json.loads((ROOT / "src/lib/data/anatomia/z-anatomy/pecas.json").read_text(encoding="utf8"))
OLD = json.loads((ROOT / "src/lib/data/anatomia/acidentes.json").read_text(encoding="utf8"))
OUT = ROOT / "src/lib/data/anatomia/z-anatomy/acidentes.json"


def ecorche_meshes():
    cache = Path(tempfile.gettempdir()) / f"atlas-glb-{ECORCHE.stat().st_mtime_ns}.pkl"
    if cache.exists():
        return pickle.loads(cache.read_bytes())
    data = load(str(ECORCHE))
    cache.write_bytes(pickle.dumps(data))
    return data


def z_meshes():
    b = (ZOUT / "esqueleto.glb").read_bytes()
    n = struct.unpack("<I", b[12:16])[0]
    g = json.loads(b[20:20 + n])
    binb = b[20 + n + 8:]
    def arr(i, comps, dtype):
        a = g["accessors"][i]
        bv = g["bufferViews"][a["bufferView"]]
        return np.frombuffer(binb, dtype=dtype, count=a["count"] * comps, offset=bv["byteOffset"]).reshape(-1, comps)
    out = []
    for nd in g["nodes"]:
        prim = g["meshes"][nd["mesh"]]["primitives"][0]
        key = re.sub(r"\s+", " ", re.sub(r"\b(left|right)\b", " ", nd["extras"]["name"], flags=re.I)).strip().lower()
        out.append({"key": key, "side": nd["extras"]["side"],
                    "pos": arr(prim["attributes"]["POSITION"], 3, np.float32).astype(float),
                    "nrm": arr(prim["attributes"]["NORMAL"], 3, np.float32).astype(float)})
    return out


def nearest(a, b):
    """Índice do ponto de b mais perto de cada ponto de a (força bruta em blocos)."""
    idx = np.empty(len(a), dtype=int)
    for s in range(0, len(a), 512):
        d = ((a[s:s + 512, None, :] - b[None, :, :]) ** 2).sum(-1)
        idx[s:s + 512] = d.argmin(1)
    return idx


def umeyama(src, dst):
    mu_s, mu_d = src.mean(0), dst.mean(0)
    xs, xd = src - mu_s, dst - mu_d
    cov = xd.T @ xs / len(src)
    U, S, Vt = np.linalg.svd(cov)
    D = np.eye(3)
    if np.linalg.det(U) * np.linalg.det(Vt) < 0:
        D[2, 2] = -1
    R = U @ D @ Vt
    scale = np.trace(np.diag(S) @ D) / xs.var(0).sum()
    t = mu_d - scale * R @ mu_s
    return scale, R, t


def align(src, dst, iters=25):
    rng = np.random.default_rng(0)
    s_pts = src[rng.choice(len(src), min(1500, len(src)), replace=False)]
    d_pts = dst[rng.choice(len(dst), min(6000, len(dst)), replace=False)]
    # Começo: centros juntos, escala pelo raio médio.
    scale = np.sqrt(((dst - dst.mean(0)) ** 2).sum(1).mean() / ((src - src.mean(0)) ** 2).sum(1).mean())
    R, t = np.eye(3), dst.mean(0) - scale * src.mean(0)
    for _ in range(iters):
        moved = (scale * (R @ s_pts.T)).T + t
        pairs = d_pts[nearest(moved, d_pts)]
        scale, R, t = umeyama(s_pts, pairs)
    moved = (scale * (R @ s_pts.T)).T + t
    rms = float(np.sqrt(((moved - d_pts[nearest(moved, d_pts)]) ** 2).sum(1).mean()))
    return (lambda p: scale * R @ np.asarray(p) + t), rms


def main():
    eco = ecorche_meshes()
    zm = z_meshes()
    out, report = {}, []
    for bone, items in OLD.items():
        out[bone] = []
        for it in items:
            part = it["part"].lower()
            zparts = PECAS.get(part)
            if not zparts:
                print("sem par para", bone, it["id"], part)
                sys.exit(1)
            side_e = "left" if it["mirror"] else None
            e = np.vstack([m["pos"] for m in eco if m["key"] == part and (side_e is None or m["side"] == side_e)])
            if not it["mirror"]:
                e = e  # peça da linha média: o osso inteiro
            zsel = [m for m in zm if m["key"] in zparts and (m["side"] == "left" if it["mirror"] else True)]
            zp = np.vstack([m["pos"] for m in zsel])
            zn = np.vstack([m["nrm"] for m in zsel])
            f, rms = align(e, zp)
            def snap(p):
                q = f(p)
                i = nearest(q[None, :], zp)[0]
                return zp[i], zn[i], float(np.linalg.norm(zp[i] - q))
            pos, nrm, gap = snap(it["pos"])
            n = nrm / (np.linalg.norm(nrm) or 1)
            moved = float(np.linalg.norm(pos - np.asarray(it["pos"])))
            new = {**it, "part": zparts[0], "pos": [round(float(v), 4) for v in pos],
                   "normal": [round(float(v), 3) for v in n]}
            if "path" in it:
                new["path"] = [[round(float(v), 4) for v in snap(p)[0]] for p in it["path"]]
            out[bone].append(new)
            report.append((bone, it["id"], round(rms * 1000, 1), round(gap * 1000, 1), round(moved * 1000, 1)))
    OUT.write_text(json.dumps(out, ensure_ascii=False, indent=1) + "\n", encoding="utf8", newline="\n")
    print("osso / acidente / erro do alinhamento (mm) / encaixe (mm) / deslocamento (mm)")
    for r in report:
        print(*r)
    print(f"-> {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
