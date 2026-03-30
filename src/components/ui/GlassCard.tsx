import React from "react";
import { cn } from "@/lib/cn";

export function GlassCard({
  className,
  children,
  variant = "default",
}: {
  className?: string;
  children: React.ReactNode;
  variant?: "default" | "neon";
}) {
  const neon =
    "border-neon-cyan/25 bg-gradient-to-b from-white/7 to-white/3 shadow-[0_0_0_1px_rgba(32,230,255,.12),0_0_34px_rgba(32,230,255,.12)]";

  const base =
    "rounded-2xl border border-white/10 bg-white/5 backdrop-blur-md shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:shadow-[0_16px_36px_rgba(0,0,0,.28)]";

  return (
    <div className={cn(base, variant === "neon" && neon, className)}>
      {children}
    </div>
  );
}

