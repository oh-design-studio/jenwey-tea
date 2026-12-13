import React from "react";
import Image from "next/image";

export function PremiumFarmersBanner() {
  return (
    <section className="relative z-30 w-full h-[420px] sm:h-[520px] md:h-[600px] lg:h-[660px] overflow-hidden bg-[#1a241b]">
      <Image
        src="/images/about-us/premium-quality-farmers.webp"
        alt="Tea farmers harvesting tea leaves in a plantation"
        fill
        sizes="100vw"
        className="object-cover object-[42%_center] sm:object-center"
      />
      <div className="absolute inset-0 bg-black/35" />

      <div className="relative z-10 w-full h-full flex items-center justify-center text-center px-4 select-none">
        <h2 className="font-serif text-[32px] sm:text-[64px] md:text-[80px] lg:text-[96px] xl:text-[108px] font-normal tracking-[0.05em] uppercase text-white leading-[1.1] sm:leading-[1.06] drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)]">
          PREMIUM
          <br />
          QUALITY <span className="italic">FARMERS</span>
        </h2>
      </div>
    </section>
  );
}
