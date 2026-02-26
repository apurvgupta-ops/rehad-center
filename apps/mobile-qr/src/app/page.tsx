"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { PatientCodeForm } from "@/components/PatientCodeForm";
import { api } from "@/lib/api";

export default function HomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(
    async (code: string) => {
      setLoading(true);
      setError(null);
      try {
        await api.validateCode(code);
        sessionStorage.setItem("patientCode", code);
        router.push("/scan");
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Invalid patient code"
        );
      } finally {
        setLoading(false);
      }
    },
    [router]
  );

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center font-bold text-white text-2xl mx-auto mb-4">
            R
          </div>
          <h1 className="text-2xl font-bold text-gray-900">
            Recovery Portal
          </h1>
          <p className="text-gray-500 mt-1">Connect to your TV session</p>
        </div>
        <PatientCodeForm
          onSubmit={handleSubmit}
          loading={loading}
          error={error}
        />
      </div>
    </div>
  );
}
