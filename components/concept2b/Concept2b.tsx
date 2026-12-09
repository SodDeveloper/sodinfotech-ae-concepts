"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteChrome } from "@/components/nav/SiteChrome";
import { VideoLoop } from "@/components/media/VideoLoop";
import { DesertFamilyRest } from "@/components/desert/DesertFamilyRest";
import { heroCopy, products, regionsLine } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/motion";
import { publicPath } from "@/lib/paths";

const SkylineWebGL = dynamic(
  () => import("./SkylineWebGL").then((m) => m.SkylineWebGL),
  { ssr: false },
);

export function Concept2b() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".c2b-chapter", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        scrollTrigger: { trigger: ".c2b-story", start: "top 75%" },
      });
      gsap.to(".c2-film", {
        xPercent: -40,
        ease: "none",
        scrollTrigger: {
          trigger: ".c2-film-wrap",
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }, root);
    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={root} className="c2b-root bg-[#07060a] text-[#f2e6d4]">
      <SiteChrome tone="sand" active="02b" />

      <section className="c2b-hero-pin relative h-[220vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden bg-[#07060a]">
          {reduced ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={publicPath("/media/dubai-downtown.jpg")}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <VideoLoop
              stem="/media/dubai-downtown"
              hasWebm
              className="absolute inset-0 h-full w-full object-cover"
            />
          )}
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#07060a]/85 via-[#07060a]/20 to-transparent" />
          <SkylineWebGL />
          <div className="relative z-20 flex h-full flex-col justify-end px-5 pb-16 md:px-12">
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#e08a3c]">
              02b · Desert Futurism · night
            </p>
            <p className="mt-4 font-arabic text-xl text-[#ffc48a] md:text-2xl">
              {heroCopy.c2b.kicker}
            </p>
            <h1 className="mt-4 max-w-[16ch] font-news text-[13vw] leading-[0.9] text-[#ffe6c4] md:text-[6.5rem]">
              {heroCopy.c2b.title}
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-7 text-[#f2e6d4]/80">
              {heroCopy.c2b.body}
            </p>
          </div>
        </div>
      </section>

      <section className="c2b-story border-t border-[#c47b3a]/40 px-5 py-28 md:px-12">
        <div className="grid gap-16 md:grid-cols-[0.4fr_0.6fr]">
          <p className="c2b-chapter font-mono text-[11px] uppercase tracking-[0.32em] text-[#e08a3c]">
            After dark
          </p>
          <div className="space-y-16">
            <article className="c2b-chapter">
              <h2 className="font-news text-4xl text-[#ffe6c4] md:text-5xl">
                The close does not wait for morning
              </h2>
              <p className="mt-4 max-w-md text-[#f2e6d4]/70">
                FTA filings, DLD contracts, bilingual ledgers. The skyline is a
                ledger of lights — we overlay the data lines, not a stock glow.
              </p>
            </article>
            <article className="c2b-chapter">
              <h2 className="font-news text-4xl text-[#ffe6c4] md:text-5xl">
                UAE · Qatar · India · GCC
              </h2>
              <p className="mt-4 max-w-md text-[#f2e6d4]/70">
                {regionsLine} Work from Dubai, Doha and Kochi desks. The products
                are SOD’s: SOD Raqam, Expert Medico, SOD EduPlus.
              </p>
            </article>
            {products.map((p) => (
              <article key={p.id} className="c2b-chapter">
                <h2 className="font-news text-4xl text-[#ffe6c4] md:text-5xl">
                  {p.name}
                </h2>
                <p className="mt-4 max-w-md text-[#f2e6d4]/70">{p.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DesertFamilyRest skin="night" concept="desert-night" path="/concept-2b/" />
    </div>
  );
}
