"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteChrome } from "@/components/nav/SiteChrome";
import { VideoLoop } from "@/components/media/VideoLoop";
import { DataLines } from "./DataLines";
import { DesertFamilyRest } from "@/components/desert/DesertFamilyRest";
import { heroCopy, products, regionsLine } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/motion";

export function Concept2() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.to(".c2-dunes", {
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: ".c2-hero-pin",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".c2-skyline", {
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".c2-hero-pin",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".c2-chapter", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        scrollTrigger: {
          trigger: ".c2-story",
          start: "top 75%",
        },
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
    <div ref={root} className="c2-root bg-[#140e09] text-[#f3e6d0]">
      <SiteChrome tone="sand" active="02" />

      <section className="c2-hero-pin relative h-[220vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <VideoLoop
            stem="/media/dunes"
            hasWebm
            className="c2-dunes absolute inset-0 h-full w-full object-cover"
          />
          <VideoLoop
            stem="/media/dubai-downtown"
            hasWebm
            className="c2-skyline absolute inset-0 h-full w-full object-cover opacity-0"
          />
          <div className="absolute inset-0 bg-[#140e09]/35" />
          <DataLines />
          <div className="relative z-10 flex h-full flex-col justify-end px-5 pb-16 md:px-12">
            <p className="font-arabic text-xl text-[#e8c48a] md:text-2xl">
              {heroCopy.c2.kicker}
            </p>
            <h1 className="mt-4 max-w-[16ch] font-news text-[13vw] leading-[0.9] text-[#f8ecd8] md:text-[6.5rem]">
              {heroCopy.c2.title}
            </h1>
            <p className="mt-6 max-w-lg text-[16px] leading-7 text-[#f3e6d0]/80">
              {heroCopy.c2.body}
            </p>
          </div>
        </div>
      </section>

      <section className="c2-story border-t border-[#c47b3a]/30 px-5 py-28 md:px-12">
        <div className="grid gap-16 md:grid-cols-[0.4fr_0.6fr]">
          <p className="c2-chapter font-mono text-[11px] uppercase tracking-[0.32em] text-[#c47b3a]">
            The story
          </p>
          <div className="space-y-16">
            <article className="c2-chapter">
              <h2 className="font-news text-4xl md:text-5xl">Across the Gulf</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">{regionsLine}</p>
            </article>
            <article className="c2-chapter">
              <h2 className="font-news text-4xl md:text-5xl">Arabic on the ledger</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">
                Dubai Odoo packages include a bilingual interface and Arabic
                report templates. The books have to read in the language the
                auditor uses.
              </p>
            </article>
            {products.map((p) => (
              <article key={p.id} className="c2-chapter">
                <h2 className="font-news text-4xl md:text-5xl">{p.name}</h2>
                <p className="mt-4 max-w-md text-[#f3e6d0]/70">{p.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DesertFamilyRest skin="film" concept="desert-futurism" path="/concept-2/" />
    </div>
  );
}
