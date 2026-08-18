export type FactOrigin = "Borrower attested" | "Computed from synthetic activity" | "Verified synthetic reference";
export type FactTone = "attested" | "computed" | "verified";
export type PrototypeFact = { label: string; value: string; origin: FactOrigin; tone: FactTone };
export const syntheticFacts: readonly PrototypeFact[] = [
  { label: "Operating start", value: "April 2025", origin: "Borrower attested", tone: "attested" },
  { label: "Business cadence", value: "Monthly deposits vary", origin: "Computed from synthetic activity", tone: "computed" },
  { label: "Support record", value: "Specialist note attached", origin: "Verified synthetic reference", tone: "verified" },
  { label: "Case timeline", value: "April 2025 → current", origin: "Computed from synthetic activity", tone: "computed" },
];
export type ProvenanceCounts = { attested: number; computed: number; verified: number };
export function summarizeProvenance(facts: readonly PrototypeFact[]): ProvenanceCounts {
  return facts.reduce<ProvenanceCounts>((counts, fact) => ({ ...counts, [fact.tone]: counts[fact.tone] + 1 }), { attested: 0, computed: 0, verified: 0 });
}
