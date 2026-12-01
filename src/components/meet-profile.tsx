"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/i18n/config";

/* "Meet your coach before you book": an illustrative (clearly labelled,
   anonymous) coach profile with five callouts around it. The callouts light
   up one after another on a loop, and the matching part of the card glows.
   Hovering a callout shows that one. */

const copy = {
  ar: {
    title: "تعرّف على مدربك قبل ما تحجز",
    sub: "كل مدرب ليه صفحة بتوريك كل اللي محتاج تعرفه عشان تختار صح.",
    sample: "مثال توضيحي",
    accent: "🇬🇧 بريطاني · مقابلات عمل",
    price: "150 ج.م",
    per: "25 دقيقة",
    reviews: "(تقييمات)",
    callouts: [
      { t: "فيديو تعريف", b: "شوف واسمع المدرب قبل ما تحجز." },
      { t: "شهادة أو خبرة موثّقة", b: "بنراجعها قبل ما نقبل أي مدرب." },
      { t: "تقييمات حقيقية", b: "من طلاب حضروا جلسات فعلاً." },
      { t: "السعر والمواعيد", b: "واضحين من غير مفاجآت." },
      { t: "اللهجة والتخصص", b: "أمريكي، بريطاني، مقابلات، بيزنس…" },
    ],
  },
  en: {
    title: "Meet your coach before you book",
    sub: "Every coach has a profile that shows you everything you need to choose well.",
    sample: "Illustrative example",
    accent: "🇬🇧 British · Job interviews",
    price: "150 EGP",
    per: "25 min",
    reviews: "(reviews)",
    callouts: [
      { t: "Intro video", b: "See and hear your coach before you book." },
      { t: "Verified certificate or experience", b: "We review it before any coach is accepted." },
      { t: "Real reviews", b: "From learners who actually took sessions." },
      { t: "Price and times", b: "Clear up front, no surprises." },
      { t: "Accent and focus", b: "American, British, interviews, business…" },
    ],
  },
};

const dots = ["bg-flame", "bg-violet", "bg-gold", "bg-cyan", "bg-magenta"];
const glows = [
  "shadow-[0_0_0_3px_#F57C1F,0_0_40px_rgba(245,124,31,.6)]",
  "shadow-[0_0_0_3px_#7C4DFF,0_0_30px_rgba(124,77,255,.7)]",
  "shadow-[0_0_0_3px_#FDBA2C,0_0_30px_rgba(253,186,44,.6)]",
  "shadow-[0_0_0_3px_#22D3EE,0_0_30px_rgba(34,211,238,.6)]",
  "shadow-[0_0_0_3px_#E0399A,0_0_30px_rgba(224,57,154,.6)]",
];
/* Desktop positions around the card: video, certificate, reviews on the end side; price, accent on the start side */
const pos = ["md:top-[8%] md:end-0", "md:top-[42%] md:end-[-8px]", "md:bottom-[8%] md:end-0", "md:top-[14%] md:start-0", "md:bottom-[14%] md:start-0"];

const STEP = 1800;

export function MeetProfile({ locale }: { locale: Locale }) {
  const c = copy[locale];
  const [auto, setAuto] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const active = hover ?? auto;

  useEffect(() => {
    const id = setInterval(() => setAuto((a) => (a + 1) % 5), STEP);
    return () => clearInterval(id);
  }, []);

  const hl = (i: number) => `transition-shadow duration-500 ${active === i ? glows[i] : ""}`;

  return (
    <section id="coaches-preview" className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-8 lg:pb-20">
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl">{c.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-haze">{c.sub}</p>
      </div>

      <div className="relative mx-auto mt-12 max-w-5xl md:h-[560px]">
        {/* Sample profile card */}
        <div
          className="mp-card relative mx-auto w-full max-w-[380px] rounded-[30px] border border-violet/50 bg-night-2 p-6 shadow-[0_0_80px_rgba(124,77,255,.35)] md:absolute md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
          aria-hidden="true"
        >
          <span className="absolute -top-3 end-6 rounded-full border border-white/10 bg-night-2 px-3 py-1 text-[11px] text-haze">{c.sample}</span>
          <div className={`relative grid h-44 place-items-center overflow-hidden rounded-2xl bg-linear-to-br from-violet/60 via-magenta/30 to-cyan/30 ${hl(0)}`}>
            <svg viewBox="0 0 24 24" className="absolute h-24 w-24 translate-y-3 opacity-40">
              <circle cx="12" cy="8" r="4" fill="#fff" />
              <path d="M4 21c1-5 5-7 8-7s7 2 8 7" fill="#fff" />
            </svg>
            <span className={`relative grid h-14 w-14 place-items-center rounded-full bg-white/90 shadow-xl transition-transform duration-500 ${active === 0 ? "scale-115" : ""}`}>
              <svg viewBox="0 0 24 24" className="h-6 w-6"><path d="M8 5l11 7-11 7z" fill="#0a0c33" /></svg>
            </span>
            <span className="absolute bottom-2 start-2 rounded-md bg-black/50 px-2 py-0.5 text-[11px]" dir="ltr">1:24</span>
          </div>
          <div className="mt-4 flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="h-3 w-28 rounded-full bg-white/80" />
                <span className={`grid h-6 w-6 place-items-center rounded-full bg-violet text-[11px] font-bold ${hl(1)}`}>✓</span>
              </div>
              <p className={`mt-2 inline-block rounded-lg px-1.5 py-0.5 text-sm text-haze ${hl(4)}`}>{c.accent}</p>
            </div>
            <div className={`rounded-xl px-2 py-1 text-end ${hl(3)}`}>
              <p className="text-xl font-extrabold whitespace-nowrap text-gold">{c.price}</p>
              <p className="text-xs text-haze">{c.per}</p>
            </div>
          </div>
          <div className={`mt-3 inline-flex items-center gap-2 rounded-lg px-1.5 py-0.5 text-sm ${hl(2)}`}>
            <span className="tracking-widest text-gold">★★★★★</span>
            <span className="text-haze">{c.reviews}</span>
          </div>
          <div className={`mt-4 flex gap-1.5 rounded-xl ${hl(3)}`}>
            {["5:00", "6:30", "8:00", "9:30"].map((x, i) => (
              <span key={x} className={`flex-1 rounded-lg py-1.5 text-center text-xs font-bold ${i === 2 ? "btn-spark" : "bg-white/10"}`} dir="ltr">
                {x}
              </span>
            ))}
          </div>
        </div>

        {/* Callouts */}
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 md:mt-0 md:block">
          {c.callouts.map((co, i) => (
            <li
              key={co.t}
              onMouseEnter={() => setHover(i)}
              onMouseLeave={() => setHover(null)}
              className={`rounded-2xl p-3 transition-all duration-500 md:absolute md:w-60 ${pos[i]} ${
                active === i ? "bg-white/[.06] opacity-100 md:scale-105" : "opacity-60"
              }`}
            >
              <div className="flex items-start gap-3">
                <span className={`relative mt-1.5 h-3 w-3 shrink-0 rounded-full ${dots[i]}`}>
                  {active === i && <span className={`absolute inset-0 animate-ping rounded-full ${dots[i]}`} />}
                </span>
                <div>
                  <p className="font-bold">{co.t}</p>
                  <p className="text-sm text-haze">{co.b}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
