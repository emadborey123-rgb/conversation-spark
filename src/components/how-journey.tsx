"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";

/* "How it works" as a connected journey: three steps joined by a dashed line
   that draws itself when the section scrolls into view, each with a small
   code-built visual. Step 1 sits at the reading start (right in Arabic). */

type Step = { title: string; body: string };

const copy = {
  ar: { price: "75 ج.م", short: "25 دقيقة", long: "50 دقيقة", time: "8:00 م", live: "مباشر", tags: ["محادثة يومية", "مقابلات عمل"] },
  en: { price: "75 EGP", short: "25 min", long: "50 min", time: "8:00 PM", live: "Live", tags: ["Daily talk", "Job interviews"] },
};
type Copy = (typeof copy)["ar"];

const Person = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="8" r="4" fill="#fff" />
    <path d="M4 21c1-5 5-7 8-7s7 2 8 7" fill="#fff" />
  </svg>
);

function CoachMini({ c }: { c: Copy }) {
  return (
    <div className="hj-card rounded-2xl border border-white/10 bg-night-2/90 p-4">
      <div className="flex items-center gap-3">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-linear-to-br from-violet to-magenta">
          <Person className="h-5 w-5" />
        </span>
        <div className="flex-1">
          <div className="h-2.5 w-24 rounded-full bg-white/70" />
          <div className="mt-1.5 text-sm tracking-widest text-gold">★★★★★</div>
        </div>
        <span className="rounded-full bg-gold/15 px-3 py-1 text-xs font-bold whitespace-nowrap text-gold">{c.price}</span>
      </div>
      <div className="mt-3 grid h-20 place-items-center rounded-xl bg-linear-to-br from-violet/40 to-cyan/20">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-white/90 hj-play">
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path d="M8 5l11 7-11 7z" fill="#0a0c33" />
          </svg>
        </span>
      </div>
      <div className="mt-3 flex gap-2">
        {c.tags.map((x) => (
          <span key={x} className="rounded-full border border-white/15 px-2.5 py-0.5 text-[11px] text-mist">{x}</span>
        ))}
      </div>
    </div>
  );
}

function CalendarMini({ c }: { c: Copy }) {
  return (
    <div className="hj-card rounded-2xl border border-white/10 bg-night-2/90 p-4">
      <div className="grid grid-cols-7 gap-1.5 text-center text-xs text-haze" dir="ltr">
        {Array.from({ length: 14 }, (_, i) => (
          <span
            key={i}
            className={`rounded-md py-1.5 ${i === 9 ? "btn-spark hj-day font-bold" : i % 3 === 0 ? "bg-white/5 text-white/30" : "bg-white/10"}`}
          >
            {i + 1}
          </span>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <span className="rounded-full bg-violet/40 px-3 py-1 text-xs font-bold">{c.short}</span>
        <span className="rounded-full border border-white/15 px-3 py-1 text-xs text-mist">{c.long}</span>
        <span className="ms-auto rounded-full bg-cyan/15 px-3 py-1 text-xs font-bold text-cyan">{c.time}</span>
      </div>
    </div>
  );
}

function VideoMini({ c }: { c: Copy }) {
  return (
    <div className="hj-card rounded-2xl border border-white/10 bg-night-2/90 p-4">
      <div className="relative grid h-24 grid-cols-2 gap-2">
        {["from-violet/60", "from-flame/50"].map((g) => (
          <div key={g} className={`grid place-items-center rounded-xl bg-linear-to-b to-night-2 ${g}`}>
            <Person className="h-8 w-8 opacity-80" />
          </div>
        ))}
        <span className="absolute top-2 start-2 flex items-center gap-1 rounded-full bg-red-500/85 px-2 py-0.5 text-[10px] font-bold">
          <i className="h-1.5 w-1.5 animate-pulse rounded-full bg-white" />
          {c.live}
        </span>
      </div>
      <div className="mt-3 flex justify-center gap-3">
        {/* mic, camera, end call */}
        <span className="grid h-8 w-8 place-items-center rounded-full bg-cyan">
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3" fill="#0a0c33" />
            <path d="M6 11c0 3 3 5 6 5s6-2 6-5M12 16v4" stroke="#0a0c33" strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-violet">
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <rect x="3" y="7" width="12" height="10" rx="2" fill="#fff" />
            <path d="M15 11l6-3v8l-6-3z" fill="#fff" />
          </svg>
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-red-500">
          <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path d="M3 14c5-5 13-5 18 0l-2 3-4-2v-2c-2-1-4-1-6 0v2l-4 2z" fill="#fff" />
          </svg>
        </span>
      </div>
    </div>
  );
}

const visuals = [CoachMini, CalendarMini, VideoMini];
const badges = ["btn-spark", "bg-linear-to-br from-violet to-magenta text-white", "bg-cyan text-night"];

export function HowJourney({ locale, title, subtitle, steps }: { locale: Locale; title: string; subtitle: string; steps: Step[] }) {
  const c = copy[locale];
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section id="how" className="relative mx-auto max-w-7xl scroll-mt-6 px-4 py-16 sm:px-8 lg:py-20">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
        <p className="mt-2 text-haze">{subtitle}</p>
      </div>

      <div ref={ref} className={`relative mt-14 ${shown ? "hj-shown" : ""}`}>
        {/* Connecting line (desktop). Drawn right→left in Arabic, mirrored in English. */}
        <svg
          className={`absolute inset-x-0 top-6 hidden h-24 w-full md:block ${locale === "en" ? "-scale-x-100" : ""}`}
          viewBox="0 0 1200 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hj-grad" x1="1" x2="0">
              <stop offset="0" stopColor="#F57C1F" />
              <stop offset=".5" stopColor="#7C4DFF" />
              <stop offset="1" stopColor="#22D3EE" />
            </linearGradient>
            <mask id="hj-mask">
              <path
                className="hj-draw"
                d="M1000 20 C 800 110, 700 -10, 600 40 S 350 110, 200 20"
                pathLength={1}
                fill="none"
                stroke="#fff"
                strokeWidth="10"
              />
            </mask>
          </defs>
          <path
            d="M1000 20 C 800 110, 700 -10, 600 40 S 350 110, 200 20"
            fill="none"
            stroke="url(#hj-grad)"
            strokeWidth="4"
            strokeDasharray="10 10"
            strokeLinecap="round"
            mask="url(#hj-mask)"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => {
            const V = visuals[i];
            return (
              <li key={s.title} className="hj-step hj-item flex flex-col items-center text-center"
                style={{ transitionDelay: `${0.15 + i * 0.45}s`, ["--d" as string]: `${0.3 + i * 0.8}s` }}
              >
                <span
                  className={`hj-badge grid h-14 w-14 place-items-center rounded-full text-2xl font-extrabold shadow-[0_0_30px_rgba(124,77,255,.5)] ring-4 ring-night ${badges[i]}`}
                >
                  {i + 1}
                </span>
                <div className="mt-8 flex w-full max-w-[320px] items-center text-start md:h-[175px] [&>*]:w-full" aria-hidden="true">
                  <V c={c} />
                </div>
                <h3 className="mt-6 text-2xl font-bold transition-colors duration-300 [.hj-item:hover_&]:text-gold">{s.title}</h3>
                <p className="mt-2 max-w-xs leading-relaxed text-haze">{s.body}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
