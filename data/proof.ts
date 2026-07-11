export type ProofItem = {
  name: string;
  slug: string;
  displayMode: "name-only";
  approval: "name-only";
};

export const proofStripLabel = "Selected work";

export const proofItems: ProofItem[] = [
  {
    name: "EMBODY",
    slug: "embody",
    displayMode: "name-only",
    approval: "name-only",
  },
  {
    name: "TutorCruise",
    slug: "tutorcruise",
    displayMode: "name-only",
    approval: "name-only",
  },
  {
    name: "TCG Platform",
    slug: "tcg-platform",
    displayMode: "name-only",
    approval: "name-only",
  },
];
