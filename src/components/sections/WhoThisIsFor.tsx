import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const cards = [
  {
    title: "Skin Clinics",
    body: "Follow-up that keeps pace with enquiry volume, even when messages come in back-to-back.",
  },
  {
    title: "Injectables Clinics",
    body: "A clearer booking path for consultations, so leads don’t stall between messages.",
  },
  {
    title: "Laser Clinics",
    body: "Missed enquiries get re-entered with the right follow-up at the right time.",
  },
  {
    title: "Multi-Treatment Aesthetic Clinics",
    body: "One system that routes enquiry follow-ups correctly across services and schedules.",
  },
];

export function WhoThisIsFor() {
  return (
    <section className="pt-14 sm:pt-20">
      <Container>
        <SectionHeading title="Who This Is For" description="If enquiries are coming in, but bookings feel inconsistent, this is built for your clinic." />
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, idx) => (
            <Reveal key={c.title} delayMs={idx * 70}>
              <GlassCard variant="neon" className="p-5 sm:p-6 h-full">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="font-extrabold tracking-tight">{c.title}</div>
                    <div className="mt-2 text-sm sm:text-base text-white/70 leading-relaxed">
                      {c.body}
                    </div>
                  </div>
                  <div className="h-10 w-10 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <span className="h-2.5 w-2.5 rounded-full bg-neon-cyan shadow-[0_0_18px_rgba(32,230,255,.55)]" />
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

