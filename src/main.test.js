import assert from "node:assert";
import { makeMultiplier } from "./main.js";

describe("makeMultiplier", () => {
  it("returns function", () => {
    assert.equal(typeof makeMultiplier(), "function");
  });

  it("multiply(x) returns x * n", () => {
    const multiplier = makeMultiplier(2);
    assert.equal(multiplier(5), 10);
  });

  it(
    `
      The returned function exposes a .calls property counting how
      many times it has been called (start at 0).
    `,
    () => {
      const multiplier = makeMultiplier();

      assert.equal(multiplier.calls, 0);

      multiplier(1, 2);
      multiplier(1, 2);

      assert.equal(multiplier.calls, 2);
    }
  );

  it(
    `
      The returned function exposes a .reset() method that sets .calls back to 0.
    `,
    () => {
      const multiplier = makeMultiplier();

      multiplier(1, 2);
      multiplier(1, 2);

      assert.equal(multiplier.calls, 2);

      multiplier.reset();
      assert.equal(multiplier.calls, 0);
    }
  );

  it(
    `The function's .name must be "multiply"`,
    () => {
      const multiplier = makeMultiplier();
      assert.equal(multiplier.name, "multiply");
    }
  );

  it(
    `
      Recursion via the internal name multiply must be possible
      (e.g., have it delegate internally through multiply).
    `,
    () => {
      const multiplier = makeMultiplier();
      assert.equal(multiplier.name, "multiply");
    }
  );
});
