import type { SessionStatus } from "../constants";

export interface TVSession {
  id: string;
  patientId: string | null;
  sessionToken: string;
  qrPayload: string;
  status: SessionStatus;
  createdAt: Date;
  lastActivity: Date;
}
