import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, demoResult } from "../src/core.ts";

test("strong/strong: equivalence at 25 mL, pH 7", () => {
  const r = analyze({ acid_volume_ml: 25, acid_molarity: 0.1, base_molarity: 0.1 });
  assert.equal(r.equivalence_ml, 25);
  assert.equal(r.equivalence_ph, 7);
  assert.match(r.suggested_indicator, /bromothymol/);
  assert.equal(r.curve[0].ph, 1);
});
test("weak acid demo: acetic acid, eq pH > 7, half-eq pH = pKa", () => {
  const r = demoResult();
  assert.equal(r.equivalence_ml, 25);
  assert.ok(r.equivalence_ph > 8.5 && r.equivalence_ph < 9, String(r.equivalence_ph));
  assert.ok(Math.abs((r.half_equivalence_ph as number) - 4.74) < 0.02);
  assert.match(r.suggested_indicator, /phenolphthalein/);
  assert.match(r.assumptions, /approximations/);
});
test("curve is monotonic and ends basic", () => {
  const r = demoResult();
  for (let i = 1; i < r.curve.length; i++)
    assert.ok(r.curve[i].ph >= r.curve[i - 1].ph, `step ${i}`);
  assert.ok(r.curve[r.curve.length - 1].ph > 12);
});
test("invalid inputs throw", () => {
  assert.throws(() => analyze({ acid_volume_ml: 0, acid_molarity: 0.1, base_molarity: 0.1 }));
  assert.throws(() => analyze({ acid_volume_ml: 25, acid_molarity: 0.1, base_molarity: 0.1, ka: 2 }));
});
