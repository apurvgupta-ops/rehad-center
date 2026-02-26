import { cn } from "@/lib/utils";
import type { HTMLAttributes, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> { children: ReactNode; }
export const Card = ({ className, children, ...props }: CardProps) => (
  <div className={cn("bg-white rounded-xl border border-gray-200 shadow-sm", className)} {...props}>{children}</div>
);

export const CardHeader = ({ className, children, ...props }: CardProps) => (
  <div className={cn("px-6 py-4 border-b border-gray-100", className)} {...props}>{children}</div>
);

export const CardContent = ({ className, children, ...props }: CardProps) => (
  <div className={cn("px-6 py-4", className)} {...props}>{children}</div>
);
