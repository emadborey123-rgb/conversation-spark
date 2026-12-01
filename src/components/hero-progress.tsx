"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";

/* Hero visual: a learner's progress dashboard, built entirely in code. */

const copy = {
  ar: {
    tab: "تقدّمك",
    title: "تقدّمك في الكلام",
    sessions: "8 جلسات",
    level: "المستوى",
  },
  en: {
    tab: "Your progress",
    title: "Speaking progress",
    sessions: "8 sessions",
    level: "Level",
  },
};

const points = [22, 32, 30, 44, 49, 56, 63, 80];
const TARGET = 78;
const RING = 301.6; // 2 * PI * 48

/* Counts 0 → TARGET in step with the ring's CSS animation (delay .3s, 1.6s). */
function useCountUp() {
  const [value, setValue] = useState(0);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    // Reduced motion: start in the past so the first frame shows the final value
    const start = performance.now() + (reduced ? -10000 : 300);
    const tick = (now: number) => {
      const t = Math.min(Math.max((now - start) / 1600, 0), 1);
      setValue(Math.round(TARGET * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return value;
}

export function HeroProgress({ locale, idPrefix }: { locale: Locale; idPrefix: string }) {
  const c = copy[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const line = points.map((v, i) => `${i === 0 ? "M" : "L"}${14 + i * 39},${110 - v}`).join(" ");
  const pct = useCountUp();
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  /* Mouse tilt (desktop only): card leans toward the pointer, tiles drift the other way */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const apply = (x: number, y: number) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (cardRef.current) cardRef.current.style.transform = `perspective(1000px) rotateX(${-y * 9}deg) rotateY(${x * 11}deg)`;
        if (tilesRef.current) tilesRef.current.style.transform = `translate3d(${-x * 26}px, ${-y * 22}px, 0)`;
      });
    };
    const onMove = (e: PointerEvent) => {
      const r = root.getBoundingClientRect();
      apply((e.clientX - r.left) / r.width - 0.5, (e.clientY - r.top) / r.height - 0.5);
    };
    const onLeave = () => apply(0, 0);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={rootRef} className="relative mx-auto w-full max-w-[600px] px-2 pt-4 pb-2 sm:px-4" dir={dir} aria-hidden="true">
      {/* Decorative tilted tiles behind the cards */}
      <div ref={tilesRef} className="hp-tilt absolute inset-0">
      <div className="absolute top-0 left-0 h-48 w-48 -rotate-12 rounded-[40px] bg-linear-to-br from-flame to-[#c2410c] opacity-90 sm:h-56 sm:w-56" />
      <div className="absolute top-[42%] left-[2%] h-48 w-44 -rotate-12 rounded-[40px] bg-linear-to-br from-violet to-[#4c1d95] opacity-90 sm:h-60 sm:w-52" />
      </div>

      {/* Progress card: floats gently, tilts with the mouse */}
      <div className="animate-float relative">
      <div ref={cardRef} className="hp-tilt relative mt-6 ms-0 rounded-[30px] border border-violet/60 bg-night-2/80 p-5 shadow-[0_0_40px_rgba(124,77,255,.35)] backdrop-blur-xl sm:p-7">
        <span className="absolute -top-5 end-6 flex items-center gap-2 rounded-2xl border border-white/15 bg-night-2 px-4 py-2 text-sm font-bold shadow-lg shadow-black/30">
          {c.tab}
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
            <path d="M5 20V12M10 20V8M15 20V11M20 20V4" stroke="#22D3EE" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </span>

        <div className="mt-2 flex items-center justify-between gap-4">
          {/* Title block */}
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-violet/70 sm:h-14 sm:w-14">
                <svg viewBox="0 0 24 24" className="h-6 w-6 sm:h-7 sm:w-7" aria-hidden="true">
                  <rect x="8" y="2" width="8" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="2" />
                  <path d="M5 11c0 4 3 7 7 7s7-3 7-7M12 18v4" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              <p className="text-lg font-extrabold sm:text-2xl">{c.title}</p>
            </div>
            <p className="mt-2 text-sm text-haze sm:text-base">{c.sessions}</p>
            <p className="mt-3 inline-flex items-center gap-3 rounded-full bg-violet/30 px-4 py-1.5 text-sm font-bold sm:text-base">
              {c.level}
              <span dir="ltr" className="inline-flex items-center gap-1.5">
                <span className="text-[#c4b5fd]">B1</span>
                <span className="text-gold">→</span>
                <span className="text-gold">B2</span>
              </span>
            </p>
          </div>
          {/* Ring */}
          <div className="relative h-28 w-28 shrink-0 sm:h-36 sm:w-36">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
              <defs>
                <linearGradient id={`${idPrefix}-ring`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#FDBA2C" />
                  <stop offset="1" stopColor="#F57C1F" />
                </linearGradient>
              </defs>
              <circle cx="60" cy="60" r="48" fill="none" stroke="rgba(255,255,255,.1)" strokeWidth="12" />
              <circle cx="60" cy="60" r="48" fill="none" stroke={`url(#${idPrefix}-ring)`} strokeWidth="12" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING * (1 - TARGET / 100)} className="hp-ring" />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-3xl font-extrabold sm:text-4xl" dir="ltr">{pct}%</span>
          </div>

        </div>

        {/* Chart (always reads left to right: earlier sessions → latest) */}
        <svg viewBox="0 0 300 120" className="mt-5 h-28 w-full sm:h-36" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-area`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#22D3EE" stopOpacity=".5" />
              <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d={`${line} L${14 + 7 * 39},118 L14,118Z`} fill={`url(#${idPrefix}-area)`} className="hp-area" />
          <path d={line} pathLength={1} strokeDasharray="1" className="hp-line" fill="none" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((v, i) =>
            i === points.length - 1 ? (
              <g key={i}>
                <circle cx={14 + i * 39} cy={110 - v} r="7" fill="#FDBA2C" className="hp-pulse" />
                <circle cx={14 + i * 39} cy={110 - v} r="7" fill="#FDBA2C" className="hp-dot" style={{ animationDelay: `${0.5 + i * 0.2}s` }} />
              </g>
            ) : (
              <circle key={i} cx={14 + i * 39} cy={110 - v} r="4" fill="#22D3EE" className="hp-dot" style={{ animationDelay: `${0.5 + i * 0.2}s` }} />
            ),
          )}
        </svg>
      </div>
      </div>
    </div>
  );
}
