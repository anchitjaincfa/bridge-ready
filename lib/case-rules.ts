export type FactOrigin = "Borrower attested" | "Computed from synthetic activity" | "Verified synthetic reference";
export type BlockerClass = "movable" | "structural";
export type CommitmentClass = "verified" | "attested";

export type Blocker = {
  id: string;
  title: string;
  class: BlockerClass;
  observation: string;
  threshold: string;
  nextAction: string;
};

export const syntheticBlockers: readonly Blocker[] = [
  {
    id: "cash-buffer",
    title: "Cash buffer is inconsistent",
    class: "movable",
    observation: "Observed synthetic balance floor: 12 operating days.",
    threshold: "Target: 30 operating days.",
    nextAction: "Choose one cash-stability practice for the 90-day plan.",
  },
  {
    id: "recurring-debits",
    title: "Recurring fixed debits need review",
    class: "movable",
    observation: "Two recurring synthetic debit patterns were identified.",
    threshold: "Specialist review before a new plan step.",
    nextAction: "Confirm context with the specialist and record the next action.",
  },
  {
    id: "operating-history",
    title: "Operating-history timeline is incomplete",
    class: "structural",
    observation: "Borrower-attested start month needs specialist confirmation.",
    threshold: "Route to documentation support while evidence is incomplete.",
    nextAction: "Use the route-out packet rather than a monitoring cycle.",
  },
];

export function chooseRoute(blockers: readonly Blocker[]) {
  return blockers.some((blocker) => blocker.class === "structural")
    ? "Documentation support route"
    : "90-day verification route";
}

export function countByClass(blockers: readonly Blocker[], className: BlockerClass) {
  return blockers.filter((blocker) => blocker.class === className).length;
}
