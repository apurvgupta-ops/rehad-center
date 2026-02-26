import type { Condition, Stage, PatientStatus } from "../constants";

export interface Patient {
  id: string;
  patientCode: string;
  name: string | null;
  surgeryType: Condition;
  admissionDate: Date;
  recoveryStage: Stage;
  status: PatientStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface PatientWithPrograms extends Patient {
  assignedPrograms: PatientProgram[];
}

export interface PatientProgram {
  id: string;
  patientId: string;
  programId: string;
  assignedAt: Date;
}
