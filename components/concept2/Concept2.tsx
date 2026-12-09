"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SiteChrome } from "@/components/nav/SiteChrome";
import { VideoLoop } from "@/components/media/VideoLoop";
import { PublicImg } from "@/components/media/PublicImg";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import { DataLines } from "./DataLines";
import {
  brand,
  clients,
  heroCopy,
  industries,
  offices,
  process,
  products,
  services,
  stats,
  threeProServices,
} from "@/lib/content";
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
      <SiteChrome tone="sand" active="2" />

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
              <h2 className="font-news text-4xl md:text-5xl">Meydan, 6th floor</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">
                SOD Infotech’s Dubai office is at Meydan Grandstand, Nad Al Sheba
                — not a virtual brass plate. Odoo work from this desk includes
                FTA VAT, DLD and Dubai Trade connectors.
              </p>
            </article>
            <article className="c2-chapter">
              <h2 className="font-news text-4xl md:text-5xl">A sister firm in Doha</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">
                3PRO Technologies W.L.L. (3pro.cloud) runs infrastructure,
                automation and digitisation in Qatar. Their managed desk already
                covers 2,500+ users a month.
              </p>
            </article>
            <article className="c2-chapter">
              <h2 className="font-news text-4xl md:text-5xl">Arabic on the ledger</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">
                Dubai Odoo packages include a bilingual interface and Arabic
                report templates. The books have to read in the language the
                auditor uses.
              </p>
            </article>
            <article className="c2-chapter">
              <h2 className="font-news text-4xl md:text-5xl">SOD Raqam, live in Qatar</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">
                SOD’s own cloud ERP, v1.0.0 — dashboards, master data,
                multi-domain. Running for clients in Qatar, including a 3PRO
                instance. Login at erp.sodraqam.com. Raqam Go, the ESS app, is
                still in design.
              </p>
            </article>
            <article className="c2-chapter">
              <h2 className="font-news text-4xl md:text-5xl">Expert Medico</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">
                SOD’s own clinic and hospital stack: EM-Clinic, EM-HIMS, EM-Lab,
                EM-Pharma, telemedicine and EMR. Cloud or on-premise, as written
                on sodinfotech.com.
              </p>
            </article>
            <article className="c2-chapter">
              <h2 className="font-news text-4xl md:text-5xl">SOD EduPlus</h2>
              <p className="mt-4 max-w-md text-[#f3e6d0]/70">
                SOD’s school ERP, built on Odoo, for multi-campus schools:
                admissions, academics, fees and finance, HR and payroll, plus a
                parent and staff app. A kindergarten edition is in progress.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="relative border-t border-[#c47b3a]/30">
        <div className="absolute inset-0 opacity-20">
          <VideoLoop
            stem="/media/desert-camels"
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative px-5 py-24 md:px-12">
          <h2 className="font-news text-5xl text-[#f8ecd8] md:text-7xl">
            What we take on
          </h2>
          <ul className="mt-16 divide-y divide-[#c47b3a]/25">
            {services.map((s) => (
              <li key={s.id} className="grid gap-3 py-8 md:grid-cols-[0.35fr_0.65fr]">
                <h3 className="font-news text-2xl text-[#e8c48a]">{s.title}</h3>
                <p className="text-sm leading-6 text-[#f3e6d0]/70">{s.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[#c47b3a]/30 px-5 py-24 md:px-12">
        <h2 className="font-news text-5xl md:text-6xl">Products on the floor</h2>
        <div className="mt-16 space-y-20">
          {products.map((p) => (
            <article key={p.id} className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center">
              <div className="overflow-hidden border border-[#c47b3a]/40">
                <PublicImg src={p.image} alt={p.name} className="aspect-[16/10] w-full object-cover" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#c47b3a]">
                  {p.kicker}
                </p>
                <h3 className="mt-3 font-news text-4xl">{p.name}</h3>
                <p className="mt-4 max-w-md text-[15px] leading-7 text-[#f3e6d0]/70">
                  {p.summary}
                </p>
                {"href" in p && p.href ? (
                  <a
                    href={p.href}
                    className="mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.22em] text-[#e8c48a]"
                  >
                    {p.href.replace("https://", "")} →
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="c2-film-wrap overflow-hidden border-t border-[#c47b3a]/30 py-20">
        <h2 className="px-5 font-news text-4xl md:px-12 md:text-5xl">
          Sectors already on the Dubai page
        </h2>
        <div className="c2-film mt-12 flex gap-4 px-5 md:px-12">
          {industries.map((ind) => (
            <figure key={ind.name} className="w-[70vw] shrink-0 md:w-[28vw]">
              <div className="aspect-[4/5] overflow-hidden">
                <PublicImg src={ind.image} alt="" className="h-full w-full object-cover" />
              </div>
              <figcaption className="mt-3 font-news text-xl">{ind.name}</figcaption>
              <p className="mt-1 text-sm text-[#f3e6d0]/60">{ind.note}</p>
            </figure>
          ))}
        </div>
      </section>

      <section className="border-t border-[#c47b3a]/30 px-5 py-24 md:px-12">
        <h2 className="font-news text-5xl">3PRO, Doha</h2>
        <p className="mt-4 max-w-lg text-[#f3e6d0]/70">
          {brand.threePro.tagline} Infrastructure first, then the rest of the
          stack. {brand.threePro.email}
        </p>
        <ul className="mt-12 grid gap-10 md:grid-cols-2">
          {threeProServices.map((s) => (
            <li key={s.title}>
              <h3 className="font-news text-2xl text-[#e8c48a]">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-[#f3e6d0]/65">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-[#c47b3a]/30 px-5 py-24 md:px-12">
        <h2 className="font-news text-5xl">The job, in order</h2>
        <ol className="mt-12 space-y-8">
          {process.map((step) => (
            <li key={step.n} className="flex gap-6">
              <span className="font-mono text-[#c47b3a]">{step.n}</span>
              <div>
                <h3 className="font-news text-2xl">{step.title}</h3>
                <p className="mt-1 text-sm text-[#f3e6d0]/65">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-t border-[#c47b3a]/30 px-5 py-24 md:px-12">
        <div className="grid gap-8 md:grid-cols-4">
          {stats.slice(0, 4).map((s) => (
            <div key={s.label}>
              <div className="font-news text-5xl text-[#e8c48a]">{s.value}</div>
              <div className="mt-2 text-sm text-[#f3e6d0]/60">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="mt-16 font-mono text-[11px] uppercase tracking-[0.28em] text-[#c47b3a]">
          Clients as named on sodinfotech.com/clients
        </p>
        <p className="mt-4 max-w-3xl font-news text-2xl leading-snug text-[#f3e6d0]/80">
          {clients.join(" · ")}
        </p>
      </section>

      <section className="relative overflow-hidden border-t border-[#c47b3a]/30">
        <VideoLoop
          stem="/media/dubai-skyline"
          hasWebm
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
        <div className="relative px-5 py-32 md:px-12">
          <h2 className="max-w-[12ch] font-news text-6xl text-[#f8ecd8] md:text-8xl">
            Nad Al Sheba.
          </h2>
          <p className="mt-6 max-w-md">{offices[0].address}</p>
          <p className="mt-3 max-w-md text-sm text-[#f3e6d0]/65">
            Enquiry goes to SOD Support. Use the chat button if you would rather
            talk now.
          </p>
          <div className="mt-4 max-w-2xl">
            <EnquiryForm
              tone="sand"
              page={{ concept: "desert-futurism", path: "/concept-2/" }}
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-[#c47b3a]/30 px-5 py-10 text-[12px] text-[#f3e6d0]/45 md:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:justify-between">
          <span>
            Footage: Mixkit & Pexels · HDRI: Poly Haven · Type: Newsreader + IBM
            Plex Sans Arabic
          </span>
          <span>
            <Link href="/">Index</Link> / <Link href="/concept-1">01</Link> /{" "}
            <Link href="/concept-3">03</Link>
          </span>
        </div>
      </footer>
    </div>
  );
}
