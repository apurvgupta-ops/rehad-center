import type { Condition, Stage, ProgramStatus } from "../constants";

export interface Program {
  id: string;
  name: string;
  condition: Condition;
  stageLabel: Stage;
  estimatedDuration: number;
  status: ProgramStatus;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ProgramWithExercises extends Program {
  exercises: ProgramExercise[];
}

export interface ProgramExercise {
  id: string;
  programId: string;
  exerciseId: string;
  sequenceOrder: number;
  exercise: Exercise;
}

export interface Exercise {
  id: string;
  title: string;
  condition: Condition;
  description: string;
  videoUrl: string;
  thumbnailUrl: string | null;
  tips: string | null;
  createdAt: Date;
  updatedAt: Date;
}
