"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Lenis from "lenis";
import { SiteChrome } from "@/components/nav/SiteChrome";
import { PublicImg } from "@/components/media/PublicImg";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import {
  clientNote,
  heroCopy,
  industries,
  offices,
  partners,
  process,
  products,
  regionsLine,
  services,
  stats,
} from "@/lib/content";
import { usePrefersReducedMotion, useScrollProgress } from "@/lib/motion";

function ProductRail() {
  const wrap = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();
  const progress = useScrollProgress("#c3-pin");

  const x = reduced ? 0 : -progress * 70;

  return (
    <section id="c3-pin" className="relative h-[280vh]">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden">
        <p className="px-5 font-mono text-[11px] uppercase tracking-[0.3em] text-neutral-500 md:px-12">
          Pinned product frames · public copy only
        </p>
        <div
          ref={wrap}
          className="mt-8 flex gap-8 px-5 will-change-transform md:px-12"
          style={{ transform: `translate3d(${x}%,0,0)` }}
        >
          {products.map((p) => (
            <article
              key={p.id}
              className="w-[88vw] shrink-0 border border-neutral-300 bg-white md:w-[56vw]"
            >
              <div className="aspect-[16/10] overflow-hidden bg-neutral-100">
                <PublicImg src={p.image} alt={p.name} className="h-full w-full object-cover" />
              </div>
              <div className="grid gap-6 p-6 md:grid-cols-[0.9fr_1.1fr] md:p-10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">
                    {p.kicker}
                  </p>
                  <h3 className="mt-2 font-serif text-4xl leading-none">{p.name}</h3>
                  {"href" in p && p.href ? (
                    <a
                      href={p.href}
                      className="mt-3 inline-block text-sm text-[#00adef]"
                    >
                      {p.href.replace("https://", "")}
                    </a>
                  ) : null}
                </div>
                <div>
                  <p className="text-[15px] leading-7 text-neutral-700">{p.summary}</p>
                  <ul className="mt-4 space-y-1 text-sm text-neutral-500">
                    {p.modules.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Concept3() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    });
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, [reduced]);

  return (
    <div className="c3-root bg-[#f4f1ea] text-[#161616]">
      <SiteChrome tone="paper" active="03" />

      <section className="px-5 pb-8 pt-32 md:px-12 md:pt-40">
        <p className="text-[12px] uppercase tracking-[0.28em] text-neutral-500">
          {heroCopy.c3.kicker}
        </p>
        <h1 className="mt-6 font-serif text-[16vw] leading-[0.82] tracking-[-0.04em] md:text-[9rem]">
          Raqam.
          <br />
          Medico.
          <br />
          EduPlus.
        </h1>
        <p className="mt-10 max-w-md text-lg leading-8 text-neutral-600">
          {heroCopy.c3.body}
        </p>
      </section>

      <section className="overflow-hidden border-y border-neutral-300 py-4">
        <p className="c3-marquee whitespace-nowrap font-serif text-5xl md:text-7xl">
          {products.map((p) => p.name).join("  —  ")}  —  {products.map((p) => p.name).join("  —  ")}
        </p>
      </section>

      <ProductRail />

      <section className="px-5 py-24 md:px-12">
        <h2 className="font-serif text-5xl md:text-6xl">The work, listed</h2>
        <ul className="mt-12">
          {services.map((s, i) => (
            <li
              key={s.id}
              className="grid gap-2 border-t border-neutral-300 py-7 last:border-b md:grid-cols-[3rem_0.4fr_0.6fr]"
            >
              <span className="text-sm text-neutral-400">0{i + 1}</span>
              <h3 className="font-serif text-2xl">{s.title}</h3>
              <p className="text-sm leading-6 text-neutral-600">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="px-5 py-24 md:px-12">
        <h2 className="font-serif text-5xl">GCC industries</h2>
        <div className="mt-12 grid gap-px bg-neutral-300 md:grid-cols-2">
          {industries.map((ind) => (
            <article key={ind.name} className="bg-[#f4f1ea] p-6 md:p-8">
              <div className="aspect-[16/7] overflow-hidden">
                <PublicImg src={ind.image} alt="" className="h-full w-full object-cover" />
              </div>
              <h3 className="mt-4 font-serif text-2xl">{ind.name}</h3>
              <p className="mt-1 text-sm text-neutral-600">{ind.note}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-5 py-24 md:px-12">
        <h2 className="font-serif text-5xl">A short process</h2>
        <ol className="mt-12 max-w-2xl space-y-10">
          {process.map((step) => (
            <li key={step.n}>
              <p className="text-[11px] uppercase tracking-[0.25em] text-neutral-500">
                {step.n} {step.title}
              </p>
              <p className="mt-2 font-serif text-2xl leading-snug">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="px-5 py-24 md:px-12">
        <div className="flex flex-wrap gap-x-12 gap-y-8">
          {stats.slice(0, 6).map((s) => (
            <div key={s.label}>
              <div className="font-serif text-5xl">{s.value}</div>
              <div className="mt-1 text-sm text-neutral-500">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-20 max-w-2xl font-serif text-2xl leading-snug text-neutral-700">
          {regionsLine}
        </p>
        <p className="mt-4 text-sm uppercase tracking-[0.22em] text-neutral-500">
          {partners.map((p) => p.name).join(" · ")}
        </p>
        <p className="mt-8 font-serif text-2xl">{clientNote}</p>
      </section>

      <section className="border-t border-neutral-300 px-5 py-28 md:px-12">
        <h2 className="font-serif text-6xl md:text-8xl">Write to us.</h2>
        <p className="mt-6 max-w-md text-neutral-600">
          {offices.map((o) => `${o.city}, ${o.country}`).join(" · ")}
        </p>
        <p className="mt-3 max-w-md text-sm text-neutral-500">
          Enquiry goes to SOD Support. Use the chat button if you would rather
          talk now.
        </p>
        <div className="mt-2 max-w-2xl">
          <EnquiryForm
            tone="paper"
            page={{ concept: "kinetic-minimal", path: "/concept-3/" }}
          />
        </div>
      </section>

      <footer className="border-t border-neutral-300 px-5 py-8 text-[12px] text-neutral-500 md:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between">
          <span>Lenis smooth scroll · Instrument Serif · SOD mark, unaltered</span>
          <span>
            <Link href="/">Index</Link> / <Link href="/concept-1">01</Link> /{" "}
            <Link href="/concept-2">02</Link> /{" "}
            <Link href="/concept-2b">02b</Link> /{" "}
            <Link href="/concept-2c">02c</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
