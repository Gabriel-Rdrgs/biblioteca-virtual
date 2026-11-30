/**
 * Auditoria dos nervos: confere o índice nervo ↔ músculo derivado das fichas.
 *
 *   npm run audit:nervos
 *
 * Lista os músculos com ficha cujo texto de inervação não casou com nenhum
 * nervo de src/lib/data/anatomia/nervos.json (falta um alias), os nervos que
 * não inervam músculo nenhum (alias errado ou nervo só sensitivo) e quantos
 * nervos já têm ficha clínica com fonte. Sai com erro se houver músculo sem
 * nervo — o mesmo que tests/nerves.test.ts exige.
 */
import { anatomyData, nerveIndex } from "@/lib/data/anatomia";
import { nerves } from "@/lib/data/anatomia/nervos";
import { hasClinicalCard, musclesOfNerve } from "@/lib/domain/nerves";

const name = new Map(anatomyData.structures.map((s) => [s.id, s.namePt]));
const withCard = anatomyData.structures.filter((s) => s.ficha).length;

console.log(`Músculos com ficha: ${withCard}`);
console.log(`Mapeados a algum nervo: ${nerveIndex.byMuscle.size}`);
console.log(
  `Nervos: ${nerves.length}, com ficha clínica: ${nerves.filter(hasClinicalCard).length}\n`,
);

if (nerveIndex.unmapped.length) {
  console.log("Músculos sem nervo reconhecido (acrescente um alias em nervos.json):");
  for (const id of nerveIndex.unmapped) {
    const s = anatomyData.structures.find((x) => x.id === id);
    console.log(`  - ${name.get(id) ?? id}: "${s?.ficha?.innervation ?? ""}"`);
  }
  console.log();
}

const idle = nerves.filter((n) => musclesOfNerve(nerveIndex, n.id).length === 0);
if (idle.length) {
  console.log("Nervos sem músculo no atlas:");
  for (const n of idle) console.log(`  - ${n.name} (${n.id})`);
  console.log();
}

console.log("Nervo → músculos:");
for (const n of nerves) {
  const list = musclesOfNerve(nerveIndex, n.id).map((id) => name.get(id) ?? id);
  console.log(`  ${n.name}: ${list.length} — ${list.join(", ")}`);
}

if (nerveIndex.unmapped.length) process.exit(1);
