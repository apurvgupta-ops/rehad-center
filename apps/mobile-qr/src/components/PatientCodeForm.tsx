"use client";

import { useState } from "react";

interface PatientCodeFormProps {
  onSubmit: (code: string) => void;
  loading: boolean;
  error: string | null;
}

export const PatientCodeForm = ({
  onSubmit,
  loading,
  error,
}: PatientCodeFormProps) => {
  const [code, setCode] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.trim()) onSubmit(code.trim());
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="patientCode"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Patient Code
        </label>
        <input
          id="patientCode"
          type="text"
          value={code}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
          placeholder="e.g. PAT-A1B2C3"
          className="w-full px-4 py-3 border border-gray-300 rounded-xl text-lg text-center tracking-widest font-mono focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
          autoComplete="off"
          autoFocus
          required
        />
        <p className="text-xs text-gray-500 mt-2 text-center">
          Enter the code provided by hospital staff
        </p>
      </div>
      {error && (
        <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl text-center">
          {error}
        </div>
      )}
      <button
        type="submit"
        disabled={loading || !code.trim()}
        className="w-full bg-primary text-white font-semibold py-3 rounded-xl text-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary-dark transition-colors"
      >
        {loading ? "Verifying..." : "Continue"}
      </button>
    </form>
  );
};
