"use client";

import { useEffect, useRef } from "react";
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

/* Looping intro: the ring fills and counts up, the chart line draws itself,
   then everything rewinds and plays again. Driven from one rAF loop. */
const CYCLE = 7000; // ms per loop
const DRAW = 1800; // fill / draw time
const HOLD_END = 6000; // start rewinding here
const REWIND = 700;

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIn = (t: number) => t * t * t;

function progressAt(ms: number) {
  const t = ms % CYCLE;
  if (t < DRAW) return easeOut(t / DRAW);
  if (t < HOLD_END) return 1;
  if (t < HOLD_END + REWIND) return 1 - easeIn((t - HOLD_END) / REWIND);
  return 0;
}

export function HeroProgress({ locale, idPrefix }: { locale: Locale; idPrefix: string }) {
  const c = copy[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const line = points.map((v, i) => `${i === 0 ? "M" : "L"}${14 + i * 39},${110 - v}`).join(" ");
  const arcRef = useRef<SVGCircleElement>(null);
  const numRef = useRef<HTMLSpanElement>(null);
  const lineRef = useRef<SVGPathElement>(null);
  const areaRef = useRef<SVGPathElement>(null);
  const dotsRef = useRef<SVGGElement>(null);

  /* Animation loop */
  useEffect(() => {
    let raf = 0;
    const start = performance.now() + 300;
    const dots = Array.from(dotsRef.current?.querySelectorAll<SVGElement>("[data-dot]") ?? []);
    const tick = (now: number) => {
      const e = now < start ? 0 : progressAt(now - start);
      arcRef.current?.setAttribute("stroke-dashoffset", String(RING * (1 - (TARGET / 100) * e)));
      if (numRef.current) numRef.current.textContent = `${Math.round(TARGET * e)}%`;
      lineRef.current?.setAttribute("stroke-dashoffset", String(1 - e));
      if (areaRef.current) areaRef.current.style.opacity = String(Math.max(0, (e - 0.6) / 0.4));
      dots.forEach((d, i) => d.classList.toggle("hp-on", e > 0 && e >= i / (dots.length - 1) - 0.001));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  /* Mouse tilt (desktop only): card leans toward the pointer, tiles drift the other way */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let raf = 0;
    const apply = (x: number, y: number) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (cardRef.current) cardRef.current.style.transform = `perspective(1000px) rotateX(${-y * 12}deg) rotateY(${x * 14}deg)`;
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
      <div className="hp-float relative">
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
              <circle cx="60" cy="60" r="48" fill="none" stroke={`url(#${idPrefix}-ring)`} strokeWidth="12" strokeLinecap="round" strokeDasharray={RING} strokeDashoffset={RING} ref={arcRef} />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-3xl font-extrabold sm:text-4xl" dir="ltr" ref={numRef}>0%</span>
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
          <path d={`${line} L${14 + 7 * 39},118 L14,118Z`} fill={`url(#${idPrefix}-area)`} ref={areaRef} style={{ opacity: 0 }} />
          <path d={line} pathLength={1} strokeDasharray="1" strokeDashoffset="1" ref={lineRef} fill="none" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <g ref={dotsRef}>
          {points.map((v, i) =>
            i === points.length - 1 ? (
              <g key={i} className="hp-dot" data-dot="">
                <circle cx={14 + i * 39} cy={110 - v} r="7" fill="#FDBA2C" className="hp-pulse" />
                <circle cx={14 + i * 39} cy={110 - v} r="7" fill="#FDBA2C" />
              </g>
            ) : (
              <circle key={i} cx={14 + i * 39} cy={110 - v} r="4" fill="#22D3EE" className="hp-dot" data-dot="" />
            ),
          )}
          </g>
        </svg>
      </div>
      </div>
    </div>
  );
}
