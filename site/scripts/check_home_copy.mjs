// Runs the home page's data layers as the browser does and stops the build on a copy error,
// or on a number in details.js that is not in that finding's own data.
//
//   node scripts/check_home_copy.mjs   (run by `npm run home:data`)
import fs from "node:fs";
import vm from "node:vm";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const HOME = path.join(SITE, "public/home");

const ctx = { window: {} };
ctx.window.window = ctx.window;
vm.createContext(ctx);
for (const f of ["findings.js", "copy.js", "ne.js", "evidence.js", "details.js"]) {
  vm.runInContext(fs.readFileSync(path.join(HOME, f), "utf8"), ctx, { filename: f });
}
const { JW, JW_COPY_ERRORS } = ctx.window;
if (JW_COPY_ERRORS && JW_COPY_ERRORS.length) {
  throw new Error(`home copy layer reports errors:\n${JW_COPY_ERRORS.join("\n")}`);
}

// Every number in details.js must already be in that finding's own data, in either language.
const ascii = (s) => s.replace(/[०-९]/g, (c) => "०१२३४५६७८९".indexOf(c));
const nums = (o) => (ascii(typeof o === "string" ? o : JSON.stringify(o, (k, v) => (k === "href" ? undefined : v))).match(/\d[\d,.]*\d|\d/g) || []).map((n) => n.replace(/,/g, ""));
const b = JW.funnel.board, newDecided = b.disposed - b.disposed_carried;
const extra = { backlog: [b.disposed, b.total_complaints, b.carried_in, b.registered_new, b.disposed_carried, newDecided, b.registered_new - newDecided].map(String) };
for (const f of JW.findings) {
  const { details, ...own } = f, ok = new Set([...nums(own), ...(extra[f.key] || [])]);
  const bad = nums(details).filter((n) => !ok.has(n));
  if (bad.length) throw new Error(`details.js ${f.key}: not in the finding's data: ${bad.join(", ")}`);
}

// A recommendation's figures match in both languages, and come from the finding it names (or it names its source).
for (const r of JSON.parse(fs.readFileSync(path.join(SITE, "src/data/recommendations.json"), "utf8")).flatMap((g) => g.items)) {
  for (const x of [r.title, r.body, r.why, ...(r.points || [])].filter(Boolean)) {
    if (nums(x.en).sort().join() !== nums(x.ne).sort().join()) throw new Error(`recommendations.json ${r.key}: figures differ between languages: ${x.en}`);
  }
  const f = r.gap && JW.findings.find((x) => x.key === r.gap);
  if (r.gap && !f) throw new Error(`recommendations.json ${r.key}: no finding "${r.gap}"`);
  const figs = nums([r.title.en, r.body?.en, r.why?.en, ...(r.points || []).map((p) => p.en)].filter(Boolean).join(" "));
  const ok = new Set(f ? nums(f) : []), bad = r.source ? [] : figs.filter((n) => !ok.has(n));
  if (bad.length) throw new Error(`recommendations.json ${r.key}: not in the finding's data: ${bad.join(", ")}`);
}

// The no-JavaScript copy in index.html is written by hand: it must carry each finding's headline and evidence sentence.
// Compare what a reader sees: no comments, no tags, character references decoded.
// ponytail: only these named references; an unknown one fails the build, it never passes wrongly.
const NAMED = { quot: '"', apos: "'", lt: "<", gt: ">", amp: "&", nbsp: "\u00a0", ldquo: "“", rdquo: "”", lsquo: "‘", rsquo: "’", ndash: "–", mdash: "—" };
const visible = (h) => h.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, "")
  .replace(/&(?:#x([0-9a-f]+)|#(\d+)|(\w+));/gi, (m, x, d, n) => (x || d ? String.fromCodePoint(x ? parseInt(x, 16) : Number(d)) : NAMED[n] ?? m));
const nojs = visible(fs.readFileSync(path.join(SITE, "index.html"), "utf8").match(/<!--noscript-->[\s\S]*<!--\/noscript-->/)[0]);
const stale = JW.findings.flatMap((f) => [f.headline, f.ev].flatMap((x) => [x.en, x.ne]).filter((s) => !nojs.includes(s)).map((s) => `${f.key}: ${s}`));
if (stale.length) throw new Error(`index.html <noscript> is out of date. Missing:\n${stale.join("\n")}`);

for (const f of JW.findings) if (!f.explain_ne) throw new Error(`${f.key}: no Nepali explanation`);
console.log(`check_home_copy: ${JW.findings.length} findings ok`);
