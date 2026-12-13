import React from "react";
import { PageWrapper } from "@/components/page-wrapper";

export function ContactHero() {
  return (
    <section className="relative w-full h-[calc(100dvh-88px)] min-h-[480px] sm:min-h-[560px] md:min-h-[620px] max-h-[900px] bg-[#181818] text-white flex flex-col items-center justify-center overflow-hidden">
      <PageWrapper className="flex flex-col items-center justify-center text-center px-5 sm:px-6 pb-8 sm:pb-0 select-none">
        {/* Eyebrow */}
        <p className="font-serif text-base sm:text-lg md:text-xl lg:text-[22px] text-white/95 font-normal tracking-wide mb-3.5 sm:mb-6">
          Hello
        </p>

        {/* Main Headline */}
        <h1 className="font-serif text-[40px] sm:text-[72px] md:text-[88px] lg:text-[104px] xl:text-[116px] font-normal tracking-[0.05em] uppercase text-white leading-[1.06] mb-4 sm:mb-7">
          CONTACT <span className="italic">US</span>
        </h1>

        {/* Supporting Subtitle */}
        <p className="font-mulish text-[13px] sm:text-sm md:text-[14px] text-[#888888] font-light leading-relaxed max-w-[310px] sm:max-w-lg">
          Our tea consultants are available around the clock. Unsure which
          blend suits you? Call us. We love to talk about tea.
        </p>
      </PageWrapper>
    </section>
  );
}
