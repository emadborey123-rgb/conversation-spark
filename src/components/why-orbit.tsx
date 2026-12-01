"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";

/* "Why us" as four benefits orbiting the logo symbol.
   1. Reveal (once, when scrolled into view): for each card in turn, a dashed
      line draws out from the logo, then the card pops in.
   2. Loop: a spark leaves the logo and travels down each line in turn; the
      card it reaches lights up and its icon bounces.
   3. Hover: the card lifts and its line lights up gold.
   Geometry is authored for RTL (card 1 top-right) and mirrored for English. */

type Item = { title: string; body: string };

const accents = ["from-flame to-gold", "from-violet to-magenta", "from-cyan to-violet", "from-magenta to-flame"];

const icons = [
  <svg key="a" viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z" fill="#fff" /></svg>,
  <svg key="b" viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d="M12 3l10 5-10 5L2 8z" fill="#fff" /><path d="M6 11v5c2 2 10 2 12 0v-5" fill="#fff" /></svg>,
  <svg key="c" viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d="M3 12V4h8l10 10-8 8z" fill="#fff" /><circle cx="7.5" cy="8.5" r="1.6" fill="#0a0c33" /></svg>,
  <svg key="d" viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d="M12 3 L20 6 V12 C20 17 16 20 12 21 C8 20 4 17 4 12 V6Z" fill="#fff" /></svg>,
];

/* Cards go round the logo: top-start, top-end, bottom-end, bottom-start */
const cardPos = ["md:top-0 md:start-0", "md:top-0 md:end-0", "md:bottom-0 md:end-0", "md:bottom-0 md:start-0"];
/* Line end points (RTL view, viewBox 1200x560): under each card's inner corner */
const CENTER = [600, 280];
const ends = [
  [860, 120],
  [340, 120],
  [340, 450],
  [860, 450],
];
const lineD = (i: number) => `M${CENTER[0]} ${CENTER[1]} L${ends[i][0]} ${ends[i][1]}`;

/* Timeline (ms) */
const STEP = 800; // between cards in the reveal
const CARD_LAG = 450; // card appears this long after its line starts drawing
const SPARK_AT = 3 * STEP + CARD_LAG + 700; // spark starts once all four are in
const SEG = 1800; // per card while the spark goes round
const TRAVEL = 0.45; // share of a segment the spark spends travelling
const HIDE_AT = SPARK_AT + 4 * SEG + 1200; // everything fades out
const CYCLE = HIDE_AT + 1400; // then a short pause and it starts again

