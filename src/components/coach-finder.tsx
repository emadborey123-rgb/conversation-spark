"use client";

import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";

/* "Find the right coach": a working demo of the coach filters.
   Picking a goal, accent and budget re-ranks a small set of ANONYMOUS sample
   coaches (clearly labelled as illustrative). Until the visitor touches a
   filter, it plays through a few example searches on its own. */

const copy = {
  ar: {
    title: "لاقي المدرب المناسب ليك",
    sub: "قولنا هدفك ولهجتك المفضلة وميزانيتك، وإحنا نوريك المدربين اللي يناسبوك.",
    goal: "الهدف",
    accent: "اللهجة",
    price: "السعر",
    goals: ["مقابلات عمل", "سفر", "بيزنس", "محادثة يومية"],
    accents: ["أمريكي", "بريطاني", "أي لهجة"],
    prices: ["أقل من 100", "من 100 لـ 200", "أكتر من 200"],
    found: (n: number) => `${n} مدربين مناسبين ليك`,
    match: "مناسب",
    book: "احجز",
    currency: "ج.م",
    note: "أمثلة توضيحية لشكل النتائج",
    accentNames: { us: "🇺🇸 أمريكي", uk: "🇬🇧 بريطاني", ca: "🇨🇦 كندي" },
  },
  en: {
    title: "Find the right coach for you",
    sub: "Tell us your goal, preferred accent and budget, and we'll show you the coaches who fit.",
    goal: "Goal",
    accent: "Accent",
    price: "Price",
    goals: ["Job interviews", "Travel", "Business", "Daily talk"],
    accents: ["American", "British", "Any accent"],
    prices: ["Under 100", "100 to 200", "Over 200"],
    found: (n: number) => `${n} coaches match you`,
    match: "match",
    book: "Book",
    currency: "EGP",
    note: "Illustrative examples of results",
    accentNames: { us: "🇺🇸 American", uk: "🇬🇧 British", ca: "🇨🇦 Canadian" },
  },
};

type Accent = "us" | "uk" | "ca";
/* goal index, accent, price (EGP / 25 min), card tint */
const pool: { id: number; goal: number; accent: Accent; price: number; tint: string }[] = [
  { id: 1, goal: 0, accent: "uk", price: 150, tint: "from-violet/70" },
  { id: 2, goal: 3, accent: "us", price: 120, tint: "from-flame/60" },
  { id: 3, goal: 2, accent: "uk", price: 230, tint: "from-cyan/60" },
  { id: 4, goal: 1, accent: "us", price: 90, tint: "from-magenta/60" },
  { id: 5, goal: 0, accent: "ca", price: 110, tint: "from-gold/50" },
  { id: 6, goal: 1, accent: "uk", price: 180, tint: "from-[#60a5fa]/60" },
  { id: 7, goal: 2, accent: "us", price: 160, tint: "from-violet/50" },
  { id: 8, goal: 3, accent: "uk", price: 80, tint: "from-cyan/50" },
];

const priceBand = (p: number) => (p < 100 ? 0 : p <= 200 ? 1 : 2);

function score(c: (typeof pool)[number], goal: number, accent: number, price: number) {
  let s = 40;
  if (c.goal === goal) s += 35;
  if (accent === 2 || (accent === 0 && c.accent === "us") || (accent === 1 && c.accent === "uk")) s += 15;
  if (priceBand(c.price) === price) s += 8;
  return Math.min(99, s - (c.id % 3)); // tiny offset so ties don't look identical
}

/* Example searches the demo plays through */
const presets: [number, number, number][] = [
  [0, 1, 1],
  [1, 0, 0],
  [2, 1, 2],
  [3, 2, 1],
];

const Person = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <circle cx="12" cy="8" r="4" fill="#fff" />
    <path d="M4 21c1-5 5-7 8-7s7 2 8 7" fill="#fff" />
  </svg>
);

