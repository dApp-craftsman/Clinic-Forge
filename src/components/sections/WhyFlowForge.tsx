import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const points = [
  "focused on real business outcomes, not tech for the sake of tech",
  "designed specifically for enquiry conversion and operational improvement",
  "setup + training, not just “software”",
  "optional monthly optimisation",
  "simple systems your team can actually use—day to day",
];

export function WhyFlowForge() {
  return (
    <section id="why" className="pt-14 sm:pt-20">
      <Container>
        <SectionHeading title="Why Clinics Choose Clinic Forge" description="" />

        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Reveal>
              <GlassCard variant="neon" className="p-5 sm:p-6 h-full">
                <div className="text-[18px] font-extrabold tracking-tight">
                  The goal is bookings you can rely on.
                </div>
                <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                  We build follow-up workflows that reduce manual chasing, respond faster,
                  and give your team a consistent way to convert enquiries into appointments.
                </p>
              </GlassCard>
            </Reveal>
          </div>
          <div className="lg:col-span-6">
            <Reveal delayMs={90}>
              <GlassCard className="p-5 sm:p-6 h-full" variant="default">
                <div className="space-y-4">
                  {points.map((p, idx) => (
                    <div key={p} className="flex items-start gap-3">
                      <div className="mt-1 h-9 w-9 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                        <span className="text-neon-cyan font-extrabold text-sm">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm sm:text-base font-extrabold tracking-tight leading-relaxed">
                          {p}
                        </div>
                      </div>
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

