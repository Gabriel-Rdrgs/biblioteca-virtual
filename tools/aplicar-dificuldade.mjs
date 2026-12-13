#!/usr/bin/env node
/**
 * Aplica os níveis de dificuldade (1 a 5) de docs/dificuldade/classificacao.csv
 * às questões do banco (src/lib/data/questions/*.ts) e às estações da prova
 * prática (src/lib/data/pratica/mac1.json).
 *
 * Por que um codemod e não edição à mão: são centenas de questões, e a regra
 * é que nada além da linha `difficulty` mude. O script só troca a linha
 * `difficulty:` do objeto da questão ou, se ela não existir, acrescenta uma
 * logo depois da linha `id:`. (O JSON usa um espaço por nível; o TS, dois.) Também reescreve as divisórias antigas
 * "// --- dificuldade N" (que falavam da escala 1 a 3) para não mentirem.
 *
 * Uso:
 *   npm run dificuldade:aplicar            aplica o CSV
 *   npm run dificuldade:aplicar -- --dry   mostra o que mudaria, sem gravar
 *   npm run dificuldade:aplicar -- --check confere o `git diff -U0` das
 *                                          pastas de dados: só pode haver
 *                                          linhas de difficulty ou comentário
 *
 * A soma e o nível do CSV são conferidos contra a rubrica (faixas iguais às
 * de src/lib/domain/difficulty.ts, levelFromRubricSum).
 */
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = new URL("..", import.meta.url).pathname;
const CSV = join(ROOT, "docs/dificuldade/classificacao.csv");
const QUESTIONS_DIR = join(ROOT, "src/lib/data/questions");
const PRATICA_JSON = join(ROOT, "src/lib/data/pratica/mac1.json");
const DATA_PATHS = ["src/lib/data/questions", "src/lib/data/pratica"];

const args = new Set(process.argv.slice(2));

if (args.has("--check")) {
  process.exit(checkDiff() ? 0 : 1);
}

// ------------------------------------------------------------------ CSV

/** CSV simples com aspas duplas (a nota curta pode ter vírgula). */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted) {
      if (ch === '"' && text[i + 1] === '"') {
        field += '"';
        i++;
      } else if (ch === '"') quoted = false;
      else field += ch;
    } else if (ch === '"') quoted = true;
    else if (ch === ",") {
      row.push(field);
      field = "";
    } else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(field);
      field = "";
      if (row.some((f) => f !== "")) rows.push(row);
      row = [];
    } else field += ch;
  }
  row.push(field);
  if (row.some((f) => f !== "")) rows.push(row);
  return rows;
}

function levelFromRubricSum(sum) {
  if (sum <= 1) return 1;
  if (sum <= 3) return 2;
  if (sum <= 5) return 3;
  if (sum <= 7) return 4;
  return 5;
}

function readClassification() {
  const [header, ...rows] = parseCsv(readFileSync(CSV, "utf8"));
  const expected = "id,area,eixo,tipo,A,B,C,D,E,soma,nivel,nota";
  if (header.join(",") !== expected) {
    throw new Error(`Cabeçalho do CSV inesperado.\nEsperado: ${expected}\nVeio:     ${header}`);
  }
  const levels = new Map();
  const errors = [];
  for (const r of rows) {
    const [id, , , , ...rest] = r;
    const scores = rest.slice(0, 5).map(Number);
    const soma = Number(rest[5]);
    const nivel = Number(rest[6]);
    if (levels.has(id)) errors.push(`${id}: repetido no CSV`);
    if (scores.some((s) => ![0, 1, 2].includes(s))) errors.push(`${id}: nota fora de 0-2`);
    const sum = scores.reduce((a, b) => a + b, 0);
    if (sum !== soma) errors.push(`${id}: soma ${soma} ≠ ${sum}`);
    if (levelFromRubricSum(sum) !== nivel)
      errors.push(`${id}: nível ${nivel} ≠ faixa da soma ${sum}`);
    levels.set(id, nivel);
  }
  if (errors.length) throw new Error(`CSV inválido:\n  ${errors.join("\n  ")}`);
  return levels;
}

// ------------------------------------------------------------------ edição

const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Acha a linha do id e os limites do objeto que a contém (pela indentação:
 * a chave de abertura e a de fechamento ficam dois espaços para fora).
 */
