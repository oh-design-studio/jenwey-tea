import React from "react";
import { Navbar } from "@/components/navbar";
import { PageWrapper } from "@/components/page-wrapper";
import { FooterSection } from "@/components/sections/FooterSection";
import { FloatingActionButtons } from "@/components/floating-action-buttons";

export interface LegalSectionItem {
  id: string;
  heading: string;
  content: React.ReactNode;
}

interface LegalPageShellProps {
  eyebrow?: string;
  titlePrimary: string;
  titleItalic: string;
  subtitle: string;
  sections: LegalSectionItem[];
}

/** Shared editorial hero and two-column horizontal-ruled layout for legal and policy routes. */
export function LegalPageShell({
  eyebrow = "Niro Chocolate",
  titlePrimary,
  titleItalic,
  subtitle,
  sections,
}: LegalPageShellProps) {
  return (
    <div className="min-h-screen bg-[#131313] text-[#f5f5f5] flex flex-col selection:bg-amber-900/40 selection:text-amber-100">
      <Navbar />

      <main className="flex-1 flex flex-col">
        {/* Dark Editorial Hero */}
        <section className="relative w-full h-[calc(100dvh-88px)] min-h-[480px] sm:min-h-[560px] md:min-h-[620px] max-h-[900px] bg-[#181818] text-white flex flex-col items-center justify-center overflow-hidden">
          <PageWrapper className="flex flex-col items-center justify-center text-center px-5 sm:px-6 pb-8 sm:pb-0 select-none">
            <p className="font-serif text-base sm:text-lg md:text-xl lg:text-[22px] text-white/95 font-normal tracking-wide mb-3.5 sm:mb-6">
              {eyebrow}
            </p>

            <h1 className="font-serif text-[36px] sm:text-[64px] md:text-[82px] lg:text-[98px] xl:text-[110px] font-normal tracking-[0.05em] uppercase text-white leading-[1.06] mb-4 sm:mb-6">
              {titlePrimary} <span className="italic">{titleItalic}</span>
            </h1>

            <p className="font-mulish text-[13px] sm:text-sm md:text-[14px] text-[#888888] font-light leading-relaxed max-w-[320px] sm:max-w-xl">
              {subtitle}
            </p>
          </PageWrapper>
        </section>

        {/* Two-Column Ruled Policy Sections on #F6F4EF */}
        <section className="relative z-20 w-full flex-1 bg-[#F6F4EF] text-neutral-900 py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="w-full max-w-[1440px] mx-auto border-y border-neutral-300 divide-y divide-neutral-300">
            {sections.map((section) => (
              <div
                key={section.id}
                id={section.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10 lg:gap-14 py-7 sm:py-9 lg:py-10 items-start"
              >
                <div className="md:col-span-4 lg:col-span-4">
                  <h2 className="font-serif text-xl sm:text-2xl lg:text-[25px] font-normal text-neutral-900 leading-[1.28]">
                    {section.heading}
                  </h2>
                </div>
                <div className="md:col-span-8 lg:col-span-8 font-mulish text-[13.5px] sm:text-sm text-neutral-700 leading-[1.75] space-y-3">
                  {section.content}
                </div>
              </div>
            ))}
          </div>
        </section>

        <FooterSection showTestimonials={false} showSeal={false} />
      </main>

      <FloatingActionButtons />
    </div>
  );
}
