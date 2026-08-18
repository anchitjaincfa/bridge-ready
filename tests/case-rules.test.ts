import { describe, expect, it } from "vitest";
import { chooseRoute, countByClass, syntheticBlockers } from "../lib/case-rules";
import { summarizeProvenance, syntheticFacts } from "../lib/prototype-data";
describe("synthetic case routing", () => {
  it("routes a structural example to documentation support", () => expect(chooseRoute(syntheticBlockers)).toBe("Documentation support route"));
  it("keeps blocker classes explicit", () => { expect(countByClass(syntheticBlockers, "movable")).toBe(2); expect(countByClass(syntheticBlockers, "structural")).toBe(1); });
});
describe("synthetic fact provenance", () => {
  it("keeps attested, verified, and computed facts distinct", () => expect(summarizeProvenance(syntheticFacts)).toEqual({ attested: 1, verified: 1, computed: 2 }));
});
