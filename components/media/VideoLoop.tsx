"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/lib/motion";
import { publicPath } from "@/lib/paths";

type Props = {
  stem: string;
  poster?: string;
  className?: string;
  hasWebm?: boolean;
};

export function VideoLoop({ stem, poster, className, hasWebm }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = usePrefersReducedMotion();
  const still = publicPath(poster ?? `${stem}.jpg`);
  const webm = publicPath(`${stem}.webm`);
  const mp4 = publicPath(`${stem}.mp4`);

  useEffect(() => {
    const node = ref.current;
    if (!node || reduced) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          node.play().catch(() => undefined);
        } else {
          node.pause();
        }
      },
      { threshold: 0.15 },
    );

    io.observe(node);
    return () => io.disconnect();
  }, [reduced]);

  if (reduced) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img src={still} alt="" className={className} />
    );
  }

  return (
    <video
      ref={ref}
      className={className}
      poster={still}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden
    >
      {hasWebm ? <source src={webm} type="video/webm" /> : null}
      <source src={mp4} type="video/mp4" />
    </video>
  );
}
