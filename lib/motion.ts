"use client";

import { useEffect, useState } from "react";

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return reduced;
}

export function useScrollProgress(selector?: string) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = selector ? document.querySelector(selector) : null;

    const onScroll = () => {
      if (el instanceof HTMLElement) {
        const rect = el.getBoundingClientRect();
        const total = el.offsetHeight - window.innerHeight;
        const p = total <= 0 ? 0 : Math.min(1, Math.max(0, -rect.top / total));
        setProgress(p);
      } else {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max <= 0 ? 0 : window.scrollY / max);
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [selector]);

  return progress;
}
