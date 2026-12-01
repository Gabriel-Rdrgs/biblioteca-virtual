/**
 * Junta os GLBs crus exportados do Z-Anatomy (exportar.py) num só modelo
 * para a web: simplifica cada malha, quantiza (KHR_mesh_quantization) e
 * comprime (EXT_meshopt_compression) — o mesmo formato que o visualizador
 * já lê (GLTFLoader + MeshoptDecoder).
 *
 *   node scripts/anatomia/z-anatomy/empacotar.mjs SAIDA.glb [--plano plano.json] esqueleto.glb:0.5 musculos.glb:0.25 ...
 *
 * Com --plano (de montar.py), só entram as malhas do plano, na camada que ele diz.
 * O número depois de ":" é a fração de triângulos que fica (1 = todos).
 * Usa o meshoptimizer que já está em node_modules.
 */
import { readFileSync, writeFileSync } from "node:fs";
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";

await MeshoptEncoder.ready;
await MeshoptSimplifier.ready;

const argv = process.argv.slice(2);
const planAt = argv.indexOf("--plano");
const plan = planAt >= 0 ? JSON.parse(readFileSync(argv[planAt + 1], "utf8")) : null;
if (planAt >= 0) argv.splice(planAt, 2);
const [out, ...inputs] = argv;
if (!out || !inputs.length) {
  console.error("uso: empacotar.mjs SAIDA.glb entrada.glb:fração ...");
  process.exit(1);
}

function readGlb(path) {
  const buf = readFileSync(path);
  const jsonLen = buf.readUInt32LE(12);
  const json = JSON.parse(buf.subarray(20, 20 + jsonLen).toString("utf8"));
  const binStart = 20 + jsonLen + 8;
  const bin = buf.subarray(binStart);
  const view = (accIndex) => {
    const acc = json.accessors[accIndex];
    const bv = json.bufferViews[acc.bufferView];
    const start = bin.byteOffset + (bv.byteOffset ?? 0);
    const comps = acc.type === "VEC3" ? 3 : 1;
    if (acc.componentType === 5126) return new Float32Array(bin.buffer.slice(start, start + acc.count * comps * 4));
    if (acc.componentType === 5125) return new Uint32Array(bin.buffer.slice(start, start + acc.count * 4));
    throw new Error(`tipo ${acc.componentType}`);
  };
  return json.nodes.map((node) => {
    const prim = json.meshes[node.mesh].primitives[0];
    return {
      name: node.name,
      extras: node.extras,
      pos: view(prim.attributes.POSITION),
      nrm: view(prim.attributes.NORMAL),
      idx: view(prim.indices),
    };
  });
}

/** Fica só com os vértices usados, na ordem em que aparecem. */
function compact(idx, pos, nrm) {
  const remap = new Int32Array(pos.length / 3).fill(-1);
  let n = 0;
  const out = new Uint32Array(idx.length);
  for (let i = 0; i < idx.length; i++) {
    const v = idx[i];
    if (remap[v] < 0) remap[v] = n++;
    out[i] = remap[v];
  }
  const p = new Float32Array(n * 3);
  const q = new Float32Array(n * 3);
  for (let v = 0; v < remap.length; v++) {
    const r = remap[v];
    if (r < 0) continue;
    p.set(pos.subarray(v * 3, v * 3 + 3), r * 3);
    q.set(nrm.subarray(v * 3, v * 3 + 3), r * 3);
  }
  return { idx: out, pos: p, nrm: q };
}

/**
 * A cor de cada vértice (o visualizador usa vertexColors), em espaço linear,
 * como no modelo antigo: osso marfim, músculo vermelho, com um tom levemente
 * diferente por peça (vizinhos se distinguem) e sombra nas reentrâncias —
 * a concavidade de cada vértice em relação aos vizinhos de aresta.
 */