export function CoachFinder({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [sel, setSel] = useState<[number, number, number]>(presets[0]);
  const [demo, setDemo] = useState(true);
  const [run, setRun] = useState(0); // bumps on every change to replay card animations

  useEffect(() => {
    if (!demo) return;
    let i = 0;
    const id = setInterval(() => {
      i = (i + 1) % presets.length;
      setSel(presets[i]);
      setRun((r) => r + 1);
    }, 3600);
    return () => clearInterval(id);
  }, [demo]);

  const pick = (group: 0 | 1 | 2, value: number) => {
    setDemo(false);
    setSel((s) => {
      const n = [...s] as [number, number, number];
      n[group] = value;
      return n;
    });
    setRun((r) => r + 1);
  };

  const ranked = useMemo(
    () =>
      pool
        .map((p) => ({ ...p, s: score(p, ...sel) }))
        .sort((a, b) => b.s - a.s),
    [sel],
  );
  const top = ranked.slice(0, 3);
  const count = ranked.filter((r) => r.s >= 70).length || 1;

  const groups: { label: string; opts: string[] }[] = [
    { label: c.goal, opts: c.goals },
    { label: c.accent, opts: c.accents },
    { label: c.price, opts: c.prices },
  ];

  return (
    <section id="find" className="relative mx-auto max-w-7xl scroll-mt-6 px-4 pb-16 sm:px-8 lg:pb-20">
      <div className="glow start-[-10%] top-20 h-[460px] w-[460px] bg-violet opacity-25" />
      <div className="relative text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{c.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-haze">{c.sub}</p>
      </div>

      <div className="relative mt-12 grid gap-6 lg:grid-cols-[340px_1fr]">
        {/* Filters */}
        <div className="glass rounded-[28px] p-6">
          {groups.map((g, gi) => (
            <div key={g.label} className="mb-6 last:mb-0">
              <p className="mb-3 text-sm font-bold text-haze">{g.label}</p>
              <div className="flex flex-wrap gap-2">
                {g.opts.map((o, oi) => {
                  const on = sel[gi] === oi;
                  return (
                    <button
                      key={o}
                      type="button"
                      onClick={() => pick(gi as 0 | 1 | 2, oi)}
                      aria-pressed={on}
                      className={`cursor-pointer rounded-full px-3.5 py-1.5 text-sm transition-all duration-300 ${
                        on ? "btn-spark scale-105 font-bold" : "border border-white/15 text-mist hover:border-gold/60 hover:text-gold"
                      }`}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
          <div key={`n-${run}`} className="cf-pop mt-6 flex items-center gap-2 rounded-2xl bg-cyan/10 p-4 text-sm font-bold text-cyan">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan text-night">✓</span>
            {c.found(count)}
          </div>
        </div>

        {/* Results */}
        <div>
          <div className="grid gap-5 sm:grid-cols-3">
            {top.map((p, i) => (
              <div
                key={`${p.id}-${run}`}
                className="cf-card group rounded-[28px] border border-white/10 bg-night-2 p-5 transition-[border-color,transform] duration-300 hover:-translate-y-1.5 hover:border-gold/50"
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className={`relative grid h-40 place-items-center overflow-hidden rounded-2xl bg-linear-to-b to-night-2 ${p.tint}`}>
                  <Person className="h-16 w-16 opacity-70 transition-transform duration-500 group-hover:scale-110" />
                  <span className="absolute top-3 start-3 rounded-full bg-green-500/90 px-2.5 py-1 text-xs font-bold">
                    <span dir="ltr">{p.s}%</span> {c.match}
                  </span>
                  {i === 0 && <span className="cf-shine pointer-events-none absolute inset-0" />}
                </div>
                <div className="mt-4 h-3 w-24 rounded-full bg-white/70" />
                <p className="mt-2 text-sm text-haze">
                  {c.accentNames[p.accent]} · {c.goals[p.goal]}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-extrabold whitespace-nowrap text-gold">
                    {p.price} {c.currency}
                  </span>
                  <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-bold transition-colors group-hover:bg-gold group-hover:text-plum">
                    {c.book}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-center text-xs text-haze">{c.note}</p>
        </div>
      </div>
    </section>
  );
}
