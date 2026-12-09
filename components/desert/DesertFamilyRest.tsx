import Link from "next/link";
import { VideoLoop } from "@/components/media/VideoLoop";
import { PublicImg } from "@/components/media/PublicImg";
import { EnquiryForm } from "@/components/enquiry/EnquiryForm";
import {
  brand,
  clientNote,
  concepts,
  industries,
  offices,
  partners,
  process,
  products,
  regionsLine,
  services,
  stats,
} from "@/lib/content";

export type DesertSkin = "film" | "night" | "dawn";

const skins: Record<
  DesertSkin,
  {
    line: string;
    divide: string;
    accent: string;
    heading: string;
    muted: string;
    title: string;
    form: "sand" | "dawn";
    serviceVideo: string;
    ctaVideo: string;
    ctaHasWebm: boolean;
  }
> = {
  film: {
    line: "border-[#c47b3a]/30",
    divide: "divide-[#c47b3a]/30",
    accent: "text-[#c47b3a]",
    heading: "text-[#e8c48a]",
    muted: "text-[#f3e6d0]/70",
    title: "text-[#f8ecd8]",
    form: "sand",
    serviceVideo: "/media/desert-camels",
    ctaVideo: "/media/dubai-skyline",
    ctaHasWebm: true,
  },
  night: {
    line: "border-[#c47b3a]/40",
    divide: "divide-[#c47b3a]/40",
    accent: "text-[#e08a3c]",
    heading: "text-[#ffc48a]",
    muted: "text-[#f2e6d4]/68",
    title: "text-[#ffe6c4]",
    form: "sand",
    serviceVideo: "/media/dubai-skyline",
    ctaVideo: "/media/dubai-downtown",
    ctaHasWebm: true,
  },
  dawn: {
    line: "border-[#8a5a32]/35",
    divide: "divide-[#8a5a32]/35",
    accent: "text-[#8a4b1e]",
    heading: "text-[#6b3414]",
    muted: "text-[#2a1c12]/68",
    title: "text-[#1e140e]",
    form: "dawn",
    serviceVideo: "/media/desert-camels",
    ctaVideo: "/media/dunes",
    ctaHasWebm: true,
  },
};