function vertexColors(layer, name, idx, pos, nrm, count) {
  const base = layer === "skeleton" ? [0.56, 0.51, 0.41] : [0.125, 0.014, 0.009];
  let h = 0;
  for (const c of name.replace(/^(Left|Right) /, "")) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const tone = 0.86 + ((h % 1000) / 1000) * 0.28;
  const sum = new Float32Array(count);
  const deg = new Uint16Array(count);
  const edge = (a, b) => {
    const dx = pos[b * 3] - pos[a * 3];
    const dy = pos[b * 3 + 1] - pos[a * 3 + 1];
    const dz = pos[b * 3 + 2] - pos[a * 3 + 2];
    const len = Math.hypot(dx, dy, dz) || 1;
    sum[a] += (nrm[a * 3] * dx + nrm[a * 3 + 1] * dy + nrm[a * 3 + 2] * dz) / len;
    deg[a]++;
  };
  for (let t = 0; t < idx.length; t += 3) {
    const [a, b, c] = [idx[t], idx[t + 1], idx[t + 2]];
    edge(a, b); edge(a, c); edge(b, a); edge(b, c); edge(c, a); edge(c, b);
  }
  const out = new Uint8Array(count * 4);
  for (let i = 0; i < count; i++) {
    const concave = deg[i] ? sum[i] / deg[i] : 0;
    const shade = Math.max(0.5, Math.min(1.08, 1 - concave * 1.6));
    for (let k = 0; k < 3; k++) out[i * 4 + k] = Math.round(Math.min(1, base[k] * tone * shade) * 255);
    out[i * 4 + 3] = 255;
  }
  return out;
}

const chunks = [];
let binLength = 0;
let fallbackLength = 0;
const views = [];
const accessors = [];
const meshes = [];
const nodes = [];

function pushCompressed(raw, count, stride, mode, target) {
  const encoded =
    mode === "TRIANGLES"
      ? MeshoptEncoder.encodeIndexBuffer(raw, count, stride)
      : MeshoptEncoder.encodeVertexBuffer(raw, count, stride);
  const pad = (4 - (encoded.length % 4)) % 4;
  chunks.push(Buffer.from(encoded), Buffer.alloc(pad));
  const byteOffset = binLength;
  binLength += encoded.length + pad;
  views.push({
    buffer: 1,
    byteOffset: fallbackLength,
    byteLength: count * stride,
    ...(mode === "ATTRIBUTES" ? { byteStride: stride } : {}),
    target,
    extensions: {
      EXT_meshopt_compression: { buffer: 0, byteOffset, byteLength: encoded.length, byteStride: stride, count, mode },
    },
  });
  fallbackLength += count * stride + ((4 - ((count * stride) % 4)) % 4);
  return views.length - 1;
}

