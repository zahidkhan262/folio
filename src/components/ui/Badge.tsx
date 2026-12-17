import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
  variant?: "default" | "pill" | "subtle";
  className?: string;
};

const variants = {
  default:
    "rounded-full border border-border bg-card px-3 py-1 text-sm font-medium",
  pill: "rounded-full border border-border bg-card px-4 py-2 text-sm font-medium transition-transform hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-sm",
  subtle:
    "rounded-md bg-background px-2 py-0.5 text-xs font-medium text-muted",
};

export function Badge({
  children,
  variant = "default",
  className = "",
}: BadgeProps) {
  return (
    <span className={`inline-block ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}