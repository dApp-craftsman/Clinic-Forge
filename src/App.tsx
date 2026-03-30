import React from "react";
import { BackgroundOrbs } from "@/components/BackgroundOrbs";
import { Header } from "@/components/Header";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { Container } from "@/components/ui/Container";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Problem } from "@/components/sections/Problem";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhatWeSetUp } from "@/components/sections/WhatWeSetUp";
import { WhoThisIsFor } from "@/components/sections/WhoThisIsFor";
import { WhyFlowForge } from "@/components/sections/WhyFlowForge";
import { ExpectedOutcomes } from "@/components/sections/ExpectedOutcomes";
import { EngagementModel } from "@/components/sections/EngagementModel";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function App() {
  return (
    <div className="min-h-screen bg-[#05070b] text-white relative overflow-hidden">
      <BackgroundOrbs />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[#05070b] focus:border focus:border-white/15 rounded-xl px-4 py-2"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="relative">
        <Hero />
        <TrustStrip />
        <Problem />
        <HowItWorks />
        <WhatWeSetUp />
        <WhoThisIsFor />
        <WhyFlowForge />
        <ExpectedOutcomes />
        <EngagementModel />
        <FAQ />
        <FinalCTA />
      </main>

      <footer className="border-t border-white/5 py-10">
        <Container>
          <div className="text-sm text-white/60">
            © {new Date().getFullYear()} Clinic Forge
          </div>
        </Container>
      </footer>

      <MobileCtaBar />
      <div aria-hidden="true" className="h-[96px] sm:h-0" />
    </div>
  );
}

