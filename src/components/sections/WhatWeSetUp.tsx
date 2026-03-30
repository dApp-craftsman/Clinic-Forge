import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type ImproveItem = { title: string; body: string };

const items: ImproveItem[] = [
  {
    title: "Instant enquiry response",
    body: "Reduce time-to-first-reply so enquiries don’t cool off.",
  },
  {
    title: "Automated follow-up",
    body: "Keep leads moving with consistent follow-up sequences.",
  },
  {
    title: "Missed enquiry recovery",
    body: "Re-engage leads that didn’t get the right follow-up.",
  },
  {
    title: "Lead capture workflows",
    body: "Make enquiries land cleanly and reliably.",
  },
  {
    title: "WhatsApp / email follow-up systems",
    body: "Send the right follow-up on the right channel.",
  },
  {
    title: "Internal admin efficiency",
    body: "Cut repetitive manual work for your team.",
  },
  {
    title: "Pipeline visibility",
    body: "See what’s waiting, what’s next, and what’s stuck.",
  },
  {
    title: "Booking conversion improvement",
    body: "Tighten the path from enquiry to appointment.",
  },
];

export function WhatWeSetUp() {
  return (
    <section id="setup" className="pt-14 sm:pt-20">
      <Container>
        <SectionHeading title="What We Can Improve" description="We focus on the specific moments where enquiries stop turning into bookings." />

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, idx) => (
            <Reveal key={item.title} delayMs={idx * 60}>
              <GlassCard variant="default" className="p-5 sm:p-6 h-full">
                <div className="flex items-start gap-4">
                  <div className="mt-1 h-9 w-9 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_18px_rgba(32,230,255,.45)]" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold tracking-tight">{item.title}</div>
                    <div className="mt-2 text-sm text-white/70 leading-relaxed">
                      {item.body}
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

