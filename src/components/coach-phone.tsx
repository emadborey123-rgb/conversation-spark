import type { Dictionary } from "@/i18n/dictionaries";

/* Coach section visual: a phone showing the coach's day, with notifications
   that pop in one after another on a loop (CSS only, see .cp-* in globals.css). */

type PhoneCopy = Dictionary["coaches"]["phone"];

const bars = ["from-cyan to-[#60a5fa]", "from-violet to-magenta", "from-flame to-gold"];

export function CoachPhone({ p }: { p: PhoneCopy }) {
  return (
    <div className="relative mx-auto mt-6 -mb-14 h-[540px] w-full max-w-[420px] origin-top scale-[.88] sm:mb-0 sm:scale-100 lg:mt-0" aria-hidden="true">
      <div className="cp-phone absolute top-6 left-1/2 h-[500px] w-[250px] -translate-x-1/2 rounded-[42px] border-[6px] border-[#1d2160] bg-linear-to-b from-night-2 to-night p-4 shadow-[0_40px_80px_rgba(0,0,0,.5),0_0_60px_rgba(34,211,238,.25)]">
        <div className="mx-auto h-5 w-20 rounded-full bg-black/60" />
        <p className="mt-5 text-xs text-haze">{p.hello}</p>
        <p className="text-lg font-extrabold">{p.today}</p>
        {p.times.map((time, i) => (
          <div key={time} className="cp-row mt-3 flex items-center gap-3 rounded-2xl bg-white/[.06] p-3" style={{ animationDelay: `${i * 1.2}s` }}>
            <span className={`h-10 w-1.5 rounded-full bg-linear-to-b ${bars[i]}`} />
            <div className="flex-1">
              <p className="text-sm font-bold">{p.session}</p>
              <p className="text-xs text-haze">{time}</p>
            </div>
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
              <svg viewBox="0 0 24 24" className="h-4 w-4"><rect x="3" y="7" width="12" height="10" rx="2" fill="#fff" /><path d="M15 11l6-3v8l-6-3z" fill="#fff" /></svg>
            </span>
          </div>
        ))}
        <div className="mt-4 rounded-2xl bg-linear-to-br from-cyan/25 to-violet/25 p-3">
          <p className="text-xs text-haze">{p.priceLabel}</p>
          <p className="text-2xl font-extrabold">
            {p.price} <span className="text-sm">{p.currency}</span>
          </p>
        </div>
      </div>

      {/* Notifications */}
      <div className="cp-toast absolute -top-3 -start-2 w-64 rounded-2xl border border-white/15 bg-white/10 p-3.5 shadow-2xl backdrop-blur-xl" style={{ animationDelay: "0s" }}>
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-cyan text-night">
            <svg viewBox="0 0 24 24" className="h-5 w-5"><rect x="3" y="5" width="18" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="2.4" /><path d="M3 10h18" stroke="currentColor" strokeWidth="2.4" /></svg>
          </span>
          <div>
            <p className="text-sm font-bold">{p.booking}</p>
            <p className="text-xs text-haze">{p.bookingSub}</p>
          </div>
        </div>
      </div>
      <div className="cp-toast absolute top-[230px] -end-4 w-56 rounded-2xl border border-white/15 bg-white/10 p-3.5 shadow-2xl backdrop-blur-xl" style={{ animationDelay: "1.6s" }}>
        <div className="flex items-center gap-3">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-green-500 text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4"><path d="M5 12l5 5 9-10" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <div>
            <p className="text-sm font-bold">{p.paid}</p>
            <p className="text-xs text-haze">{p.paidSub}</p>
          </div>
        </div>
      </div>
      <div className="cp-toast absolute bottom-10 -start-4 w-52 rounded-2xl border border-white/15 bg-white/10 p-3.5 shadow-2xl backdrop-blur-xl" style={{ animationDelay: "3.2s" }}>
        <p className="text-sm tracking-widest text-gold">★★★★★</p>
        <p className="mt-1 text-xs text-mist" dir="ltr">&ldquo;Best session ever!&rdquo;</p>
      </div>
    </div>
  );
}
