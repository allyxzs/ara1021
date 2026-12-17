
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { guide, category, graficoSVG, DEMO } from "../src/core.ts";
import { PAGINA } from "../src/pagina.ts";

test("demo trail has 4 decisions", () => {
  const g = guide(DEMO);
  assert.equal(g.decisions.length, 4);
  assert.equal(g.category, "Unhealthy for sensitive groups");
  assert.deepEqual(g.decisions.map((d) => d.id), ["ventilate", "filter", "exercise", "mask"]);
});
test("clean air says go", () => {
  const g = guide({ aqi: 30 });
  assert.equal(g.decisions[0].level, "go");
  assert.equal(category(30), "Good");
});
test("bad air avoids exercise, sensitive shifts earlier", () => {
  assert.equal(guide({ aqi: 220 }).decisions[2].level, "avoid");
  assert.notEqual(guide({ aqi: 90, sensitive: true }).decisions[2].level, guide({ aqi: 90 }).decisions[2].level);
});
test("invalid aqi throws", () => { assert.throws(() => guide({ aqi: 999 })); assert.throws(() => guide({ aqi: -1 })); });
test("grafico deterministic", () => { assert.equal(graficoSVG(), graficoSVG()); assert.match(graficoSVG(), /ARA 1021/); });
test("trilingual page and readmes", () => {
  for (const s of ["localStorage", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"']) assert.ok(PAGINA.includes(s), s);
  const start = PAGINA.indexOf("const I18N=") + "const I18N=".length;
  const dict = JSON.parse(PAGINA.slice(start, PAGINA.indexOf(";\n", start)));
  assert.deepEqual(Object.keys(dict.pt).sort(), Object.keys(dict.en).sort());
  assert.deepEqual(Object.keys(dict.es).sort(), Object.keys(dict.en).sort());
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) {
    const b = readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.ok(b.includes("README.pt-BR.md") && b.includes("README.es.md"), f);
  }
});
