import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary";
type ButtonSize = "md" | "lg";

type BaseProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: React.ReactNode;
};

type AnchorProps = BaseProps & {
  href: string;
};

type NativeProps = BaseProps & {
  href?: undefined;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit";
};

export function Button(props: AnchorProps | NativeProps) {
  const variant = props.variant ?? "primary";
  const size = props.size ?? "md";

  const base =
    "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl font-semibold transition-all duration-300 transform-gpu hover:-translate-y-0.5 active:translate-y-0 outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070b]";

  const sizes: Record<ButtonSize, string> = {
    md: "h-12 px-5 text-sm sm:text-[14px]",
    lg: "h-[52px] px-6 text-[15px]",
  };

  const variants: Record<ButtonVariant, string> = {
    primary:
      "border border-transparent bg-gradient-to-r from-neon-cyan to-neon-violet text-[#05070b] shadow-glow hover:from-white hover:to-white hover:text-black hover:border-white/80 hover:shadow-[0_0_26px_rgba(255,255,255,.22)]",
    secondary:
      "bg-white/5 text-white border border-white/15 hover:bg-neon-cyan hover:text-[#041018] hover:border-neon-cyan hover:shadow-[0_0_24px_rgba(0,213,255,.28)]",
  };

  const cls = cn(base, sizes[size], variants[variant], props.className);

  if ("href" in props && props.href) {
    return (
      <motion.a
        href={props.href}
        className={cls}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        transition={{ type: "spring", stiffness: 320, damping: 22 }}
      >
        <span className="relative z-10">{props.children}</span>
        <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="absolute -left-1/3 top-0 h-full w-1/3 -skew-x-12 bg-white/20 blur-sm group-hover:animate-[pulse_1s_ease-in-out]" />
        </span>
      </motion.a>
    );
  }

  return (
    <motion.button
      type={props.type ?? "button"}
      onClick={props.onClick}
      className={cls}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
    >
      <span className="relative z-10">{props.children}</span>
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <span className="absolute -left-1/3 top-0 h-full w-1/3 -skew-x-12 bg-white/20 blur-sm group-hover:animate-[pulse_1s_ease-in-out]" />
      </span>
    </motion.button>
  );
}

