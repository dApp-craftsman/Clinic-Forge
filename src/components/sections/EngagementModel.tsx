import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

type Card = { title: string; body: string; cta?: { label: string; href: string } };

const cards: Card[] = [
  {
    title: "Free Audit Call",
    body: "We review your current enquiry handling and map where bookings are leaking.",
  },
  {
    title: "Setup & Training",
    body: "We install the follow-up system and train your team to run it confidently.",
  },
  {
    title: "Ongoing Optimisation (optional)",
    body: "Monthly support to refine workflows and keep improving follow-up over time.",
    cta: { label: "Book the audit", href: "#contact" },
  },
];

export function EngagementModel() {
  return (
    <section className="pt-14 sm:pt-20">
      <Container>
        <SectionHeading title="Simple Engagement Model" />

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {cards.map((c, idx) => (
            <Reveal key={c.title} delayMs={idx * 90}>
              <GlassCard variant={idx === 1 ? "neon" : "default"} className="p-5 sm:p-6 h-full">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="font-extrabold tracking-tight">{c.title}</div>
                    <div className="mt-2 text-sm sm:text-base text-white/70 leading-relaxed">
                      {c.body}
                    </div>
                  </div>
                  <div className="h-10 w-10 rounded-2xl border border-white/10 bg-white/5 flex items-center justify-center">
                    <span className="text-neon-cyan font-extrabold text-sm">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
                {c.cta ? (
                  <div className="mt-4">
                    <Button href={c.cta.href} variant="primary" size="md" className="w-full">
                      {c.cta.label}
                    </Button>
                  </div>
                ) : null}
              </GlassCard>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

