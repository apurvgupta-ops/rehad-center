"use client";
import { useEffect, useRef, useCallback } from "react";

interface UseInactivityTimerProps {
  timeoutMs: number;
  onTimeout: () => void;
  enabled: boolean;
}

export const useInactivityTimer = ({ timeoutMs, onTimeout, enabled }: UseInactivityTimerProps) => {
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  const resetTimer = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (enabled) {
      timerRef.current = setTimeout(onTimeout, timeoutMs);
    }
  }, [timeoutMs, onTimeout, enabled]);

  useEffect(() => {
    if (!enabled) return;
    const events = ["keydown", "mousemove", "click"];
    events.forEach((e) => window.addEventListener(e, resetTimer));
    resetTimer();
    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [resetTimer, enabled]);
};
