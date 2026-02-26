export const PROGRAM_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
} as const;

export type ProgramStatus =
  (typeof PROGRAM_STATUS)[keyof typeof PROGRAM_STATUS];

export const PATIENT_STATUS = {
  ACTIVE: "active",
  DISCHARGED: "discharged",
} as const;

export type PatientStatus =
  (typeof PATIENT_STATUS)[keyof typeof PATIENT_STATUS];

export const VIDEO_STATUS = {
  DRAFT: "draft",
  PUBLISHED: "published",
} as const;

export type VideoStatus = (typeof VIDEO_STATUS)[keyof typeof VIDEO_STATUS];

export const SESSION_STATUS = {
  PENDING: "pending",
  LINKED: "linked",
  EXPIRED: "expired",
} as const;

export type SessionStatus =
  (typeof SESSION_STATUS)[keyof typeof SESSION_STATUS];
