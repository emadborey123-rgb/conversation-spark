import Image from "next/image";
import { HeroProgress } from "@/components/hero-progress";
import { HowJourney } from "@/components/how-journey";
import { WhyOrbit } from "@/components/why-orbit";
import { CoachPhone } from "@/components/coach-phone";
import { CoachFinder } from "@/components/coach-finder";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/* Small inline icons (decorative) */
const Bolt = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M13 0 L4 14 H11 L9 24 L20 9 H13Z" fill="currentColor" />
  </svg>
);







function Soon({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return (
    <span title={label} aria-disabled="true" className={`cursor-not-allowed select-none ${className}`}>
      {children}
    </span>
  );
}

export function HomeView({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);
  const other: Locale = locale === "ar" ? "en" : "ar";
  const arrow = locale === "ar" ? "←" : "→";

  return (
    <div className="relative overflow-hidden">
      {/* Ambient glows */}
      <div className="glow start-[-10%] top-[120px] h-[620px] w-[620px] bg-violet opacity-50" />
      <div className="glow start-[20%] top-[420px] h-[420px] w-[420px] bg-magenta opacity-30" />
      <div className="glow end-[-15%] top-[-200px] h-[400px] w-[500px] bg-cyan opacity-20" />

      {/* Header */}
      <header className="relative z-20">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5 sm:px-8">
          <Link href={`/${locale}`} className="shrink-0" aria-label="Conversation Spark">
            <Image
              src="/logo-horizontal.svg"
              alt="Conversation Spark"
              width={195}
              height={48}
              className="h-10 w-[162px] sm:h-12 sm:w-[195px]"
              priority
            />
          </Link>
          <ul className="hidden items-center gap-7 text-[15px] text-mist lg:flex">
            <li>
              <a href="#top" className="border-b-2 border-gold pb-1 text-gold">{t.nav.home}</a>
            </li>
            <li><a href="#how" className="hover:text-gold">{t.nav.how}</a></li>
            <li><a href="#why" className="hover:text-gold">{t.nav.why}</a></li>
            <li><a href="#coaches" className="hover:text-gold">{t.nav.coaches}</a></li>
          </ul>
          <div className="flex items-center gap-2 sm:gap-3">
            <Link
              href={`/${other}`}
              className={`inline-flex items-center gap-1.5 rounded-full px-1.5 py-2 text-sm font-semibold text-mist hover:text-gold sm:px-3 ${other === "ar" ? "font-arabic" : ""}`}
            >
              <svg viewBox="0 0 24 24" className="hidden h-4 w-4 sm:block" aria-hidden="true">
                <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
                <path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
              </svg>
              {t.nav.switchLang}
            </Link>
            <Soon label={t.soon} className="hidden rounded-full border-[1.5px] border-white/55 px-5 py-2 text-sm font-semibold sm:inline-block">
              {t.nav.login}
            </Soon>
            <Soon label={t.soon} className="btn-spark rounded-full px-4 py-2 text-sm font-bold whitespace-nowrap sm:px-5">
              {t.nav.signup}
            </Soon>
          </div>
        </nav>
      </header>

      <main id="top" className="relative">
        {/* Hero: text first (right in Arabic, left in English), progress visual on the other side */}
        <section className="relative">
          <div className="relative mx-auto grid max-w-7xl items-center px-4 pt-6 sm:px-8 lg:grid-cols-[46fr_54fr] lg:pt-8 lg:pb-4">
            <div className="lg:py-10">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-violet/70 bg-violet/15 py-1.5 ps-1.5 pe-4 text-sm text-[#e8e6ff]">
                <span className="btn-spark grid h-6 w-6 place-items-center rounded-full">
                  <Bolt className="h-3.5 w-3.5" />
                </span>
                {t.hero.pill}
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.3] sm:text-5xl lg:text-[44px] 2xl:text-[54px]">
                {t.hero.title}
                <br />
                <span className="relative inline-block">
                  <span className="text-spark">{t.hero.titleAccent}</span>
                  <svg className="absolute -bottom-3 start-0 h-4 w-[110%]" viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M4 16 C80 2 200 0 296 10" stroke="#22D3EE" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>
              </h1>
              <p className="mt-9 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
                {t.hero.leadStart}
                <b className="text-gold">{t.hero.leadBold}</b>
                {t.hero.leadEnd}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <Soon label={t.soon} className="btn-spark inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-bold sm:text-lg">
                  {t.hero.primary} <span aria-hidden="true">{arrow}</span>
                </Soon>
              </div>
            </div>
            <div className="hidden lg:flex lg:justify-end lg:ps-16">
              <div className="w-full max-w-[580px]">
                <HeroProgress locale={locale} idPrefix="hp-lg" />
              </div>
            </div>
          </div>
          {/* Phones: progress visual below the text */}
          <div className="mx-auto mt-12 w-full max-w-xl px-4 lg:hidden">
            <HeroProgress locale={locale} idPrefix="hp-sm" />
          </div>
          {/* Purple wave at the bottom of the hero */}
          <svg className="mt-6 block h-16 w-full sm:h-24" viewBox="0 0 1200 100" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <linearGradient id="heroWave" x1="0" x2="1">
                <stop offset="0" stopColor="#7C4DFF" stopOpacity="0" />
                <stop offset=".6" stopColor="#7C4DFF" stopOpacity=".55" />
                <stop offset="1" stopColor="#E0399A" stopOpacity=".6" />
              </linearGradient>
            </defs>
            <path d="M0 100 C300 60 700 10 1200 30 V100Z" fill="url(#heroWave)" />
          </svg>
        </section>


        {/* How it works */}
<HowJourney locale={locale} title={t.how.title} subtitle={t.how.subtitle} steps={t.how.steps} />

        {/* Why us */}
        <WhyOrbit locale={locale} title={t.why.title} subtitle={t.why.subtitle} items={t.why.items} />

        {/* Find the right coach (working filter demo) */}
        <CoachFinder locale={locale} />

        {/* Free trial: launch-gift ticket */}
        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-8">
          <div className="relative grid items-center gap-12 overflow-hidden rounded-[36px] border border-white/10 bg-linear-to-br from-violet/30 via-night-2 to-magenta/20 p-8 sm:p-12 lg:grid-cols-[1fr_auto]">
            <div className="glow -start-20 -top-20 h-80 w-80 bg-flame opacity-30" />
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-sm font-bold text-gold">
                <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                  <rect x="3" y="9" width="18" height="4" rx="1" fill="currentColor" />
                  <path d="M5 13h14v8H5zM12 9v12" fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d="M12 9C10 4 6 5 7 7.5S12 9 12 9Zm0 0c2-5 6-4 5-1.5S12 9 12 9Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
                {t.trial.badge}
              </span>
              <h2 className="mt-5 text-4xl font-extrabold sm:text-5xl">
                {t.trial.titleStart}
                <span className="text-spark">{t.trial.titleAccent}</span>
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-mist">{t.trial.body}</p>
              <Soon label={t.soon} className="btn-spark mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 text-lg font-bold">
                {t.trial.cta} <span aria-hidden="true">{arrow}</span>
              </Soon>
            </div>

            {/* Ticket */}
            <div className="tk-wrap relative mx-auto w-full max-w-[400px] lg:me-6" aria-hidden="true">
              <div className="tk relative">
                <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-flame/30 blur-xl" />
                <div className="tk-shine relative flex overflow-hidden rounded-3xl bg-linear-to-br from-gold to-flame text-plum shadow-2xl">
                  <div className="min-w-0 flex-1 p-5 sm:p-7">
                    <p className="text-[10px] font-bold tracking-wider whitespace-nowrap opacity-70 sm:text-sm" dir="ltr">CONVERSATION SPARK</p>
                    <p className="mt-2 text-xl font-extrabold whitespace-nowrap sm:text-3xl">{t.trial.ticket}</p>
                    <div className="mt-4 flex items-end gap-2.5">
                      <span className="text-6xl leading-none font-extrabold">0</span>
                      <span className="pb-1 text-lg font-bold">{t.trial.currency}</span>
                      <span className="pb-1.5 text-lg font-bold line-through opacity-50">75</span>
                    </div>
                  </div>
                  <div className="relative flex w-20 flex-col items-center justify-center border-s-[3px] border-dashed border-plum/30 p-4 text-center sm:w-28">
                    <span className="absolute -top-4 -start-4 h-8 w-8 rounded-full bg-night-2" />
                    <span className="absolute -bottom-4 -start-4 h-8 w-8 rounded-full bg-night-2" />
                    <span className="text-4xl leading-none font-extrabold">25</span>
                    <span className="mt-1 text-sm font-bold">{t.trial.minutes}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* For coaches: phone with live notifications */}
        <section id="coaches" className="mx-auto max-w-7xl scroll-mt-6 px-4 pt-6 pb-20 sm:px-8">
          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[#070926]">
            <div className="absolute -top-40 end-[-10%] h-[520px] w-[620px] rounded-full bg-cyan/25 blur-[120px]" />
            <div className="absolute -bottom-40 end-[25%] h-[420px] w-[520px] rounded-full bg-violet/35 blur-[120px]" />
            <div className="absolute inset-0 opacity-[.07]" style={{ backgroundImage: "radial-gradient(#fff 1px, transparent 1px)", backgroundSize: "22px 22px" }} />

            <div className="relative grid items-center gap-6 px-6 py-12 sm:px-14 sm:py-16 lg:grid-cols-[1.05fr_1fr]">
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/10 px-4 py-1.5 text-sm font-bold text-cyan">
                  <i className="h-2 w-2 animate-pulse rounded-full bg-cyan shadow-[0_0_10px_#22d3ee]" />
                  {t.coaches.badge}
                </span>
                <h2 className="mt-6 text-4xl leading-[1.5] font-extrabold sm:text-[52px]">
                  {t.coaches.headline}
                  <br />
                  <span className="bg-linear-to-l from-cyan via-[#93c5fd] to-violet bg-clip-text text-transparent ltr:bg-linear-to-r">
                    {t.coaches.headlineAccent}
                  </span>
                </h2>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-mist">{t.coaches.body}</p>
                <Soon
                  label={t.soon}
                  className="mt-8 inline-flex items-center gap-3 rounded-full bg-linear-to-l from-cyan to-[#60a5fa] px-8 py-4 text-lg font-bold text-night shadow-[0_12px_40px_rgba(34,211,238,.4)]"
                >
                  {t.coaches.cta}
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-night/15" aria-hidden="true">{arrow}</span>
                </Soon>
                <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/10 pt-6">
                  {t.coaches.stats.map((st) => (
                    <div key={st.l}>
                      <p className="text-3xl font-extrabold" dir="ltr">{st.n}</p>
                      <p className="mt-1 text-sm text-haze">{st.l}</p>
                    </div>
                  ))}
                </div>
              </div>
              <CoachPhone p={t.coaches.phone} />
            </div>
          </div>
        </section>
      </main>

      <footer className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-[#9a9dd0] sm:flex-row sm:px-8">
          <Image src="/logo-horizontal.svg" alt="Conversation Spark" width={146} height={36} className="h-9 w-[146px]" />
          <span>{t.footer.links.join(" · ")}</span>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  );
}
