"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { SiteChrome } from "@/components/nav/SiteChrome";
import { VideoLoop } from "@/components/media/VideoLoop";
import { PublicImg } from "@/components/media/PublicImg";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { publicPath } from "@/lib/paths";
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
  brand,
} from "@/lib/content";

const LatticeScene = dynamic(
  () => import("./LatticeScene").then((m) => m.LatticeScene),
  {
    ssr: false,
    loading: () => (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={publicPath("/media/server-room.jpg")}
        alt=""
        className="h-full w-full object-cover"
      />
    ),
  },
);

export function Concept1() {
  return (
    <div className="c1-root bg-[#07090b] text-[#d7dde3]">
      <SiteChrome tone="dark" active="01" />

      <section className="relative min-h-[100svh] md:grid md:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <div className="relative z-10 flex flex-col justify-end px-5 pb-12 pt-28 md:px-10 md:pb-16">
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[#00adef]">
            {heroCopy.c1.kicker}
          </p>
          <h1 className="mt-6 max-w-[14ch] font-clash text-[14vw] leading-[0.86] tracking-[-0.05em] text-white md:text-[5.6rem]">
            {heroCopy.c1.title}
          </h1>
          <p className="mt-8 max-w-md text-[15px] leading-7 text-white/70">
            {heroCopy.c1.body}
          </p>
          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
            <span>SOD Raqam</span>
            <span>Expert Medico</span>
            <span>SOD EduPlus</span>
            <span>Odoo partner</span>
          </div>
        </div>
        <div className="relative h-[70vh] md:h-auto">
          <LatticeScene />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#07090b] to-transparent md:hidden" />
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-20 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
          From the live sites
        </p>
        <div className="mt-8 grid grid-cols-2 gap-px bg-white/10 md:grid-cols-4">
          {stats.slice(0, 8).map((s) => (
            <div key={s.label} className="bg-[#07090b] px-4 py-8 md:px-6">
              <div className="font-clash text-4xl text-white md:text-5xl">
                {s.value}
              </div>
              <div className="mt-3 max-w-[12ch] text-sm text-white/55">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="relative border-t border-white/10">
        <div className="pointer-events-none absolute inset-0 opacity-25">
          <VideoLoop
            stem="/media/server-room"
            hasWebm
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative px-5 py-24 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-clash text-5xl text-white md:text-7xl">
              The stack
            </h2>
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.3em] text-white/40 md:block">
              not a menu of icons
            </span>
          </div>
          <ul className="mt-16 divide-y divide-white/10 border-y border-white/10">
            {services.map((s, i) => (
              <li
                key={s.id}
                className="group grid gap-3 py-8 md:grid-cols-[4rem_minmax(0,0.4fr)_minmax(0,0.6fr)] md:items-baseline"
              >
                <span className="font-mono text-[11px] text-[#00adef]">
                  0{i + 1}
                </span>
                <h3 className="font-clash text-2xl text-white md:text-3xl">
                  {s.title}
                </h3>
                <p className="max-w-xl text-sm leading-6 text-white/60">
                  {s.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-24 md:px-10">
        <h2 className="font-clash text-5xl text-white md:text-7xl">
          In production
        </h2>
        <div className="mt-16 space-y-24">
          {products.map((p, i) => (
            <article
              key={p.id}
              className={`grid gap-10 md:grid-cols-2 md:items-center ${i % 2 ? "md:[&>div:first-child]:order-2" : ""}`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <PublicImg
                  src={p.image}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#00adef]">
                  {p.kicker}
                </p>
                <h3 className="mt-3 font-clash text-4xl text-white">
                  {p.name}
                </h3>
                <p className="mt-5 max-w-md text-[15px] leading-7 text-white/65">
                  {p.summary}
                </p>
                <ul className="mt-6 space-y-1 font-mono text-[12px] text-white/45">
                  {p.modules.map((m) => (
                    <li key={m}>— {m}</li>
                  ))}
                </ul>
                {"href" in p && p.href ? (
                  <a
                    href={p.href}
                    className="mt-5 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#00adef]"
                  >
                    {p.href.replace("https://", "")} →
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 px-5 py-24 md:px-10">
        <h2 className="font-clash text-5xl text-white md:text-6xl">
          GCC desks
        </h2>
        <ol className="mt-12 columns-1 gap-12 sm:columns-2">
          {industries.map((ind) => (
            <li key={ind.name} className="mb-8 break-inside-avoid">
              <p className="font-clash text-2xl text-white">{ind.name}</p>
              <p className="mt-2 max-w-sm text-sm text-white/55">{ind.note}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-white/10 px-5 py-24 md:px-10">
        <h2 className="font-clash text-5xl text-white">How a job actually runs</h2>
        <ol className="mt-14">
          {process.map((step) => (
            <li
              key={step.n}
              className="grid grid-cols-[4rem_1fr] gap-6 border-t border-white/10 py-8 last:border-b"
            >
              <span className="font-mono text-sm text-white/35">{step.n}</span>
              <div>
                <h3 className="font-clash text-2xl text-white">{step.title}</h3>
                <p className="mt-2 max-w-lg text-sm leading-6 text-white/55">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-white/10 px-5 py-24 md:px-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white/40">
          Sectors served
        </p>
        <h2 className="mt-4 font-clash text-5xl text-white">The work, by industry</h2>
        <p className="mt-6 max-w-xl text-white/60">{regionsLine}</p>
        <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-white/40">
          {partners.map((p) => p.name).join(" · ")}
        </p>
        <p className="mt-10 font-clash text-2xl text-[#00adef]">{clientNote}</p>
      </section>

      <section className="relative overflow-hidden border-t border-white/10">
        <VideoLoop
          stem="/media/office"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="relative px-5 py-28 md:px-10">
          <h2 className="max-w-[16ch] font-clash text-5xl text-white md:text-7xl">
            Write to us.
          </h2>
          <p className="mt-6 max-w-md text-white/65">
            {offices.map((o) => `${o.city}, ${o.country}`).join(" · ")}
          </p>
          <p className="mt-3 max-w-md text-sm text-white/50">
            Enquiry goes to SOD Support. Use the chat button if you would rather
            talk now.
          </p>
          <div className="mt-4 max-w-2xl">
            <EnquiryForm
              tone="dark"
              page={{ concept: "digital-core", path: "/concept-1/" }}
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 md:px-10">
        <div className="flex flex-col gap-4 md:flex-row md:justify-between">
          <span>
            {brand.name} · {regionsLine}
          </span>
          <span>
            <Link href="/">Index</Link>
            {" / "}
            <Link href="/concept-2">02</Link>
            {" / "}
            <Link href="/concept-2b">02b</Link>
            {" / "}
            <Link href="/concept-2c">02c</Link>
            {" / "}
            <Link href="/concept-3">03</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
