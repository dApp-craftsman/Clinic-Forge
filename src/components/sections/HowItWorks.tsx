import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function Step({
  index,
  title,
  body,
}: {
  index: string;
  title: string;
  body: string;
}) {
  return (
    <GlassCard variant="default" className="p-5 sm:p-6 h-full">
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 shadow-sm">
          <span className="font-extrabold text-neon-cyan">{index}</span>
        </div>
        <div className="min-w-0">
          <div className="font-extrabold tracking-tight">{title}</div>
          <div className="mt-2 text-sm sm:text-base text-white/70 leading-relaxed">
            {body}
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

export function HowItWorks() {
  return (
    <section id="how" className="pt-14 sm:pt-18">
      <Container>
        <SectionHeading
          title="How Clinic Forge Works"
          description="A simple, clinic-friendly system: audit what’s leaking, install the follow-up workflows, then train your team to run it confidently."
        />

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          <Reveal>
            <Step
              index="01"
              title="Audit the Enquiry Flow"
              body="We identify where bookings are being lost—so you fix the highest-leverage gaps first."
            />
          </Reveal>
          <Reveal delayMs={120}>
            <Step
              index="02"
              title="Install the System"
              body="We set up smart follow-up workflows and automation across enquiry channels so the right message goes out at the right time."
            />
          </Reveal>
          <Reveal delayMs={240}>
            <Step
              index="03"
              title="Train and Optimise"
              body="We show your team how to use it, then improve follow-up over time—optionally with ongoing monthly optimisation."
            />
          </Reveal>
        </div>

        <div className="mt-8 rounded-3xl border border-white/10 bg-white/4 p-5 sm:p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-semibold text-white/70">
                What you get after the initial setup
              </div>
              <div className="mt-2 text-base sm:text-lg font-extrabold tracking-tight">
                Faster response, consistent follow-up, and a clear recovery path.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70">
              Built for real clinic operations
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

