"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteChrome } from "@/components/nav/SiteChrome";
import { DesertFamilyRest } from "@/components/desert/DesertFamilyRest";
import { KineticType } from "./KineticType";
import { products, regionsLine } from "@/lib/content";
import { usePrefersReducedMotion } from "@/lib/motion";
import { publicPath } from "@/lib/paths";

const DuneScene = dynamic(
  () => import("./DuneScene").then((m) => m.DuneScene),
  {
    ssr: false,
    loading: () => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={publicPath("/media/dunes.jpg")}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
      />
    ),
  },
);

export function Concept2c() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".c2c-chapter", {
        y: 32,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        scrollTrigger: { trigger: ".c2c-story", start: "top 75%" },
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
    <div ref={root} className="c2c-root bg-[#ead7bc] text-[#2a1c12]">
      <SiteChrome tone="dawn" active="02c" />

      <section className="c2c-hero-pin relative h-[240vh]">
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <DuneScene />
          <div className="absolute inset-0 z-[1] bg-gradient-to-t from-[#ead7bc]/85 via-[#ead7bc]/15 to-transparent" />
          <KineticType />
        </div>
      </section>

      <section className="c2c-story border-t border-[#8a5a32]/35 px-5 py-28 md:px-12">
        <div className="grid gap-16 md:grid-cols-[0.4fr_0.6fr]">
          <p className="c2c-chapter font-mono text-[11px] uppercase tracking-[0.32em] text-[#8a4b1e]">
            First light
          </p>
          <div className="space-y-16">
            <article className="c2c-chapter">
              <h2 className="font-news text-4xl md:text-5xl">Sand is the ground, not a filter</h2>
              <p className="mt-4 max-w-md text-[#2a1c12]/70">
                The dune is a Poly Haven sand mesh, displaced in the vertex
                shader — not a stock overlay. Type moves in Arabic and English
                because the books do.
              </p>
            </article>
            <article className="c2c-chapter">
              <h2 className="font-news text-4xl md:text-5xl">UAE · Qatar · India · GCC</h2>
              <p className="mt-4 max-w-md text-[#2a1c12]/70">
                {regionsLine} Partners named on the public site: AWS, Azure, GCP,
                Microsoft 365. Separately registered firms are not presented as
                one group.
              </p>
            </article>
            {products.map((p) => (
              <article key={p.id} className="c2c-chapter">
                <h2 className="font-news text-4xl md:text-5xl">{p.name}</h2>
                <p className="mt-4 max-w-md text-[#2a1c12]/70">{p.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DesertFamilyRest skin="dawn" concept="desert-dawn" path="/concept-2c/" />
    </div>
  );
}
