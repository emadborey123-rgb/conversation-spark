import type { Locale } from "@/i18n/config";

/* Hero visual: a learner's progress dashboard, built entirely in code. */

const copy = {
  ar: {
    tab: "تقدّمك",
    title: "تقدّمك في الكلام",
    sessions: "8 جلسات",
    level: "المستوى",
    next: "جلستك القادمة",
    nextTime: "النهارده · 8:00 م",
    minutes: "25 دقيقة",
  },
  en: {
    tab: "Your progress",
    title: "Speaking progress",
    sessions: "8 sessions",
    level: "Level",
    next: "Next session",
    nextTime: "Today · 8:00 PM",
    minutes: "25 min",
  },
};

const points = [22, 32, 30, 44, 49, 56, 63, 80];

export function HeroProgress({ locale, idPrefix }: { locale: Locale; idPrefix: string }) {
  const c = copy[locale];
  const dir = locale === "ar" ? "rtl" : "ltr";
  const line = points.map((v, i) => `${i === 0 ? "M" : "L"}${14 + i * 39},${110 - v}`).join(" ");

  return (
    <div className="relative mx-auto w-full max-w-[600px] px-2 pt-4 pb-2 sm:px-4" dir={dir} aria-hidden="true">
      {/* Decorative tilted tiles behind the cards */}
      <div className="absolute top-0 left-0 h-48 w-48 -rotate-12 rounded-[40px] bg-linear-to-br from-flame to-[#c2410c] opacity-90 sm:h-56 sm:w-56" />
      <div className="absolute top-[42%] left-[2%] h-48 w-44 -rotate-12 rounded-[40px] bg-linear-to-br from-violet to-[#4c1d95] opacity-90 sm:h-60 sm:w-52" />

      {/* Progress card */}
      <div className="relative mt-6 ms-0 rounded-[30px] border border-violet/60 bg-night-2/80 p-5 shadow-[0_0_40px_rgba(124,77,255,.35)] backdrop-blur-xl sm:p-7">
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
              <circle cx="60" cy="60" r="48" fill="none" stroke={`url(#${idPrefix}-ring)`} strokeWidth="12" strokeLinecap="round" strokeDasharray={`${0.78 * 301.6} 301.6`} />
            </svg>
            <span className="absolute inset-0 grid place-items-center text-3xl font-extrabold sm:text-4xl" dir="ltr">78%</span>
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
          <path d={`${line} L${14 + 7 * 39},118 L14,118Z`} fill={`url(#${idPrefix}-area)`} />
          <path d={line} fill="none" stroke="#22D3EE" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {points.map((v, i) =>
            i === points.length - 1 ? (
              <circle key={i} cx={14 + i * 39} cy={110 - v} r="7" fill="#FDBA2C" />
            ) : (
              <circle key={i} cx={14 + i * 39} cy={110 - v} r="4" fill="#22D3EE" />
            ),
          )}
        </svg>
      </div>

      {/* Next session card */}
      <div className="relative mt-6 flex items-center gap-4 rounded-[26px] border border-violet/60 bg-night-2/85 p-4 shadow-[0_0_36px_rgba(245,124,31,.25)] backdrop-blur-xl sm:w-[92%] sm:p-5">
        <span className="btn-spark grid h-14 w-14 shrink-0 place-items-center rounded-2xl">
          <svg viewBox="0 0 24 24" className="h-7 w-7" aria-hidden="true">
            <rect x="3" y="5" width="18" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" strokeWidth="2.2" />
          </svg>
        </span>
        <div>
          <p className="text-sm text-haze">{c.next}</p>
          <p className="text-base font-extrabold whitespace-nowrap sm:text-lg">{c.nextTime}</p>
        </div>
        <span className="ms-auto flex items-center gap-4">
          <i className="hidden h-12 w-px bg-white/15 sm:block" />
          <span className="flex items-center gap-1.5 rounded-full bg-green-500/15 px-3 py-1.5 text-sm font-bold whitespace-nowrap text-green-400">
            <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2.4" />
              <path d="M12 7v5l3 2" stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            </svg>
            {c.minutes}
          </span>
        </span>
      </div>
    </div>
  );
}
