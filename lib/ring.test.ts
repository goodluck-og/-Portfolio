import assert from "node:assert/strict";
import test from "node:test";
import { angleTo, frontIndex, ringRadius } from "./ring.ts";

test("frontIndex and angleTo agree in both directions and across full turns", () => {
  for (const angle of [-1000, -360, -10, 0, 10, 725]) {
    for (let i = 0; i < 7; i++) {
      const to = angleTo(i, angle, 7);
      assert.equal(frontIndex(to, 7), i);
      assert.ok(Math.abs(to - angle) <= 180.001, "takes the short way round");
    }
  }
});

test("ringRadius leaves room for every card", () => {
  assert.ok(Math.abs(ringRadius(4, 100, 0) - 50) < 1e-9);
});
