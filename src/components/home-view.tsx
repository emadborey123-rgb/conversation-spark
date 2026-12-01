import Image from "next/image";
import { HeroProgress } from "@/components/hero-progress";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

/* Small inline icons (decorative) */
const Bolt = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M13 0 L4 14 H11 L9 24 L20 9 H13Z" fill="currentColor" />
  </svg>
);


const tickIcons = [
  // vetted
  <svg key="a" viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
    <path d="M12 2 L15 9 L22 9.5 L16.5 14 L18.5 21 L12 17 L5.5 21 L7.5 14 L2 9.5 L9 9Z" fill="#FDBA2C" />
  </svg>,
  // calendar
  <svg key="b" viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
    <rect x="3" y="5" width="18" height="15" rx="3" fill="none" stroke="#7C4DFF" strokeWidth="2.2" />
    <path d="M3 10 H21 M8 3 V7 M16 3 V7" stroke="#7C4DFF" strokeWidth="2.2" />
  </svg>,
  // video
  <svg key="c" viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
    <rect x="2" y="6" width="14" height="12" rx="3" fill="none" stroke="#22D3EE" strokeWidth="2.2" />
    <path d="M16 10 L22 7 V17 L16 14Z" fill="#22D3EE" />
  </svg>,
  // shield
  <svg key="d" viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
    <path d="M12 3 L20 6 V12 C20 17 16 20 12 21 C8 20 4 17 4 12 V6Z" fill="#F57C1F" />
  </svg>,
];



const stepBadges = [
  "btn-spark",
  "bg-linear-to-br from-violet to-magenta text-white",
  "bg-cyan text-night",
];

const whyAccents = ["from-flame to-gold", "from-violet to-magenta", "from-cyan to-violet", "from-magenta to-flame"];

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
        <section className="relative lg:-mt-[88px]">
          <div className="relative mx-auto grid max-w-7xl items-center px-4 pt-6 sm:px-8 lg:min-h-[min(56.3vw,860px)] lg:grid-cols-[46fr_54fr] lg:pt-[88px]">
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
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist sm:text-xl">
                {t.hero.leadStart}
                <b className="text-gold">{t.hero.leadBold}</b>
                {t.hero.leadEnd}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                <Soon label={t.soon} className="btn-spark inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-bold sm:text-lg">
                  {t.hero.primary} <span aria-hidden="true">{arrow}</span>
                </Soon>
                <a
                  href="#how"
                  className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-white/55 px-6 py-3.5 text-base font-bold hover:border-gold hover:text-gold sm:text-lg"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                    <circle cx="12" cy="12" r="11" fill="none" stroke="currentColor" strokeWidth="1.6" />
                    <path d="M10 8 L16 12 L10 16Z" fill="currentColor" />
                  </svg>
                  {t.hero.secondary}
                </a>
              </div>
              <p className="mt-3 text-sm text-haze">{t.hero.soonNote}</p>
              <div className={`mt-10 grid grid-cols-2 gap-y-5 sm:flex sm:gap-0 ${locale === "en" ? "lg:grid lg:max-w-md lg:gap-x-6 lg:gap-y-4" : ""}`}>
                {t.hero.ticks.map((tick, i) => (
                  <div
                    key={tick}
                    className={`flex items-center gap-2.5 text-sm leading-snug whitespace-pre-line text-mist sm:border-s sm:border-white/20 sm:px-4 sm:first:border-0 sm:first:ps-0 ${locale === "en" ? "lg:border-0 lg:px-0" : "xl:px-5"}`}
                  >
                    {tickIcons[i]}
                    {tick}
                  </div>
                ))}
              </div>
            </div>
            <div className="hidden lg:block lg:ps-12">
              <HeroProgress locale={locale} idPrefix="hp-lg" />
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
        <section id="how" className="mx-auto max-w-7xl scroll-mt-6 px-4 py-16 sm:px-8 lg:py-20">
          <h2 className="text-3xl font-extrabold sm:text-4xl">{t.how.title}</h2>
          <p className="mt-2 text-haze">{t.how.subtitle}</p>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {t.how.steps.map((step, i) => (
              <li key={step.title} className="glass rounded-3xl p-7">
                <span className={`mb-5 grid h-13 w-13 place-items-center rounded-2xl rounded-es-sm text-2xl font-extrabold ${stepBadges[i]}`}>
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold sm:text-2xl">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-haze">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Why us */}
        <section id="why" className="relative mx-auto max-w-7xl scroll-mt-6 px-4 pb-16 sm:px-8 lg:pb-20">
          <div className="glow end-[-15%] top-10 h-[520px] w-[520px] bg-violet opacity-30" />
          <h2 className="relative text-3xl font-extrabold sm:text-4xl">{t.why.title}</h2>
          <p className="relative mt-2 text-haze">{t.why.subtitle}</p>
          <div className="relative mt-10 grid gap-6 sm:grid-cols-2">
            {t.why.items.map((item, i) => (
              <div key={item.title} className="glass rounded-3xl p-7">
                <div className={`h-1.5 w-12 rounded-full bg-linear-to-r ${whyAccents[i]}`} />
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-haze">{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Free trial */}
        <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-8">
          <div
            className="glass flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl p-8 sm:p-12 md:flex-row md:items-center"
            style={{
              background:
                "linear-gradient(120deg, rgba(124,77,255,.35), rgba(224,57,154,.25) 50%, rgba(245,124,31,.3))",
            }}
          >
            <div>
              <h2 className="text-3xl font-extrabold sm:text-4xl">
                {t.trial.titleStart}
                <span className="text-spark">{t.trial.titleAccent}</span>
              </h2>
              <p className="mt-3 max-w-xl text-lg text-mist">{t.trial.body}</p>
            </div>
            <Soon label={t.soon} className="btn-spark inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 text-lg font-bold">
              {t.trial.cta} <span aria-hidden="true">{arrow}</span>
            </Soon>
          </div>
        </section>

        {/* For coaches */}
        <section id="coaches" className="mx-auto max-w-7xl scroll-mt-6 px-4 pt-6 pb-20 sm:px-8">
          <div className="glass rounded-3xl px-6 py-12 text-center sm:px-16">
            <h2 className="text-3xl font-extrabold sm:text-4xl">{t.coaches.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-mist">{t.coaches.body}</p>
            <Soon label={t.soon} className="mt-8 inline-block rounded-full border-[1.5px] border-white/55 px-7 py-3 text-lg font-bold">
              {t.coaches.cta}
            </Soon>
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
