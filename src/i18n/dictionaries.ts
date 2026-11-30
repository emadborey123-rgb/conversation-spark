import type { Locale } from "./config";

const ar = {
  meta: {
    title: "Conversation Spark | اتكلم إنجليزي بثقة",
    description:
      "منصة لممارسة التحدث بالإنجليزية في جلسات فردية مع مدربين محترفين، 25 أو 50 دقيقة، من أي مكان.",
  },
  nav: {
    how: "إزاي بتشتغل",
    why: "ليه إحنا",
    coaches: "للمدربين",
    login: "تسجيل الدخول",
    switchLang: "English",
  },
  hero: {
    badge: "قريباً في مصر والخليج",
    title: "اتكلم إنجليزي بثقة.",
    titleAccent: "جلسة واحدة كل مرة.",
    subtitle:
      "احجز جلسة محادثة فردية مع مدرب محترف، 25 أو 50 دقيقة، جوه المنصة ومن غير أي برامج إضافية. ركّز على الكلام، مش على القواعد.",
    primary: "سجّل اهتمامك",
    secondary: "إزاي بتشتغل؟",
    note: "أول جلسة تجريبية مجانية عند الإطلاق.",
  },
  how: {
    title: "إزاي بتشتغل",
    steps: [
      {
        title: "اختار مدربك",
        body: "اتصفح المدربين، وشوف فيديو التعريف والتقييمات والسعر، واختار اللي يناسبك.",
      },
      {
        title: "احجز معادك",
        body: "اختار جلسة 25 أو 50 دقيقة في الوقت اللي يناسبك، وادفع بالكارت بأمان.",
      },
      {
        title: "اتكلم واتطوّر",
        body: "ادخل الجلسة بالفيديو من الموقع مباشرة، واتكلم براحتك مع مدرب بيساعدك تتطور.",
      },
    ],
  },
  why: {
    title: "ليه Conversation Spark؟",
    items: [
      {
        title: "كلام بس",
        body: "الجلسات معمولة عشان تتكلم. مش محاضرات ولا واجبات.",
      },
      {
        title: "مدربين مختارين بعناية",
        body: "كل مدرب بيقدّم بياناته وشهادته أو خبرته وفيديو تعريف قبل ما يتقبل.",
      },
      {
        title: "فيديو جوه المنصة",
        body: "مش محتاج Zoom ولا أي برنامج. الجلسة بتشتغل من المتصفح.",
      },
      {
        title: "دفع آمن وحقك محفوظ",
        body: "لو المدرب ماحضرش أو لغيت قبلها بـ 24 ساعة، فلوسك بترجعلك.",
      },
    ],
  },
  coaches: {
    title: "إنت مدرب إنجليزي؟",
    body: "حدد سعرك بنفسك، واشتغل في المواعيد اللي تناسبك، واستلم أرباحك على InstaPay أو المحفظة أو التحويل البنكي.",
    cta: "قدّم كمدرب",
  },
  soon: "قريباً",
  footer: {
    rights: "جميع الحقوق محفوظة.",
    tagline: "منصة ممارسة التحدث بالإنجليزية.",
  },
};

type Dictionary = typeof ar;

const en: Dictionary = {
  meta: {
    title: "Conversation Spark | Speak English with confidence",
    description:
      "Practice speaking English in 1:1 sessions with professional coaches. 25 or 50 minutes, from anywhere.",
  },
  nav: {
    how: "How it works",
    why: "Why us",
    coaches: "For coaches",
    login: "Log in",
    switchLang: "العربية",
  },
  hero: {
    badge: "Coming soon to Egypt and the Gulf",
    title: "Speak English with confidence.",
    titleAccent: "One session at a time.",
    subtitle:
      "Book a 1:1 conversation session with a professional coach, 25 or 50 minutes, right inside the platform with nothing to install. Focus on speaking, not grammar drills.",
    primary: "Join the waitlist",
    secondary: "How does it work?",
    note: "Your first trial session is free at launch.",
  },
  how: {
    title: "How it works",
    steps: [
      {
        title: "Pick your coach",
        body: "Browse coaches, watch their intro video, read reviews, compare prices and choose the one for you.",
      },
      {
        title: "Book a time",
        body: "Choose a 25 or 50 minute session at a time that suits you, and pay securely by card.",
      },
      {
        title: "Talk and grow",
        body: "Join the video session straight from the website and speak freely with a coach who helps you improve.",
      },
    ],
  },
  why: {
    title: "Why Conversation Spark?",
    items: [
      {
        title: "All about speaking",
        body: "Sessions are built for you to talk. No lectures, no homework.",
      },
      {
        title: "Vetted coaches",
        body: "Every coach submits their details, a certificate or experience, and an intro video before approval.",
      },
      {
        title: "Video inside the platform",
        body: "No Zoom, nothing to install. Sessions run in your browser.",
      },
      {
        title: "Secure payment, fair refunds",
        body: "If your coach doesn't show up, or you cancel 24 hours ahead, you get your money back.",
      },
    ],
  },
  coaches: {
    title: "Are you an English coach?",
    body: "Set your own price, teach on your own schedule, and get paid via InstaPay, e-wallet or bank transfer.",
    cta: "Apply as a coach",
  },
  soon: "Soon",
  footer: {
    rights: "All rights reserved.",
    tagline: "The English speaking practice platform.",
  },
};

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