export function DesertFamilyRest({
  skin,
  concept,
  path,
}: {
  skin: DesertSkin;
  concept: string;
  path: string;
}) {
  const s = skins[skin];
  const others = concepts.filter((c) => c.slug !== concept);

  return (
    <>
      <section className={`relative border-t ${s.line}`}>
        <div className={`absolute inset-0 ${skin === "dawn" ? "opacity-25" : "opacity-20"}`}>
          <VideoLoop
            stem={s.serviceVideo}
            hasWebm={s.serviceVideo !== "/media/desert-camels"}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="relative px-5 py-24 md:px-12">
          <h2 className={`font-news text-5xl md:text-7xl ${s.title}`}>What we take on</h2>
          <ul className={`mt-16 divide-y ${s.divide}`}>
            {services.map((item) => (
              <li key={item.id} className="grid gap-3 py-8 md:grid-cols-[0.35fr_0.65fr]">
                <h3 className={`font-news text-2xl ${s.heading}`}>{item.title}</h3>
                <p className={`text-sm leading-6 ${s.muted}`}>{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`border-t ${s.line} px-5 py-24 md:px-12`}>
        <h2 className={`font-news text-5xl md:text-6xl ${s.title}`}>Products on the floor</h2>
        <div className="mt-16 space-y-20">
          {products.map((p) => (
            <article
              key={p.id}
              className="grid gap-8 md:grid-cols-[0.9fr_1.1fr] md:items-center"
            >
              <div className={`overflow-hidden border ${s.line}`}>
                <PublicImg
                  src={p.image}
                  alt={p.name}
                  className="aspect-[16/10] w-full object-cover"
                />
              </div>
              <div>
                <p className={`font-mono text-[11px] uppercase tracking-[0.28em] ${s.accent}`}>
                  {p.kicker}
                </p>
                <h3 className={`mt-3 font-news text-4xl ${s.title}`}>{p.name}</h3>
                <p className={`mt-4 max-w-md text-[15px] leading-7 ${s.muted}`}>{p.summary}</p>
                {"href" in p && p.href ? (
                  <a
                    href={p.href}
                    className={`mt-4 inline-block font-mono text-[11px] uppercase tracking-[0.22em] ${s.heading}`}
                  >
                    {p.href.replace("https://", "")} →
                  </a>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={`c2-film-wrap overflow-hidden border-t ${s.line} py-20`}>
        <h2 className={`px-5 font-news text-4xl md:px-12 md:text-5xl ${s.title}`}>
          Sectors we work in
        </h2>
        <div className="c2-film mt-12 flex gap-4 px-5 md:px-12">
          {industries.map((ind) => (
            <figure key={ind.name} className="w-[70vw] shrink-0 md:w-[28vw]">
              <div className="aspect-[4/5] overflow-hidden">
                <PublicImg src={ind.image} alt="" className="h-full w-full object-cover" />
              </div>
              <figcaption className={`mt-3 font-news text-xl ${s.title}`}>{ind.name}</figcaption>
              <p className={`mt-1 text-sm ${s.muted}`}>{ind.note}</p>
            </figure>
          ))}
        </div>
        <p className={`mt-10 px-5 font-news text-xl md:px-12 ${s.heading}`}>{clientNote}</p>
      </section>

      <section className={`border-t ${s.line} px-5 py-24 md:px-12`}>
        <h2 className={`font-news text-5xl ${s.title}`}>The job, in order</h2>
        <ol className="mt-12 space-y-8">
          {process.map((step) => (
            <li key={step.n} className="flex gap-6">
              <span className={`font-mono ${s.accent}`}>{step.n}</span>
              <div>
                <h3 className={`font-news text-2xl ${s.title}`}>{step.title}</h3>
                <p className={`mt-1 text-sm ${s.muted}`}>{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={`border-t ${s.line} px-5 py-24 md:px-12`}>
        <div className="grid gap-8 md:grid-cols-4">
          {stats.slice(0, 4).map((item) => (
            <div key={item.label}>
              <div className={`font-news text-5xl ${s.heading}`}>{item.value}</div>
              <div className={`mt-2 text-sm ${s.muted}`}>{item.label}</div>
            </div>
          ))}
        </div>
        <p className={`mt-16 max-w-2xl font-news text-2xl leading-snug ${s.title}`}>
          {regionsLine}
        </p>
        <p className={`mt-4 font-mono text-[11px] uppercase tracking-[0.28em] ${s.accent}`}>
          Partners named on sodinfotech.com
        </p>
        <p className={`mt-3 ${s.muted}`}>{partners.map((p) => p.name).join(" · ")}</p>
        <p className={`mt-8 font-news text-xl ${s.heading}`}>{clientNote}</p>
      </section>

      <section className={`relative overflow-hidden border-t ${s.line}`}>
        <VideoLoop
          stem={s.ctaVideo}
          hasWebm={s.ctaHasWebm}
          className={`absolute inset-0 h-full w-full object-cover ${skin === "dawn" ? "opacity-40" : "opacity-50"}`}
        />
        <div
          className={`relative px-5 py-32 md:px-12 ${skin === "dawn" ? "bg-[#ead7bc]/55" : "bg-[#140e09]/45"}`}
        >
          <h2 className={`max-w-[14ch] font-news text-6xl md:text-8xl ${s.title}`}>
            Write to us.
          </h2>
          <p className={`mt-6 max-w-md ${s.muted}`}>
            {offices.map((o) => `${o.city}, ${o.country}`).join(" · ")}
          </p>
          <p className={`mt-3 max-w-md text-sm ${s.muted}`}>
            Enquiry goes to SOD Support. Use the chat button if you would rather
            talk now. {brand.email}
          </p>
          <div className="mt-4 max-w-2xl">
            <EnquiryForm tone={s.form} page={{ concept, path }} />
          </div>
        </div>
      </section>

      <footer className={`border-t ${s.line} px-5 py-10 text-[12px] ${s.muted} md:px-12`}>
        <div className="flex flex-col gap-3 md:flex-row md:justify-between">
          <span>
            Footage: Pexels · Mixkit License (camels) · HDRI/sand: Poly Haven · Type:
            Newsreader + IBM Plex Sans Arabic
          </span>
          <span className="flex flex-wrap gap-x-2">
            <Link href="/">Index</Link>
            {others.map((c) => (
              <span key={c.href}>
                / <Link href={c.href}>{c.n}</Link>
              </span>
            ))}
          </span>
        </div>
      </footer>
    </>
  );
}
