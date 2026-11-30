import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

const stepColors = ["bg-gold", "bg-spark", "bg-cyan"];

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const other: Locale = locale === "ar" ? "en" : "ar";

  return (
    <div className={locale === "en" ? "font-en" : ""}>
      {/* Header */}
      <header className="sticky top-0 z-20 bg-navy/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link href={`/${locale}`} className="flex items-center gap-2">
            <Image
              src="/logo.png"
              alt="Conversation Spark"
              width={56}
              height={45}
              className="h-10 w-auto rounded-md"
              priority
            />
            <span className="hidden text-lg font-bold text-white sm:inline" dir="ltr">
              Conversation Spark
            </span>
          </Link>
          <div className="hidden items-center gap-6 text-sm text-white/80 md:flex">
            <a href="#how" className="hover:text-gold">{t.nav.how}</a>
            <a href="#why" className="hover:text-gold">{t.nav.why}</a>
            <a href="#coaches" className="hover:text-gold">{t.nav.coaches}</a>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href={`/${other}`}
              className="rounded-full border border-white/25 px-3 py-1.5 text-sm text-white hover:border-gold hover:text-gold"
            >
              {t.nav.switchLang}
            </Link>
            <span
              title={t.soon}
              className="cursor-not-allowed rounded-full bg-gold px-4 py-1.5 text-sm font-bold text-navy opacity-90"
            >
              {t.nav.login}
            </span>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden bg-navy text-white">
          <div className="pointer-events-none absolute -top-32 start-[-10%] h-96 w-96 rounded-full bg-spark/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 end-[-10%] h-96 w-96 rounded-full bg-cyan/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
            <div>
              <span className="inline-block rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 text-sm text-cyan">
                {t.hero.badge}
              </span>
              <h1 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
                {t.hero.title}
                <br />
                <span className="bg-linear-to-l from-gold to-spark bg-clip-text text-transparent">
                  {t.hero.titleAccent}
                </span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                {t.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <span
                  title={t.soon}
                  className="cursor-not-allowed rounded-full bg-gold px-6 py-3 font-bold text-navy shadow-lg shadow-gold/20"
                >
                  {t.hero.primary}
                </span>
                <a
                  href="#how"
                  className="rounded-full border border-white/30 px-6 py-3 font-medium text-white hover:border-cyan hover:text-cyan"
                >
                  {t.hero.secondary}
                </a>
              </div>
              <p className="mt-4 text-sm text-white/60">{t.hero.note}</p>
            </div>
            <div className="flex justify-center">
              <Image
                src="/logo.png"
                alt=""
                width={640}
                height={512}
                className="w-full max-w-md rounded-3xl"
                priority
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-20">
          <h2 className="text-center text-3xl font-bold">{t.how.title}</h2>
          <ol className="mt-10 grid gap-6 md:grid-cols-3">
            {t.how.steps.map((step, i) => (
              <li key={step.title} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5">
                <span
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-navy ${stepColors[i]}`}
                >
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 leading-relaxed text-ink/70">{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* Why us */}
        <section id="why" className="scroll-mt-20 bg-white py-16 md:py-20">
          <div className="mx-auto max-w-6xl px-4">
            <h2 className="text-center text-3xl font-bold">{t.why.title}</h2>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {t.why.items.map((item) => (
                <div key={item.title} className="rounded-2xl border border-black/5 bg-paper p-6">
                  <div className="h-1 w-10 rounded-full bg-linear-to-l from-gold to-spark" />
                  <h3 className="mt-4 text-xl font-bold">{item.title}</h3>
                  <p className="mt-2 leading-relaxed text-ink/70">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* For coaches */}
        <section id="coaches" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-20">
          <div className="rounded-3xl bg-navy px-6 py-12 text-center text-white md:px-16">
            <h2 className="text-3xl font-bold">{t.coaches.title}</h2>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{t.coaches.body}</p>
            <span
              title={t.soon}
              className="mt-8 inline-block cursor-not-allowed rounded-full bg-spark px-6 py-3 font-bold text-navy"
            >
              {t.coaches.cta}
            </span>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-ink/60 sm:flex-row">
          <span>
            <span dir="ltr">Conversation Spark</span> · {t.footer.tagline}
          </span>
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
        </div>
      </footer>
    </div>
  );
}