function locate(lines, idLine, indent, step) {
  const outer = indent.slice(0, -step);
  let start = idLine;
  while (start >= 0 && !(lines[start].startsWith(outer + "{") && !lines[start].startsWith(indent)))
    start--;
  let end = idLine;
  while (
    end < lines.length &&
    !(lines[end].startsWith(outer + "}") && !lines[end].startsWith(indent))
  )
    end++;
  if (start < 0 || end >= lines.length) return null;
  return { start, end };
}

function applyTo(file, levels, json) {
  const text = readFileSync(file, "utf8");
  const lines = text.split("\n");
  const applied = [];
  const idRe = json ? /^(\s*)"id": "([^"]+)",\s*$/ : /^(\s*)id: "([^"]+)",\s*$/;
  for (let i = 0; i < lines.length; i++) {
    const m = idRe.exec(lines[i]);
    if (!m || !levels.has(m[2])) continue;
    const [, indent, id] = m;
    const level = levels.get(id);
    const box = locate(lines, i, indent, json ? 1 : 2);
    if (!box) throw new Error(`${id}: não achei os limites do objeto em ${file}`);
    const own = (re) =>
      lines.findIndex(
        (l, k) =>
          k > box.start && k < box.end && l.startsWith(indent) && re.test(l.slice(indent.length)),
      );
    // Confere que é uma questão (ou estação), não um eixo ou figura com o mesmo id.
    const marker = json ? /^"questions": / : /^stem:/;
    if (own(marker) < 0) throw new Error(`${id}: o objeto em ${file} não parece uma questão`);
    const line = json ? `${indent}"difficulty": ${level},` : `${indent}difficulty: ${level},`;
    const at = own(json ? /^"difficulty": / : /^difficulty: /);
    if (at >= 0) {
      if (lines[at] !== line) lines[at] = line;
    } else {
      lines.splice(i + 1, 0, line);
      box.end++;
    }
    applied.push(id);
  }
  if (!json && applied.length) {
    // As divisórias da escala antiga passam a dizer o que são.
    for (let i = 0; i < lines.length; i++) {
      lines[i] = lines[i].replace(
        /^(\s*)\/\/ (-+ )?dificuldade ([123])\s*$/,
        "$1// $2bloco $3 da escala antiga de dificuldade (1 a 3)",
      );
    }
  }
  const out = lines.join("\n");
  return { changed: out !== text, out, applied };
}

// ------------------------------------------------------------------ conferência

/** Uma linha mudada só pode ser `difficulty` ou comentário. */
function checkDiff() {
  const diff = execFileSync("git", ["diff", "-U0", "--", ...DATA_PATHS], {
    cwd: ROOT,
    encoding: "utf8",
  });
  const bad = [];
  let file = "";
  for (const l of diff.split("\n")) {
    if (l.startsWith("+++ ") || l.startsWith("--- ")) {
      if (l.startsWith("+++ ")) file = l.slice(6);
      continue;
    }
    if (!/^[+-]/.test(l)) continue;
    const body = l.slice(1).trim();
    const ok =
      /^"?difficulty"?: [1-5],$/.test(body) ||
      body.startsWith("//") ||
      body.startsWith("*") ||
      body.startsWith("/**");
    if (!ok) bad.push(`${file}: ${l.slice(0, 120)}`);
  }
  if (bad.length) {
    console.error(`Linhas fora da regra (${bad.length}):\n  ${bad.join("\n  ")}`);
    return false;
  }
  console.log("git diff -U0 ok: só linhas de difficulty ou comentário.");
  return true;
}

// ------------------------------------------------------------------ main

const levels = readClassification();
const files = readdirSync(QUESTIONS_DIR)
  .filter((f) => f.endsWith(".ts"))
  .map((f) => ({ path: join(QUESTIONS_DIR, f), json: false }));
files.push({ path: PRATICA_JSON, json: true });

const seen = new Map();
for (const { path, json } of files) {
  const r = applyTo(path, levels, json);
  for (const id of r.applied) {
    if (seen.has(id)) throw new Error(`${id}: aparece em ${seen.get(id)} e em ${path}`);
    seen.set(id, path);
  }
  if (r.changed) {
    console.log(
      `${args.has("--dry") ? "mudaria" : "gravado"}: ${path.slice(ROOT.length)} (${r.applied.length})`,
    );
    if (!args.has("--dry")) writeFileSync(path, r.out);
  }
}
const missing = [...levels.keys()].filter((id) => !seen.has(id));
if (missing.length) {
  console.error(`Ids do CSV não achados nos dados: ${missing.join(", ")}`);
  process.exit(1);
}
console.log(`${seen.size} registros com nível aplicado.`);
