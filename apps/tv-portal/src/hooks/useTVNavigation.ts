"use client";
import { useEffect, useCallback, useState } from "react";

export const useTVNavigation = (itemCount: number) => {
  const [focusIndex, setFocusIndex] = useState(0);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      switch (e.key) {
        case "ArrowUp":
        case "ArrowLeft":
          e.preventDefault();
          setFocusIndex((prev) => (prev > 0 ? prev - 1 : itemCount - 1));
          break;
        case "ArrowDown":
        case "ArrowRight":
          e.preventDefault();
          setFocusIndex((prev) => (prev < itemCount - 1 ? prev + 1 : 0));
          break;
        case "Enter":
          e.preventDefault();
          const focused = document.querySelector(`[data-focus-index="${focusIndex}"]`) as HTMLElement;
          focused?.click();
          break;
        case "Escape":
        case "Backspace":
          e.preventDefault();
          window.history.back();
          break;
      }
    },
    [itemCount, focusIndex]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    const el = document.querySelector(`[data-focus-index="${focusIndex}"]`) as HTMLElement;
    el?.focus();
  }, [focusIndex]);

  return { focusIndex, setFocusIndex };
};
