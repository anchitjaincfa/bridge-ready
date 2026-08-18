import { describe, expect, it } from "vitest";
import { chooseRoute, countByClass, syntheticBlockers } from "../lib/case-rules";

describe("synthetic case routing", () => {
  it("routes a structural example to documentation support", () => {
    expect(chooseRoute(syntheticBlockers)).toBe("Documentation support route");
  });

  it("keeps movable and structural blockers explicit", () => {
    expect(countByClass(syntheticBlockers, "movable")).toBe(2);
    expect(countByClass(syntheticBlockers, "structural")).toBe(1);
  });
});
