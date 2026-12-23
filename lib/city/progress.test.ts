import assert from "node:assert/strict";
import { test } from "node:test";
import { cameraAt, progressAt } from "./progress.ts";

// Three stops, each 1700 tall in a 1000 window: pinned for 700, then 1000 of travel.
const at = (scroll: number) => progressAt([0, 1, 2].map((i) => [i * 1700 - scroll, i * 1700 + 700 - scroll] as const));

test("scroll maps to stops, never leaves the range and never goes backwards", () => {
  assert.equal(at(-100), 0);
  assert.equal(at(1700 + 350), 1);
  assert.equal(at(700 + 500), 0.5);
  assert.equal(at(9999), 2);
  let last = 0;
  for (let y = 0; y < 5000; y += 7) {
    const p = at(y);
    assert.ok(p >= last - 1e-9 && p - last < 0.02, `jump at ${y}`);
    last = p;
  }
});

test("the camera stands still while a card is pinned", () => {
  assert.equal(cameraAt(1), 1);
  assert.equal(cameraAt(1.2), 1);
  assert.equal(cameraAt(1.5), 1.5);
  assert.equal(cameraAt(1.8), 2);
});
