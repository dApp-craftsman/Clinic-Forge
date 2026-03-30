import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const outcomes = [
  "Faster response time across enquiries",
  "Fewer missed enquiries with a clear recovery path",
  "Stronger follow-up consistency across your team",
  "Better use of existing demand—without pushing more ad spend",
  "More booked appointments from the leads you already generate",
];

export function ExpectedOutcomes() {
  return (
    <section className="pt-14 sm:pt-20">
      <Container>
        <SectionHeading title="What This Is Designed to Improve" />

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {outcomes.map((o, idx) => (
            <Reveal key={o} delayMs={idx * 80}>
              <GlassCard variant={idx % 2 === 0 ? "neon" : "default"} className="p-5 sm:p-6 h-full">
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-10 w-10 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
                    <span className="font-extrabold text-neon-cyan text-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold tracking-tight leading-snug">{o}</div>
                    <div className="mt-2 text-sm text-white/70 leading-relaxed">
                      Built into your enquiry flow so your follow-up stays reliable, even when days get busy.
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