let tris = 0;
for (const input of inputs) {
  // A fração vem depois do último ":" (o caminho do Windows já tem um, em "C:").
  const cut = input.lastIndexOf(":");
  const hasFraction = cut > 1 && /^[\d.]+$/.test(input.slice(cut + 1));
  const path = hasFraction ? input.slice(0, cut) : input;
  const fraction = hasFraction ? input.slice(cut + 1) : "1";
  const keep = Number(fraction);
  for (const m of readGlb(path)) {
    if (plan && !(m.name in plan)) continue;
    let { idx, pos, nrm } = m;
    if (keep < 1 && idx.length > 600) {
      const target = Math.max(180, Math.floor((idx.length * keep) / 3) * 3);
      // Erro relativo de até 1,5% do tamanho da peça; trava a borda aberta (tendões, fáscias).
      const [simple] = MeshoptSimplifier.simplify(idx, pos, 3, target, 0.015, ["LockBorder"]);
      if (simple.length >= 36) idx = simple;
    }
    ({ idx, pos, nrm } = compact(idx, pos, nrm));
    const count = pos.length / 3;
    tris += idx.length / 3;

    // Quantização: posição em int16 normalizado, centro e escala no nó (escala uniforme).
    let min = [Infinity, Infinity, Infinity];
    let max = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < count; i++)
      for (let k = 0; k < 3; k++) {
        min[k] = Math.min(min[k], pos[i * 3 + k]);
        max[k] = Math.max(max[k], pos[i * 3 + k]);
      }
    const center = min.map((v, k) => (v + max[k]) / 2);
    const half = Math.max(...max.map((v, k) => (v - min[k]) / 2), 1e-6);
    const qpos = new Int16Array(count * 4);
    const qnrm = new Int8Array(count * 4);
    const qmin = [32767, 32767, 32767];
    const qmax = [-32767, -32767, -32767];
    for (let i = 0; i < count; i++) {
      for (let k = 0; k < 3; k++) {
        const q = Math.round(((pos[i * 3 + k] - center[k]) / half) * 32767);
        qpos[i * 4 + k] = q;
        qmin[k] = Math.min(qmin[k], q);
        qmax[k] = Math.max(qmax[k], q);
        qnrm[i * 4 + k] = Math.round(Math.max(-1, Math.min(1, nrm[i * 3 + k])) * 127);
      }
    }
    const pv = pushCompressed(new Uint8Array(qpos.buffer), count, 8, "ATTRIBUTES", 34962);
    accessors.push({ bufferView: pv, componentType: 5122, normalized: true, count, type: "VEC3", min: qmin, max: qmax });
    const pa = accessors.length - 1;
    const nv = pushCompressed(new Uint8Array(qnrm.buffer), count, 4, "ATTRIBUTES", 34962);
    accessors.push({ bufferView: nv, componentType: 5120, normalized: true, count, type: "VEC3" });
    const na = accessors.length - 1;
    const layer = plan ? plan[m.name] : m.extras.layer;
    const qcol = vertexColors(layer, m.name, idx, pos, nrm, count);
    const cv = pushCompressed(qcol, count, 4, "ATTRIBUTES", 34962);
    accessors.push({ bufferView: cv, componentType: 5121, normalized: true, count, type: "VEC4" });
    const ca = accessors.length - 1;
    const wide = count > 65535;
    const indexData = wide ? new Uint32Array(idx) : new Uint16Array(idx);
    const iv = pushCompressed(new Uint8Array(indexData.buffer), idx.length, wide ? 4 : 2, "TRIANGLES", 34963);
    accessors.push({ bufferView: iv, componentType: wide ? 5125 : 5123, count: idx.length, type: "SCALAR" });
    const ia = accessors.length - 1;
    meshes.push({ name: m.name, primitives: [{ attributes: { POSITION: pa, NORMAL: na, COLOR_0: ca }, indices: ia }] });
    nodes.push({
      name: m.name,
      mesh: meshes.length - 1,
      translation: center,
      scale: [half, half, half],
      extras: {
        name: m.extras.name,
        layer: plan ? plan[m.name] : m.extras.layer,
        side: m.extras.side,
        ...(m.extras.zanatomy ? { zanatomy: m.extras.zanatomy } : {}),
      },
    });
  }
}

const gltf = {
  asset: { version: "2.0", generator: "atlas: Z-Anatomy (CC BY-SA 4.0) empacotado" },
  extensionsUsed: ["KHR_mesh_quantization", "EXT_meshopt_compression"],
  extensionsRequired: ["KHR_mesh_quantization", "EXT_meshopt_compression"],
  scene: 0,
  scenes: [{ nodes: nodes.map((_, i) => i) }],
  nodes,
  meshes,
  accessors,
  bufferViews: views,
  buffers: [{ byteLength: binLength }, { byteLength: fallbackLength, extensions: { EXT_meshopt_compression: { fallback: true } } }],
};
let json = Buffer.from(JSON.stringify(gltf), "utf8");
json = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 0x20)]);
const bin = Buffer.concat(chunks);
const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0);
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + json.length + 8 + bin.length, 8);
const jh = Buffer.alloc(8);
jh.writeUInt32LE(json.length, 0);
jh.writeUInt32LE(0x4e4f534a, 4);
const bh = Buffer.alloc(8);
bh.writeUInt32LE(bin.length, 0);
bh.writeUInt32LE(0x004e4942, 4);
writeFileSync(out, Buffer.concat([header, jh, json, bh, bin]));
console.log(`${out}: ${nodes.length} malhas, ${tris} triângulos, ${(bin.length / 1e6).toFixed(1)} MB comprimido`);
