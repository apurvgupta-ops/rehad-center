export const CONDITIONS = {
  HIP: "hip",
  KNEE: "knee",
} as const;

export type Condition = (typeof CONDITIONS)[keyof typeof CONDITIONS];

export const CONDITION_LABELS: Record<Condition, string> = {
  [CONDITIONS.HIP]: "Hip Recovery",
  [CONDITIONS.KNEE]: "Knee Recovery",
};
