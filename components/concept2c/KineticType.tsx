"use client";

import { heroCopy } from "@/lib/content";
import { usePrefersReducedMotion, useScrollProgress } from "@/lib/motion";

const pairs = [
  { ar: "من الرمال إلى الدفاتر", en: "From the sand to the ledger." },
  { ar: "كتب ثنائية اللغة", en: "Bilingual books." },
  { ar: "عبر الخليج", en: "Across the Gulf." },
];

export function KineticType() {
  const reduced = usePrefersReducedMotion();
  const progress = useScrollProgress(".c2c-hero-pin");
  const idx = Math.min(pairs.length - 1, Math.floor(progress * pairs.length));
  const pair = pairs[idx];
  const shift = reduced ? 0 : (progress * pairs.length - idx) * 28;

  return (
    <div className="relative z-20 flex h-full flex-col justify-end px-5 pb-16 md:px-12">
      <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#8a4b1e]">
        02c · Desert Futurism · dawn
      </p>
      <p
        className="mt-5 font-arabic text-2xl text-[#6b3414] md:text-4xl"
        dir="rtl"
        lang="ar"
        style={{
          transform: reduced ? undefined : `translate3d(${shift}px,0,0)`,
        }}
      >
        {reduced ? heroCopy.c2c.kicker : pair.ar}
      </p>
      <h1
        className="mt-3 max-w-[16ch] font-news text-[12vw] leading-[0.9] text-[#1e140e] md:text-[6.2rem]"
        style={{
          transform: reduced ? undefined : `translate3d(${-shift}px,0,0)`,
        }}
      >
        {reduced ? heroCopy.c2c.title : pair.en}
      </h1>
      <p className="mt-8 max-w-lg text-[16px] leading-7 text-[#2a1c12]/80">
        {heroCopy.c2c.body}
      </p>
    </div>
  );
}
