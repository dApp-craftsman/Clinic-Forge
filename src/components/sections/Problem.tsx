import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

export function Problem() {
  return (
    <section id="problem" className="pt-14 sm:pt-20">
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="text-[28px] leading-[1.1] sm:text-[40px] font-extrabold tracking-tight">
                Most Clinics Don’t Have a Lead Problem.
                <span className="text-neon-violet"> They Have a Conversion Leak.</span>
              </div>
              <p className="mt-4 text-base sm:text-lg text-white/75">
                Clinics often already generate enquiries. The leak happens after that:
                responses are delayed, follow-up is inconsistent, and opportunities quietly turn
                into “lost” leads.
              </p>
              <p className="mt-4 text-base sm:text-lg text-white/75">
                Clinic Forge fixes the leakage with simple systems that respond faster, follow up
                automatically, and help convert more leads into real appointments.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delayMs={120}>
              <GlassCard variant="neon" className="p-5 sm:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Slow replies",
                      body: "When you answer late, the lead finds another clinic.",
                    },
                    {
                      title: "Inconsistent follow-up",
                      body: "Different staff means different timing and different outcomes.",
                    },
                    {
                      title: "Manual chasing",
                      body: "Chasing takes time away from advising and booking.",
                    },
                    {
                      title: "Missed enquiry recovery",
                      body: "Leads who fall behind need re-entry, not just “wait and see”.",
                    },
                  ].map((card) => (
                    <div
                      key={card.title}
                      className="rounded-2xl border border-white/10 bg-white/4 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-neon-violet shadow-[0_0_18px_rgba(167,139,250,.5)]" />
                        <div className="font-extrabold">{card.title}</div>
                      </div>
                      <div className="mt-2 text-sm text-white/70">{card.body}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

