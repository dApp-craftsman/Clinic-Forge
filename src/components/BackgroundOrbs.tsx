import React from "react";
import { motion } from "framer-motion";

export function BackgroundOrbs() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute -top-40 left-1/2 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-neon-cyan/10 blur-3xl"
        animate={{ x: ["-6%", "6%"] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-80 -left-24 h-[420px] w-[420px] rounded-full bg-neon-violet/10 blur-3xl"
        animate={{ y: ["0%", "-6%"] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="absolute inset-0 ff-grid opacity-60" />
    </div>
  );
}

