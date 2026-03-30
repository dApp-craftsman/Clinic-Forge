import React from "react";
import { Button } from "@/components/ui/Button";

export function MobileCtaBar() {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 px-4 sm:hidden">
      <div className="pointer-events-auto mx-auto max-w-xl rounded-2xl border border-white/10 bg-[#05070b]/70 backdrop-blur-xl shadow-[0_20px_70px_rgba(0,0,0,.55)]">
        <div className="flex items-center justify-between gap-3 p-3">
          <div className="min-w-0">
            <div className="text-[12px] font-semibold tracking-wide text-white/70">
              Free audit call
            </div>
            <div className="truncate text-sm font-extrabold">
              Spot your enquiry conversion leak
            </div>
          </div>
          <Button href="#contact" variant="primary" size="md" className="px-4">
            Book a Free Audit Call
          </Button>
        </div>
      </div>
    </div>
  );
}

