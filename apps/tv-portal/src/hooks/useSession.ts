"use client";
import { useState, useCallback } from "react";
import { api } from "@/lib/api";

interface SessionData {
  sessionId: string;
  sessionToken: string;
  qrPayload: string;
}

export const useSession = () => {
  const [session, setSession] = useState<SessionData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createSession = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await api.createSession();
      setSession(data);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create session");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const endSession = useCallback(async () => {
    if (!session) return;
    try {
      await api.endSession(session.sessionToken);
    } finally {
      setSession(null);
    }
  }, [session]);

  return { session, loading, error, createSession, endSession };
};
