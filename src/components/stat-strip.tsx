"use client";

import { useEffect, useRef, useState } from "react";

export interface Stat {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
}

const DURATION_MS = 1400;
const easeOutExpo = (p: number) => (p === 1 ? 1 : 1 - Math.pow(2, -10 * p));

/**
 * Server-renders the real number. The count-up only runs if the strip scrolls
 * into view after hydration, so a visitor never sees "0%" while JavaScript
 * loads, and a strip that's already on screen never flashes back to 0.
 */
function CountUp({ value, delay }: { value: number; delay: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(value);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let timer = 0;
    let firstCallback = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (firstCallback) {
          firstCallback = false;
          if (entry.isIntersecting) {
            observer.disconnect(); // already visible: keep the real number
          } else {
            setCurrent(0); // off screen: arm the count-up for later
          }
          return;
        }
        if (!entry.isIntersecting) return;
        observer.disconnect();
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / DURATION_MS);
            setCurrent(Math.round(value * easeOutExpo(p)));
            if (p < 1) raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        }, delay * 1000);
      },
      { rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [value, delay]);

  return <span ref={ref}>{current}</span>;
}

export function StatStrip({ stats }: { stats: readonly Stat[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-6 gap-y-6 border-y border-brand/20 py-6 sm:grid-cols-4">
      {stats.map((stat, i) => {
        const full = `${stat.prefix ?? ""}${stat.value}${stat.suffix ?? ""}`;
        return (
          <li key={stat.label} className="flex flex-col gap-1.5">
            <span className="sr-only">{`${full} ${stat.label}`}</span>
            <span
              aria-hidden
              className="font-serif text-4xl leading-none tabular-nums text-brand"
            >
              {stat.prefix}
              <CountUp value={stat.value} delay={0.2 + i * 0.12} />
              {stat.suffix}
            </span>
            <span aria-hidden className="text-xs leading-snug text-muted-foreground">
              {stat.label}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
