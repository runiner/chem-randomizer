import assert from "node:assert/strict";
import test from "node:test";
import { sample } from "../site/sample.js";

test("both endpoints and the center have equal-width bins", () => {
  const draws = [0, 0.5, 0.999999];
  const values = sample(0, 1, () => draws.shift());
  assert.deepEqual(values, [
    { text: "-0.001", warning: true },
    { text: "0.000", warning: false },
    { text: "0.001", warning: false },
  ]);
});

test("zero distance preserves 14 and larger values are flagged", () => {
  assert.deepEqual(sample(14000, 0), Array(3).fill({ text: "14.000", warning: false }));
  assert.deepEqual(sample(14000, 1, () => 0.99)[0], { text: "14.001", warning: true });
});
