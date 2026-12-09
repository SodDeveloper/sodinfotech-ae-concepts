import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { brand, concepts } from "@/lib/content";

type Tone = "dark" | "sand" | "paper" | "dawn";

const tones: Record<Tone, string> = {
  dark: "text-white/80 border-white/10",
  sand: "text-[#f3e6d0]/80 border-[#c47b3a]/30",
  paper: "text-neutral-800 border-neutral-300",
  dawn: "text-[#2a1c12]/80 border-[#8a5a32]/35",
};

export function SiteChrome({
  tone,
  active,
}: {
  tone: Tone;
  active?: string;
}) {
  return (
    <header
      className={`pointer-events-none fixed inset-x-0 top-0 z-40 mix-blend-normal ${tones[tone]}`}
    >
      <div className="pointer-events-auto flex items-center justify-between gap-3 px-3 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-3">
          <Logo
            variant="wordmark"
            invert={tone === "paper"}
            className={`h-7 w-auto md:h-8 ${tone === "dawn" ? "brightness-0" : ""}`}
          />
          <span className="hidden text-[10px] uppercase tracking-[0.28em] sm:block">
            UAE · {brand.domain}
          </span>
        </Link>
        <nav className="flex flex-wrap items-center justify-end gap-0.5 text-[10px] uppercase tracking-[0.16em] md:text-[11px] md:tracking-[0.22em]">
          <Link
            href="/"
            className={`px-1.5 py-1 md:px-2 ${active === "home" ? "opacity-100" : "opacity-60 hover:opacity-100"}`}
          >
            Index
          </Link>
          {concepts.map((c) => (
            <Link
              key={c.href}
              href={c.href}
              className={`px-1.5 py-1 md:px-2 ${
                active === c.n
                  ? "opacity-100"
                  : "opacity-60 hover:opacity-100"
              }`}
            >
              {c.n}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
