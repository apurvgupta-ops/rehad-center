"use client";
import { useEffect, useRef } from "react";
import { supabase } from "@/lib/supabase";

interface UseRealtimeSessionProps {
  sessionToken: string | null;
  onLinked: (patientId: string) => void;
}

export const useRealtimeSession = ({ sessionToken, onLinked }: UseRealtimeSessionProps) => {
  const channelRef = useRef<ReturnType<typeof supabase.channel> | null>(null);

  useEffect(() => {
    if (!sessionToken) return;

    const channel = supabase
      .channel(`session-${sessionToken}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "tv_sessions",
          filter: `session_token=eq.${sessionToken}`,
        },
        (payload) => {
          const newRecord = payload.new as { status: string; patient_id: string | null };
          if (newRecord.status === "linked" && newRecord.patient_id) {
            onLinked(newRecord.patient_id);
          }
        }
      )
      .subscribe();

    channelRef.current = channel;
    return () => { supabase.removeChannel(channel); };
  }, [sessionToken, onLinked]);
};
