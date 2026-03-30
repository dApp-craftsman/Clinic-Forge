import React from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";

export function TrustStrip() {
  return (
    <section className="pt-14 sm:pt-18">
      <Container>
        <Reveal>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-5">
              <div className="text-[22px] leading-[1.15] font-extrabold tracking-tight">
                Enquiries come in.
                <span className="text-neon-cyan"> Bookings slip</span> when follow-up is slow.
              </div>
              <p className="mt-4 text-base text-white/75">
                Most clinics don’t need more leads. They need a follow-up system that keeps working when
                staff are busy.
              </p>
            </div>

            <div className="lg:col-span-7">
              <GlassCard variant="neon" className="p-5 sm:p-6 h-full">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    {
                      title: "Enquiries come in, but reply is slow",
                      body: "When enquiries are answered too slowly, prospects move on to the next clinic.",
                    },
                    {
                      title: "Leads get forgotten",
                      body: "Manual handling means follow-up gets missed—especially across busy days.",
                    },
                    {
                      title: "No follow-up means lost bookings",
                      body: "Without follow-up, you lose bookings you already paid to generate.",
                    },
                    {
                      title: "Staff handle too much manually",
                      body: "When follow-up is manual, staff spend time chasing instead of converting.",
                    },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/10 bg-white/4 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-neon-cyan shadow-[0_0_18px_rgba(32,230,255,.45)]" />
                        <div className="font-extrabold">{item.title}</div>
                      </div>
                      <div className="mt-2 text-sm text-white/70">{item.body}</div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

