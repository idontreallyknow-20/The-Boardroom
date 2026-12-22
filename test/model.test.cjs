// Proves the model still returns what the original page returned.
// golden.json was captured from the first published version: the base case, 50 random input sets and 7 edge cases.
// Run: node test/model.test.cjs
const fs = require("fs"), path = require("path"), assert = require("assert");
const html = fs.readFileSync(process.argv[2] || path.join(__dirname, "../index.html"), "utf8");
const src = html.slice(html.indexOf("const BASE = "), html.indexOf("const BASE_R"));
const { BASE, KEYS, compute, fmt } = new Function(src + "; return { BASE, KEYS, compute, fmt };")();
const golden = JSON.parse(fs.readFileSync(path.join(__dirname, "golden.json"), "utf8"));
assert.deepStrictEqual(BASE, golden[0].in);
for (const g of golden) {
  const r = compute(g.in);
  for (const k in g.raw) assert.deepStrictEqual(typeof r[k] === "number" && !Number.isFinite(r[k]) ? String(r[k]) : r[k], g.raw[k], k + " for " + JSON.stringify(g.in));
  assert.strictEqual(fmt.arr(r.arr), g.shown.arr);
  assert.strictEqual(fmt.gm(r.gm), g.shown.gm);
  assert.strictEqual(fmt.be(r.be), g.shown.be);
  assert.strictEqual(fmt.pb(r.pb) + (isFinite(r.pb) ? "mo" : ""), g.shown.pb);
}
console.log(`${golden.length} input sets match, ${KEYS.length} inputs each`);
