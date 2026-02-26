"use client";
import { type ReactNode } from "react";

interface FocusableButtonProps {
  children: ReactNode;
  focusIndex: number;
  onClick: () => void;
  variant?: "primary" | "accent" | "outline";
  className?: string;
}

export const FocusableButton = ({ children, focusIndex, onClick, variant = "primary", className = "" }: FocusableButtonProps) => {
  const variants = {
    primary: "bg-primary hover:bg-primary-light",
    accent: "bg-accent hover:bg-green-400 text-surface-dark",
    outline: "border-2 border-white/30 hover:border-white",
  };

  return (
    <button
      data-focus-index={focusIndex}
      className={`tv-btn ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
