"use client";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import { TVHeader } from "@/components/layout/TVHeader";
import { FocusableButton } from "@/components/tv/FocusableButton";
import { useTVNavigation } from "@/hooks/useTVNavigation";
import { useInactivityTimer } from "@/hooks/useInactivityTimer";
import { api } from "@/lib/api";

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token");
  const [sessionData, setSessionData] = useState<any>(null);
  const { focusIndex } = useTVNavigation(5);

  useEffect(() => {
    if (!token) { router.replace("/"); return; }
    api.getSession(token).then(setSessionData).catch(() => router.replace("/"));
  }, [token, router]);

  const handleExit = useCallback(async () => {
    if (token) await api.endSession(token);
    router.replace("/");
  }, [token, router]);

  useInactivityTimer({ timeoutMs: 30 * 60 * 1000, onTimeout: handleExit, enabled: !!token });

  useEffect(() => {
    if (!token) return;
    const interval = setInterval(() => api.heartbeat(token), 60000);
    return () => clearInterval(interval);
  }, [token]);

  const patient = sessionData?.patient;
  if (!patient) return <div className="flex items-center justify-center h-full text-tv-lg">Loading...</div>;

  return (
    <div className="flex flex-col h-full">
      <TVHeader title={patient.name ? `Welcome, ${patient.name}` : "Your Recovery Dashboard"} />
      <div className="flex-1 px-12 py-8">
        <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
          {patient.recoveryStage && (
            <FocusableButton focusIndex={0} variant="accent" className="col-span-2 py-10 text-tv-lg"
              onClick={() => router.push(`/programs?token=${token}&condition=${patient.surgeryType}&stage=${patient.recoveryStage}`)}>
              Today&apos;s Recovery Guide
            </FocusableButton>
          )}
          <FocusableButton focusIndex={1} onClick={() => router.push(`/programs?token=${token}&condition=hip`)}>
            Hip Recovery
          </FocusableButton>
          <FocusableButton focusIndex={2} onClick={() => router.push(`/programs?token=${token}&condition=knee`)}>
            Knee Recovery
          </FocusableButton>
          <FocusableButton focusIndex={3} onClick={() => router.push(`/education?token=${token}`)}>
            Education
          </FocusableButton>
          <FocusableButton focusIndex={4} variant="outline" onClick={handleExit}>
            Exit Session
          </FocusableButton>
        </div>
      </div>
    </div>
  );
}
