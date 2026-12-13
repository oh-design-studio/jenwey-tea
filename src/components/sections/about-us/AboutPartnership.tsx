import React from "react";

const PARTNERSHIP_HIGHLIGHTS = [
  {
    value: "48 Hours",
    label: "Review & Response",
  },
  {
    value: "Boston · Las Vegas",
    label: "Head Offices",
  },
  {
    value: "Private Account",
    label: "Wholesale Access",
  },
];

export function AboutPartnership() {
  return (
    <section className="relative z-30 w-full min-h-[calc(100dvh-88px)] lg:h-[calc(100dvh-88px)] lg:min-h-[620px] lg:max-h-[900px] bg-[#f6f4ef] text-neutral-900 flex items-center pt-14 pb-20 sm:py-24 lg:py-0 px-5 sm:px-6 lg:px-12 xl:px-16">
      <div className="w-full max-w-[1500px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-16 items-start">
        {/* Left Column: Editorial Heading */}
        <div className="lg:col-span-5 flex flex-col items-start">
          <p className="font-mulish text-[11px] uppercase tracking-[0.25em] text-neutral-500 font-semibold mb-3 sm:mb-4">
            BY INVITATION
          </p>
          <h2 className="font-serif text-[28px] sm:text-4xl lg:text-[42px] xl:text-[46px] font-normal leading-[1.14] sm:leading-[1.12] tracking-wide text-neutral-900">
            A Partnership Crafted
            <br />
            for <span className="italic">Hospitality</span>
          </h2>
          <div className="w-12 h-[1px] bg-neutral-300 mt-5 sm:mt-8" />
        </div>

        {/* Right Column: Lead Statement & Highlights */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <p className="font-serif text-[17px] sm:text-xl md:text-[22px] lg:text-[24px] font-normal leading-[1.52] sm:leading-[1.55] text-neutral-900 max-w-2xl">
            Partnership with Jenwey is by invitation. Share your property
            details through the form, or write to{" "}
            <a
              href="mailto:info@jenweytea.com"
              className="underline decoration-neutral-400/70 underline-offset-4 hover:decoration-neutral-900 transition-colors"
            >
              info@jenweytea.com
            </a>
            . Our team reviews every request within 48 hours and welcomes
            approved partners into a private wholesale account.
          </p>

          {/* Hairline-divided meta row */}
          <div className="w-full grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-8 mt-8 sm:mt-12 pt-6 sm:pt-8 border-t border-neutral-300/80">
            {PARTNERSHIP_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="flex flex-col items-start">
                <p className="font-serif text-base sm:text-xl text-neutral-900 font-normal">
                  {item.value}
                </p>
                <p className="font-mulish text-[10.5px] sm:text-[11px] uppercase tracking-[0.18em] text-neutral-500 mt-0.5 sm:mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
