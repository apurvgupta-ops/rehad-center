export const STAGES = {
  DAY_1_2: "day_1_2",
  WEEK_1: "week_1",
  WEEK_2: "week_2",
  DISCHARGE: "discharge",
} as const;

export type Stage = (typeof STAGES)[keyof typeof STAGES];

export const STAGE_LABELS: Record<Stage, string> = {
  [STAGES.DAY_1_2]: "Day 1–2 Program",
  [STAGES.WEEK_1]: "Week 1 Program",
  [STAGES.WEEK_2]: "Week 2 Program",
  [STAGES.DISCHARGE]: "Discharge Preparation",
};

export const STAGE_ORDER: Stage[] = [
  STAGES.DAY_1_2,
  STAGES.WEEK_1,
  STAGES.WEEK_2,
  STAGES.DISCHARGE,
];
