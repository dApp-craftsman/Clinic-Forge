import React, { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

function StepCard({
  active,
  title,
  subtitle,
  onEnter,
}: {
  active: boolean;
  title: string;
  subtitle: string;
  onEnter: () => void;
}) {
  return (
    <button
      type="button"
      onMouseEnter={onEnter}
      onFocus={onEnter}
      className={cn(
        "group relative w-full text-left rounded-2xl border p-4 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neon-cyan/70",
        active
          ? "border-neon-cyan/35 bg-white/7 shadow-[0_0_0_1px_rgba(32,230,255,.25),0_0_28px_rgba(32,230,255,.10)]"
          : "border-white/10 bg-white/5 hover:bg-white/7"
      )}
      aria-current={active}
    >
      <div className="flex items-center gap-3">
        <span
          className={cn(
            "flex h-10 w-10 items-center justify-center rounded-xl border transition-all",
            active
              ? "border-neon-cyan/40 bg-gradient-to-b from-neon-cyan/20 to-neon-violet/10"
              : "border-white/10 bg-white/5"
          )}
        >
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full",
              active ? "bg-neon-cyan shadow-[0_0_18px_rgba(32,230,255,.55)]" : "bg-white/30"
            )}
          />
        </span>
        <span>
          <div className="font-extrabold tracking-tight">{title}</div>
          <div className="mt-1 text-sm text-white/65">{subtitle}</div>
        </span>
      </div>

      <span
        className={cn(
          "pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity",
          active && "opacity-100"
        )}
        aria-hidden="true"
      >
        <span className="absolute -inset-px rounded-2xl bg-gradient-to-b from-neon-cyan/15 via-transparent to-neon-violet/10 blur-md" />
      </span>
    </button>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  const steps = useMemo(
    () => [
      {
        title: "Enquiry",
        subtitle: "captured cleanly and ready to respond",
      },
      {
        title: "Follow-up",
        subtitle: "timed replies that keep the lead warm",
      },
      {
        title: "Booking",
        subtitle: "a clearer path to booked appointments",
      },
    ],
    []
  );

  const [activeIdx, setActiveIdx] = useState(1);

  return (
    <section id="top" className="pt-24 sm:pt-28">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10 lg:items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold tracking-wide text-white/75">
                <span className="mr-2 h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_18px_rgba(32,230,255,.55)]" />
                Built for aesthetic clinics
              </div>
              <h1 className="mt-5 text-[34px] leading-[1.05] font-extrabold tracking-tight sm:text-[46px]">
                Stop Losing Clinic Bookings to Slow Follow-Ups
              </h1>
              <p className="mt-5 text-base sm:text-lg text-white/75 max-w-xl">
                Clinic Forge helps aesthetic clinics turn more enquiries into booked appointments through
                follow-up systems, automation, and team training.
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Button href="#contact" variant="primary" size="lg">
                  Book a Free Audit Call
                </Button>
                <Button href="#how" variant="secondary" size="lg">
                  See How It Works
                </Button>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                {[
                  { label: "Faster replies", tone: "neon-cyan" },
                  { label: "Consistent follow-up", tone: "neon-violet" },
                  { label: "Missed lead recovery", tone: "neon-cyan" },
                ].map((pill) => (
                  <div
                    key={pill.label}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/4 px-3 py-2 text-xs font-semibold text-white/70"
                  >
                    <span className={cn("h-1.5 w-1.5 rounded-full", pill.tone === "neon-violet" ? "bg-neon-violet" : "bg-neon-cyan")} />
                    {pill.label}
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delayMs={120} className="relative">
              <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-b from-neon-cyan/10 via-transparent to-neon-violet/10 blur-2xl" />

              <div className="relative">
                <GlassCard variant="neon" className="p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
                      <div className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    </div>
                    <div className="text-xs font-semibold text-white/60">
                      Enquiry Flow Console
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:gap-5 sm:grid-cols-5">
                    <div className="sm:col-span-3">
                      <div className="rounded-2xl border border-white/10 bg-[#05070b]/40 p-3">
                        <div className="flex items-center justify-between">
                          <div className="text-xs font-bold text-white/80">Today</div>
                          <div className="text-xs text-white/60">Follow-up queue</div>
                        </div>
                        <div className="mt-3 space-y-2">
                          {[
                            { t: "New enquiry", s: "ready to respond" },
                            { t: "Pending follow-up", s: "next message scheduled" },
                            { t: "Booked appointment", s: "conversion completed" },
                          ].map((row, idx) => (
                            <div
                              key={row.t}
                              className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2"
                            >
                              <div className="min-w-0">
                                <div className="truncate text-sm font-extrabold">{row.t}</div>
                                <div className="truncate text-xs text-white/60">{row.s}</div>
                              </div>
                              <motion.div
                                className="h-2 w-2 rounded-full bg-neon-cyan"
                                initial={false}
                                animate={{ opacity: idx === activeIdx - 0 ? 1 : 0.65 }}
                                transition={{ duration: 0.4 }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-3">
                      <div className="text-xs font-semibold text-white/60">
                        Conversion path
                      </div>

                      <div className="relative">
                        <div className="space-y-3">
                          <StepCard
                            active={activeIdx === 0}
                            title={steps[0].title}
                            subtitle={steps[0].subtitle}
                            onEnter={() => setActiveIdx(0)}
                          />
                          <StepCard
                            active={activeIdx === 1}
                            title={steps[1].title}
                            subtitle={steps[1].subtitle}
                            onEnter={() => setActiveIdx(1)}
                          />
                          <StepCard
                            active={activeIdx === 2}
                            title={steps[2].title}
                            subtitle={steps[2].subtitle}
                            onEnter={() => setActiveIdx(2)}
                          />
                        </div>

                        <svg
                          className="pointer-events-none absolute left-4 top-4 h-[ calc(100% - 16px)] w-[calc(100%-32px)]"
                          viewBox="0 0 300 520"
                          preserveAspectRatio="none"
                        >
                          <defs>
                            <linearGradient id="ff-g" x1="0" y1="0" x2="300" y2="0">
                              <stop offset="0%" stopColor="rgba(32,230,255,.85)" />
                              <stop offset="100%" stopColor="rgba(167,139,250,.75)" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M150 90 C150 150 150 180 150 240 S150 330 150 400 S150 470 150 510"
                            fill="none"
                            stroke="rgba(255,255,255,.08)"
                            strokeWidth="2"
                            strokeDasharray="6 10"
                          />
                          <motion.path
                            d="M150 90 C150 150 150 180 150 240 S150 330 150 400 S150 470 150 510"
                            fill="none"
                            stroke="url(#ff-g)"
                            strokeWidth="2.6"
                            strokeLinecap="round"
                            strokeDasharray="6 10"
                            style={{
                              opacity:
                                activeIdx === 0 ? 0.35 : activeIdx === 1 ? 0.85 : 0.55,
                            }}
                            animate={
                              reduceMotion
                                ? {}
                                : { strokeDashoffset: [0, -90] }
                            }
                            transition={{
                              duration: 2.2,
                              ease: "linear",
                              repeat: reduceMotion ? 0 : Infinity,
                            }}
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </GlassCard>

                <motion.div
                  className="pointer-events-none absolute -bottom-8 -left-6 h-24 w-24 rounded-full bg-neon-cyan/10 blur-2xl"
                  animate={{ opacity: [0.2, 0.45, 0.2] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

