import assert from "node:assert/strict";
import { test } from "node:test";
import { cost, currencies, describe, estimate, services } from "./estimate.ts";

const app = services.find((s) => s.id === "app")!;

test("each tier prices every unit at that tier's rate", () => {
  assert.equal(cost(app, 0), 0);
  assert.equal(cost(app, 8), 8 * 220);
  assert.equal(cost(app, 9), 9 * 340);
  assert.equal(cost(app, 50), 50 * 380);
});

test("each branding level costs its listed price", () => {
  const brand = services.find((s) => s.id === "brand")!;
  assert.deepEqual([0, 1, 2, 3].map((level) => cost(brand, level)), [0, 400, 1200, 2600]);
});

test("every service has a price up to its maximum", () => {
  for (const s of services) assert.ok(cost(s, s.max) > 0, s.id);
});

test("range is ten percent wide and follows the currency", () => {
  assert.deepEqual(estimate({ app: 5, landing: 1 }), { low: 2070, high: 2300 });
  assert.deepEqual(estimate({ landing: 1 }, 3.67), { low: 3964, high: 4404 });
  const omr = currencies.find((c) => c.code === "OMR")!;
  assert.deepEqual(estimate({ landing: 1 }, omr.rate), { low: 415, high: 461 });
  assert.deepEqual(estimate({}), { low: 0, high: 0 });
});

test("every choice starts at a quantity its service can price", () => {
  for (const s of services)
    for (const quantity of [s.start, ...(s.sizes ?? []).map((size) => size.quantity)])
      assert.ok(quantity <= s.max && cost(s, quantity) > 0, `${s.id} ${quantity}`);
  assert.equal(new Set(services.map((s) => s.id)).size, services.length);
});

test("quantities read naturally", () => {
  assert.equal(describe(app, 1), "1 screen");
  assert.equal(describe(app, 8), "8 screens");
  assert.equal(describe(services.find((s) => s.id === "brand")!, 2), "Medium business");
});