export function WhyOrbit({ locale, title, subtitle, items }: { locale: Locale; title: string; subtitle: string; items: Item[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<SVGGElement>(null);
  const coreRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const lineRefs = useRef<(SVGPathElement | null)[]>([]);
  const [shown, setShown] = useState(false);
  const [hot, setHot] = useState<number | null>(null);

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
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  /* One timeline, looping forever once the section has been seen:
     reveal (line, then card, one by one) → spark goes round once → all fade
     out → pause → again. On phones the cards stay visible; only the spark
     highlight loops, so the text is always readable. */
  useEffect(() => {
    if (!shown) return;
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    let raf = 0;
    const t0 = performance.now();
    let lastSeg = -1;
    const tick = (now: number) => {
      const t = (now - t0) % CYCLE;
      const spark = sparkRef.current;
      for (let i = 0; i < 4; i++) {
        const lineOn = t >= i * STEP && t < HIDE_AT + (3 - i) * 120;
        const cardOn = !desktop || (t >= i * STEP + CARD_LAG && t < HIDE_AT + (3 - i) * 120);
        lineRefs.current[i]?.classList.toggle("on", lineOn);
        cardRefs.current[i]?.classList.toggle("on", cardOn);
      }
      const st = t - SPARK_AT;
      const seg = st >= 0 && st < SEG * 4 ? Math.floor(st / SEG) : -1;
      const p = seg >= 0 ? (st % SEG) / SEG : 0;
      if (seg !== lastSeg) {
        lastSeg = seg;
        if (seg >= 0) {
          coreRef.current?.classList.remove("wo-beat");
          void coreRef.current?.offsetWidth; // restart the CSS animation
          coreRef.current?.classList.add("wo-beat");
        }
      }
      if (spark) {
        if (seg >= 0 && p < TRAVEL) {
          const k = p / TRAVEL;
          const e = k * k * (3 - 2 * k);
          const [ex, ey] = ends[seg];
          spark.setAttribute("transform", `translate(${CENTER[0] + (ex - CENTER[0]) * e} ${CENTER[1] + (ey - CENTER[1]) * e})`);
          spark.style.opacity = k > 0.85 ? String((1 - k) / 0.15) : "1";
        } else {
          spark.style.opacity = "0";
        }
      }
      cardRefs.current.forEach((c, i) => c?.classList.toggle("wo-hit", i === seg && p >= TRAVEL * 0.9 && p < 0.9));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [shown]);

  return (
    <section id="why" className="relative mx-auto max-w-7xl scroll-mt-6 px-4 pb-16 sm:px-8 lg:pb-20">
      <div className="glow end-[-15%] top-10 h-[520px] w-[520px] bg-violet opacity-30" />
      <div className="relative text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{title}</h2>
        <p className="mt-2 text-haze">{subtitle}</p>
      </div>

      <div ref={ref} className={`relative mt-12 md:h-[560px] ${shown ? "wo-shown" : ""}`}>
        {/* Lines + travelling spark (desktop) */}
        <svg
          className={`absolute inset-0 hidden h-full w-full md:block ${locale === "en" ? "-scale-x-100" : ""}`}
          viewBox="0 0 1200 560"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="wo-spark">
              <stop offset="0" stopColor="#fff" />
              <stop offset=".35" stopColor="#FDBA2C" />
              <stop offset="1" stopColor="#F57C1F" stopOpacity="0" />
            </radialGradient>
          </defs>
          {ends.map((_, i) => (
            <g key={i}>
              <mask id={`wo-m${i}`} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="560">
                <path
                  ref={(el) => {
                    lineRefs.current[i] = el;
                  }}
                  d={lineD(i)}
                  className="wo-draw"
                  pathLength={1} stroke="#fff" strokeWidth="14" fill="none" />
              </mask>
              <path
                d={lineD(i)}
                mask={`url(#wo-m${i})`}
                stroke={hot === i ? "#FDBA2C" : `url(#wo-g${i})`}
                strokeWidth={hot === i ? 3.5 : 2.5}
                strokeDasharray="7 9"
                strokeLinecap="round"
                fill="none"
                vectorEffect="non-scaling-stroke"
              />
              <linearGradient id={`wo-g${i}`} gradientUnits="userSpaceOnUse" x1={CENTER[0]} y1={CENTER[1]} x2={ends[i][0]} y2={ends[i][1]}>
                <stop offset="0" stopColor="#7C4DFF" />
                <stop offset="1" stopColor="#F57C1F" />
              </linearGradient>
            </g>
          ))}
          <g ref={sparkRef} style={{ opacity: 0 }}>
            <ellipse rx="22" ry="22" fill="url(#wo-spark)" />
            <ellipse rx="4" ry="4" fill="#fff" />
          </g>
        </svg>

        {/* Logo core */}
        <div className="relative mx-auto mb-10 grid h-44 w-44 place-items-center md:absolute md:top-1/2 md:left-1/2 md:mb-0 md:h-56 md:w-56 md:-translate-x-1/2 md:-translate-y-1/2">
          <div ref={coreRef} className="wo-core absolute inset-0 rounded-full border border-violet/50 bg-night-2/80 shadow-[0_0_80px_rgba(124,77,255,.5)]" />
          <div className="wo-ring absolute inset-3 rounded-full border-2 border-dashed border-gold/40" />
          <div className="wo-ring-rev absolute inset-7 rounded-full border border-dotted border-cyan/40" />
          <Image src="/symbol.svg" alt="" width={120} height={120} className="wo-logo relative h-24 w-24 md:h-30 md:w-30" />
        </div>

        {/* Cards */}
        <div className="grid gap-5 md:block">
          {items.map((it, i) => (
            <div
              key={it.title}
              ref={(el) => {
                cardRefs.current[i] = el;
              }}
              onMouseEnter={() => setHot(i)}
              onMouseLeave={() => setHot(null)}
              className={`wo-card relative rounded-3xl border border-white/15 bg-night-2 p-6 md:absolute md:w-[34%] ${cardPos[i]}`}
            >
              <div className="flex items-center gap-3">
                <span className={`wo-icon grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-linear-to-br ${accents[i]}`}>{icons[i]}</span>
                <h3 className="text-xl font-bold">{it.title}</h3>
              </div>
              <p className="mt-3 leading-relaxed text-haze">{it.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
