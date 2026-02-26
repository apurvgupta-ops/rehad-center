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
  const [demoMode, setDemoMode] = useState(false);
  const { focusIndex } = useTVNavigation(5);

  useEffect(() => {
    if (!token) {
      setDemoMode(true);
      return;
    }
    api.getSession(token).then(setSessionData).catch(() => setDemoMode(true));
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
  const queryPrefix = token ? `?token=${token}` : "?";
  const qJoin = token ? "&" : "";

  if (!patient && !demoMode) {
    return <div className="flex items-center justify-center h-full text-tv-lg">Loading...</div>;
  }

  const patientName = patient?.name;
  const surgeryType = patient?.surgeryType;
  const recoveryStage = patient?.recoveryStage;

  return (
    <div className="flex flex-col h-full">
      <TVHeader title={patientName ? `Welcome, ${patientName}` : "Your Recovery Dashboard"} />
      <div className="flex-1 px-12 py-8">
        <div className="grid grid-cols-2 gap-8 max-w-5xl mx-auto">
          {recoveryStage && surgeryType && (
            <FocusableButton focusIndex={0} variant="accent" className="col-span-2 py-10 text-tv-lg"
              onClick={() => router.push(`/programs${queryPrefix}${qJoin}condition=${surgeryType}&stage=${recoveryStage}`)}>
              Today&apos;s Recovery Guide
            </FocusableButton>
          )}
          <FocusableButton focusIndex={1} onClick={() => router.push(`/programs${queryPrefix}${qJoin}condition=hip`)}>
            Hip Recovery
          </FocusableButton>
          <FocusableButton focusIndex={2} onClick={() => router.push(`/programs${queryPrefix}${qJoin}condition=knee`)}>
            Knee Recovery
          </FocusableButton>
          <FocusableButton focusIndex={3} onClick={() => router.push(`/education${queryPrefix}`)}>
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
