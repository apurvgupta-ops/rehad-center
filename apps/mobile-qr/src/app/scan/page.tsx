"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { QRScanner } from "@/components/QRScanner";
import { api } from "@/lib/api";

type Status = "scanning" | "linking" | "success" | "error";

export default function ScanPage() {
  const router = useRouter();
  const [status, setStatus] = useState<Status>("scanning");
  const [error, setError] = useState<string | null>(null);
  const [patientCode, setPatientCode] = useState<string>("");

  useEffect(() => {
    const code = sessionStorage.getItem("patientCode");
    if (!code) {
      router.replace("/");
      return;
    }
    setPatientCode(code);
  }, [router]);

  const handleScan = useCallback(
    async (data: string) => {
      if (status !== "scanning") return;
      setStatus("linking");
      setError(null);

      try {
        const parsed = JSON.parse(data);
        const sessionToken = parsed.token;

        if (!sessionToken) {
          throw new Error("Invalid QR code");
        }

        await api.linkSession(sessionToken, patientCode);
        setStatus("success");
        sessionStorage.removeItem("patientCode");
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to link session"
        );
        setStatus("error");
      }
    },
    [status, patientCode]
  );

  const handleScanError = useCallback((errorMsg: string) => {
    setError(errorMsg);
    setStatus("error");
  }, []);

  if (status === "success") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mb-6">
          <span className="text-4xl text-green-600">✓</span>
        </div>
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          TV Session Connected
        </h2>
        <p className="text-gray-500">
          Your TV will now show your recovery dashboard. You can put your phone
          away.
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-xl font-bold text-gray-900">Scan QR Code</h1>
          <p className="text-gray-500 text-sm mt-1">
            Scan the code displayed on your TV screen
          </p>
        </div>

        {status === "scanning" && (
          <QRScanner onScan={handleScan} onError={handleScanError} />
        )}

        {status === "linking" && (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4" />
            <p className="text-gray-600">Connecting to TV session...</p>
          </div>
        )}

        {status === "error" && (
          <div className="text-center space-y-4">
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-xl">
              {error}
            </div>
            <button
              onClick={() => {
                setStatus("scanning");
                setError(null);
              }}
              className="w-full bg-primary text-white font-semibold py-3 rounded-xl"
            >
              Try Again
            </button>
            <button
              onClick={() => router.push("/")}
              className="w-full border border-gray-300 text-gray-700 font-semibold py-3 rounded-xl"
            >
              Start Over
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
