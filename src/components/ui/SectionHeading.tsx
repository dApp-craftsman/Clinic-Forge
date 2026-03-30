import React from "react";
import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        align === "center" ? "text-center" : "text-left",
        className
      )}
    >
      {eyebrow ? (
        <div className="mb-3 inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-neon-cyan/80">
          <span className="h-[1px] w-10 bg-neon-cyan/55" />
          {eyebrow}
        </div>
      ) : null}
      <h2 className="text-[28px] leading-[1.1] sm:text-[36px] font-extrabold">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl">
          {description}
        </p>
      ) : null}
    </div>
  );
}

