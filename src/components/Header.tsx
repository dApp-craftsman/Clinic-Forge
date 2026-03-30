import React, { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { LogoMark } from "@/components/LogoMark";

const navItems = [
  { id: "problem", label: "What’s the Problem" },
  { id: "how", label: "How It Works" },
  { id: "setup", label: "What We Set Up" },
  { id: "why", label: "Why Clinic Forge" },
  { id: "faq", label: "FAQ" },
];

export function Header() {
  const ids = useMemo(() => navItems.map((i) => i.id), []);
  const [activeId, setActiveId] = useState<string>(navItems[0]?.id ?? "");

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => (b.intersectionRatio ?? 0) - (a.intersectionRatio ?? 0))[0];

        if (visible?.target?.id) setActiveId(visible.target.id);
      },
      {
        root: null,
        threshold: [0.2, 0.35, 0.5, 0.65],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return (
    <header className="sticky top-0 z-40">
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#05070b]/85 to-transparent pointer-events-none" />
      <div className="relative border-b border-white/5 bg-[#05070b]/45 backdrop-blur">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6">
          <a href="#top" className="group inline-flex items-center gap-3">
            <LogoMark />
            <span className="font-extrabold tracking-tight text-white text-[15px] sm:text-[16px]">
              Clinic Forge
            </span>
          </a>

          <nav className="hidden items-center gap-5 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn(
                  "text-sm text-white/80 hover:text-white transition-colors relative py-1",
                  activeId === item.id && "text-white"
                )}
              >
                {item.label}
                {activeId === item.id ? (
                  <span className="absolute -bottom-[7px] left-0 h-[2px] w-full rounded-full bg-gradient-to-r from-neon-cyan/90 to-neon-violet/80 shadow-glow" />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <Button href="#contact" variant="primary" size="md">
                Book a Free Audit Call
              </Button>
            </div>
            <div className="sm:hidden">
              <Button href="#contact" variant="primary" size="md" className="px-4">
                Book Audit
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

