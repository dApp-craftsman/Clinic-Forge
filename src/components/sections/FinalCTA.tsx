import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function FinalCTA() {
  return (
    <section id="contact" className="pt-14 sm:pt-22 pb-24">
      <Container>
        <GlassCard variant="neon" className="p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <SectionHeading
                  title="You May Already Be Losing Bookings Without Seeing It"
                  description="Book a free audit and see where your enquiry flow is leaking revenue."
                />
              </Reveal>
              <Reveal delayMs={120}>
                <div className="mt-4 text-sm sm:text-base text-white/65">
                  No long-term commitment required for initial setup.
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-5">
              <Reveal delayMs={200}>
                <div className="flex flex-col sm:flex-row lg:flex-col gap-3 sm:gap-4 lg:items-end">
                  <Button href="#contact" variant="primary" size="lg" className="w-full sm:w-auto lg:w-full">
                    Book a Free Audit Call
                  </Button>
                  <a
                    href="#faq"
                    className="text-sm text-white/60 hover:text-white transition-colors underline decoration-white/20 hover:decoration-white/60 underline-offset-4"
                  >
                    Or ask a quick question
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </GlassCard>
      </Container>
    </section>
  );
}

