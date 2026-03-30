import React from "react";
import { motion, useReducedMotion } from "framer-motion";

export function LogoMark({ className }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={className}>
      <div className="relative h-14 w-14 overflow-hidden rounded-2xl border border-white/10 bg-white/5 shadow-sm">
        <img
          src="/clinicforge-logo.png"
          alt="Clinic Forge"
          className="absolute inset-0 h-full w-full object-contain p-1"
        />
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-neon-cyan/15 to-neon-violet/10 opacity-70"
          animate={reduceMotion ? { opacity: 0.7 } : { opacity: [0.55, 0.85, 0.55] }}
          transition={reduceMotion ? undefined : { duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}

