import { v4 as uuidv4 } from "uuid";

/**
 * Generates a unique, human-readable patient code.
 * Format: PAT-XXXX (uppercase alphanumeric)
 */
export const generatePatientCode = (): string => {
  const suffix = uuidv4().replace(/-/g, "").substring(0, 6).toUpperCase();
  return `PAT-${suffix}`;
};
