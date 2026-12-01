import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dirOf, isLocale, type Locale } from "@/i18n/config";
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

// Floating words over the hero illustration, translated per language.
const artWordStyles = [
  { pos: "left-[29%] top-[17%] -rotate-6", cls: "border-gold/80 bg-[#8a3d12]/60 text-white shadow-[0_0_28px_rgba(245,124,31,.65)]" },
  { pos: "left-[44%] top-[30%]", cls: "border-[#b38cff] bg-violet/45 text-white shadow-[0_0_28px_rgba(124,77,255,.7)]" },
  { pos: "left-[73%] top-[20%] rotate-3", cls: "border-cyan/80 bg-[#0b3a5c]/60 text-cyan-50 shadow-[0_0_28px_rgba(34,211,238,.6)]" },
];

function HeroArt({ alt, words, priority = false, sizes }: { alt: string; words: string[]; priority?: boolean; sizes: string }) {
  return (
    <div className="@container relative h-full w-full">
      <Image
        src="/hero-illustration-clean.webp"
        alt={alt}
        fill
        sizes={sizes}
        className="object-contain"
        style={{
          maskImage: "radial-gradient(closest-side at 50% 54%, #000 80%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(closest-side at 50% 54%, #000 80%, transparent 100%)",
        }}
        priority={priority}
      />
      {words.map((word, i) => (
        <span
          key={word}
          aria-hidden="true"
          className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 px-[3.2cqw] py-[1.2cqw] text-[4.2cqw] leading-tight font-extrabold whitespace-nowrap backdrop-blur-sm ${artWordStyles[i].pos} ${artWordStyles[i].cls}`}
        >
          {word}
        </span>
      ))}
    </div>
  );
}

function Soon({ label, className, children }: { label: string; className: string; children: React.ReactNode }) {
  return (
    <span title={label} aria-disabled="true" className={`cursor-not-allowed select-none ${className}`}>
      {children}
    </span>
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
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
              className="rounded-full px-3 py-2 text-sm font-semibold text-mist hover:text-gold"
            >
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
        {/* Hero: ED's illustration on the left, text on the right */}
        <section className="relative lg:-mt-[88px]">
          <div
            className="absolute bottom-0 left-0 hidden aspect-[950/869] h-[90%] lg:block xl:left-[2%]"
          >
            <HeroArt alt={t.hero.imageAlt} words={t.hero.artWords} sizes="50vw" priority />
          </div>
          {/* Soft blend of the image's bottom edge into the page */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-28 bg-linear-to-b from-transparent to-night lg:block" />
          <div dir="ltr" className="relative mx-auto grid max-w-7xl items-center px-4 pt-6 sm:px-8 lg:min-h-[min(56.3vw,860px)] lg:grid-cols-[54fr_46fr] lg:pt-[88px]">
            <div className="hidden lg:block" />
            <div dir={dirOf(locale)} className="lg:py-10">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-violet/70 bg-violet/15 py-1.5 ps-1.5 pe-4 text-sm text-[#e8e6ff]">
                <span className="btn-spark grid h-6 w-6 place-items-center rounded-full">
                  <Bolt className="h-3.5 w-3.5" />
                </span>
                {t.hero.pill}
              </span>
              <h1 className="mt-6 text-4xl font-extrabold leading-[1.3] sm:text-5xl lg:text-[44px] 2xl:text-[54px]">
                {t.hero.title}
                <br />
                <span className="text-spark">{t.hero.titleAccent}</span>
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
              <div className="mt-10 grid grid-cols-2 gap-y-5 sm:flex sm:gap-0 lg:grid lg:max-w-md lg:gap-x-6 lg:gap-y-4">
                {t.hero.ticks.map((tick, i) => (
                  <div
                    key={tick}
                    className="flex items-center gap-2.5 text-sm leading-snug whitespace-pre-line text-mist sm:border-s sm:border-white/20 sm:px-5 sm:first:border-0 sm:first:ps-0 lg:border-0 lg:px-0"
                  >
                    {tickIcons[i]}
                    {tick}
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* Phones: same illustration below the text */}
          <div className="mx-auto mt-10 aspect-[950/869] w-full max-w-xl lg:hidden">
            <HeroArt alt={t.hero.imageAlt} words={t.hero.artWords} sizes="100vw" />
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-b from-transparent to-night lg:hidden" />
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
