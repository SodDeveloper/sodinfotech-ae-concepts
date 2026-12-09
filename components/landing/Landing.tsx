"use client";

import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { VideoLoop } from "@/components/media/VideoLoop";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { brand, concepts, heroCopy, offices, regionsLine } from "@/lib/content";

export function Landing() {
  return (
    <div className="bg-[#0b0c0e] text-white">
      <header className="flex items-center justify-between px-5 py-5 md:px-8">
        <Logo variant="wordmark" className="h-8 w-auto" />
        <p className="text-[11px] uppercase tracking-[0.28em] text-white/50">
          {brand.domain} · concepts
        </p>
      </header>

      <section className="grid min-h-[70svh] items-end gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_0.9fr] md:px-8">
        <h1 className="max-w-[12ch] font-clash text-[14vw] leading-[0.86] tracking-[-0.05em] md:text-[6.8rem]">
          {heroCopy.landing.title}
        </h1>
        <p className="max-w-md self-end pb-2 text-[16px] leading-7 text-white/65">
          {heroCopy.landing.body}
        </p>
      </section>

      <div className="border-t border-white/10">
        {concepts.map((c) => (
          <Link
            key={c.href}
            href={c.href}
            className="group grid border-b border-white/10 md:grid-cols-[8rem_1fr_1.1fr]"
          >
            <div className="flex items-start px-5 py-8 font-mono text-sm text-[#00adef] md:px-8">
              {c.n}
            </div>
            <div className="px-5 py-8 md:px-0 md:py-10">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/35">
                {c.family === "desert" ? "Desert Futurism family" : "Standalone"}
              </p>
              <h2 className="mt-2 font-clash text-4xl md:text-6xl">{c.title}</h2>
              <p className="mt-4 max-w-sm text-sm leading-6 text-white/60">
                {c.lede}
              </p>
              <span className="mt-6 inline-block text-[12px] uppercase tracking-[0.25em] text-white/40 group-hover:text-[#00adef]">
                Open the homepage →
              </span>
            </div>
            <div className="relative h-56 overflow-hidden md:h-auto">
              <VideoLoop
                stem={c.video}
                poster={c.poster}
                hasWebm={c.hasWebm}
                className="h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
              />
            </div>
          </Link>
        ))}
      </div>

      <section className="border-t border-white/10 px-5 py-16 md:px-8">
        <h2 className="font-clash text-4xl md:text-5xl">Write to us.</h2>
        <p className="mt-4 max-w-md text-sm text-white/55">{regionsLine}</p>
        <p className="mt-2 max-w-md text-sm text-white/55">
          Enquiry goes to SOD Support. Use the chat button if you would rather
          talk now.
        </p>
        <div className="max-w-2xl">
          <EnquiryForm tone="dark" page={{ concept: "index", path: "/" }} />
        </div>
      </section>

      <footer className="grid gap-6 px-5 py-12 text-sm text-white/50 md:grid-cols-3 md:px-8">
        {offices.map((o) => (
          <div key={o.city}>
            <p className="font-clash text-xl text-white">{o.city}</p>
            <p className="mt-2 max-w-xs text-[13px] leading-5">{o.country}</p>
          </div>
        ))}
      </footer>
    </div>
  );
}
