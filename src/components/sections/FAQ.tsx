import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

type Faq = { q: string; a: React.ReactNode };

const faqs: Faq[] = [
  {
    q: "Do we need new software?",
    a: (
      <>
        No. Clinic Forge focuses on follow-up workflows. If you already capture enquiries and
        manage replies, we install systems around what you have.
      </>
    ),
  },
  {
    q: "Will this replace my staff?",
    a: (
      <>
        No. It reduces manual chasing so your team spends more time advising and converting—
        and less time wondering what happened to leads that went quiet.
      </>
    ),
  },
  {
    q: "What if we already reply to enquiries?",
    a: (
      <>
        Great. We’ll audit what’s working, then improve timing and consistency so every lead
        gets the right follow-up—even when responses aren’t perfect.
      </>
    ),
  },
  {
    q: "Is this only for large clinics?",
    a: (
      <>
        No. We set up simple systems that work for small teams and multi-treatment clinics
        alike.
      </>
    ),
  },
  {
    q: "Do you offer ongoing support?",
    a: (
      <>
        Yes. Ongoing optimisation is optional, and we can also make targeted improvements
        after the initial setup.
      </>
    ),
  },
  {
    q: "How quickly can this be set up?",
    a: (
      <>
        Setup timing depends on your enquiry channels and what access we need for the audit.
        In most cases, clinics can get the follow-up system live shortly after the audit, and
        we’ll confirm a clear timeline during your call.
      </>
    ),
  },
  {
    q: "Can this work with Instagram, WhatsApp, and website enquiries?",
    a: (
      <>
        Yes. We design follow-up workflows to match your existing channels, including website
        forms, WhatsApp, and Instagram enquiry paths that you use today. During the audit, we’ll
        map your current enquiry flow and route follow-ups accordingly.
      </>
    ),
  },
];

function FaqItem({
  faq,
  open,
  onToggle,
}: {
  faq: Faq;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <GlassCard className="p-0 overflow-hidden" variant="default">
      <button
        type="button"
        onClick={onToggle}
        className="w-full px-5 py-4 text-left focus-visible:ring-2 focus-visible:ring-neon-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#05070b]"
        aria-expanded={open}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="font-extrabold tracking-tight">{faq.q}</div>
          </div>
          <div
            className={cn(
              "mt-1 h-7 w-7 flex items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-transform",
              open && "rotate-45 border-neon-cyan/30"
            )}
            aria-hidden="true"
          >
            <span className="text-white/80">+</span>
          </div>
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <div className="px-5 pb-5 text-sm sm:text-base text-white/70 leading-relaxed">
          {faq.a}
        </div>
      </motion.div>
    </GlassCard>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  return (
    <section id="faq" className="pt-14 sm:pt-20">
      <Container>
        <SectionHeading title="FAQ" />
        <div className="mt-8 grid grid-cols-1 gap-3">
          {faqs.map((faq, idx) => (
            <Reveal key={faq.q} delayMs={idx * 60}>
              <FaqItem
                faq={faq}
                open={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

