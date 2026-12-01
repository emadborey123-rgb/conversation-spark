import type { Locale } from "./config";

const ar = {
  meta: {
    title: "Conversation Spark | بطّل تذاكر إنجليزي، ابدأ تتكلمه",
    description:
      "جلسات محادثة إنجليزي فردية مع مدربين حقيقيين، 25 أو 50 دقيقة، بالفيديو جوه المنصة. لمصر والخليج.",
  },
  nav: {
    home: "الرئيسية",
    how: "إزاي بتشتغل",
    why: "ليه إحنا",
    coaches: "انضم كمدرب",
    switchLang: "English",
    login: "دخول",
    signup: "حساب جديد",
  },
  hero: {
    pill: "رحلتك للطلاقة تبدأ بمحادثة",
    title: "بطّل تذاكر إنجليزي.",
    titleAccent: "ابدأ تتكلمه.",
    leadStart: "جلسات محادثة فردية مع مدربين حقيقيين، 25 أو 50 دقيقة، تبني ثقتك وتطلق ",
    leadBold: "طلاقتك في الإنجليزية",
    leadEnd: "، مهما كان مستواك.",
    primary: "احجز جلستك المجانية",
  },
  how: {
    title: "إزاي بتشتغل الجلسات",
    subtitle: "تلات خطوات من التسجيل لأول محادثة.",
    steps: [
      {
        title: "اختار مدربك",
        body: "صفّي المدربين حسب هدفك وسعرك، وشوف فيديو التعريف قبل ما تحجز.",
      },
      {
        title: "احجز معادك",
        body: "جلسة 25 أو 50 دقيقة في الوقت اللي يناسبك، والدفع بالكارت بأمان.",
      },
      {
        title: "اتكلم جوه المنصة",
        body: "الجلسة فيديو من المتصفح مباشرة، من غير أي برامج إضافية.",
      },
    ],
  },
  why: {
    title: "ليه Conversation Spark؟",
    subtitle: "معمولة عشان تتكلم، مش عشان تذاكر.",
    items: [
      { title: "كلام بس", body: "مفيش محاضرات ولا واجبات. الجلسة كلها ليك عشان تتكلم." },
      { title: "مدربين مختارين بعناية", body: "كل مدرب بيقدّم بياناته وشهادته أو خبرته وفيديو تعريف قبل ما يتقبل." },
      { title: "إنت اللي تختار السعر", body: "كل مدرب بيحدد سعره، فتلاقي اللي يناسب ميزانيتك." },
      { title: "فلوسك محفوظة", body: "لو المدرب ماحضرش أو لغيت قبلها بـ 24 ساعة، فلوسك بترجعلك." },
    ],
  },
  trial: {
    titleStart: "أول جلسة ",
    titleAccent: "علينا.",
    body: "جلسة تجريبية مجانية 25 دقيقة عند الإطلاق، تتعرف فيها على المنصة وتختبر مستواك.",
    cta: "ابدأ دلوقتي",
    badge: "هدية الإطلاق",
    ticket: "جلسة مجانية",
    currency: "ج.م",
    minutes: "دقيقة",
  },
  coaches: {
    title: "إنت مدرب إنجليزي؟",
    body: "حدد سعرك بنفسك، واشتغل في المواعيد اللي تناسبك، واستلم أرباحك على InstaPay أو المحفظة أو التحويل البنكي.",
    cta: "قدّم كمدرب",
    badge: "قريباً: التقديم للمدربين",
    headline: "علّم إنجليزي",
    headlineAccent: "على طريقتك.",
    stats: [
      { n: "75%", l: "من سعر الجلسة ليك" },
      { n: "3", l: "طرق لاستلام أرباحك" },
      { n: "25/50", l: "دقيقة لكل جلسة" },
    ],
    phone: {
      hello: "أهلاً بيك 👋",
      today: "جدولك النهارده",
      session: "جلسة محادثة",
      times: ["5:00 م · 25 د", "7:30 م · 50 د", "9:00 م · 25 د"],
      priceLabel: "سعر جلستك",
      price: "150",
      currency: "ج.م",
      booking: "حجز جديد",
      bookingSub: "طالب من الرياض · 25 د",
      paid: "وصلت أرباحك",
      paidSub: "عبر InstaPay",
    },
  },
  soon: "قريباً",
  footer: {
    links: ["عن المنصة", "الشروط", "الخصوصية", "تواصل معنا"],
  },
};

type Dictionary = typeof ar;

const en: Dictionary = {
  meta: {
    title: "Conversation Spark | Stop studying English. Start speaking it.",
    description:
      "1:1 English conversation sessions with real coaches, 25 or 50 minutes, by video inside the platform. For Egypt and the Gulf.",
  },
  nav: {
    home: "Home",
    how: "How it works",
    why: "Why us",
    coaches: "Become a coach",
    switchLang: "العربية",
    login: "Log in",
    signup: "Sign up",
  },
  hero: {
    pill: "Fluency starts with a conversation",
    title: "Stop studying English.",
    titleAccent: "Start speaking it.",
    leadStart: "1:1 conversation sessions with real coaches, 25 or 50 minutes, that build your confidence and unlock ",
    leadBold: "your English fluency",
    leadEnd: ", whatever your level.",
    primary: "Book your free session",
  },
  how: {
    title: "How sessions work",
    subtitle: "Three steps from sign-up to your first conversation.",
    steps: [
      {
        title: "Pick your coach",
        body: "Filter coaches by goal and price, and watch their intro video before you book.",
      },
      {
        title: "Book a time",
        body: "A 25 or 50 minute session whenever suits you, with secure card payment.",
      },
      {
        title: "Talk inside the platform",
        body: "Sessions run by video right in your browser, nothing to install.",
      },
    ],
  },
  why: {
    title: "Why Conversation Spark?",
    subtitle: "Built for speaking, not studying.",
    items: [
      { title: "All about speaking", body: "No lectures, no homework. The whole session is yours to talk." },
      { title: "Hand-picked coaches", body: "Every coach submits their details, a certificate or experience, and an intro video before approval." },
      { title: "You choose the price", body: "Each coach sets their own rate, so you find one that fits your budget." },
      { title: "Your money is safe", body: "If your coach doesn't show up, or you cancel 24 hours ahead, you get your money back." },
    ],
  },
  trial: {
    titleStart: "Your first session is ",
    titleAccent: "on us.",
    body: "A free 25 minute trial session at launch to explore the platform and check your level.",
    cta: "Get started",
    badge: "Launch gift",
    ticket: "Free session",
    currency: "EGP",
    minutes: "min",
  },
  coaches: {
    title: "Are you an English coach?",
    body: "Set your own price, teach on your own schedule, and get paid via InstaPay, e-wallet or bank transfer.",
    cta: "Apply as a coach",
    badge: "Coming soon: coach applications",
    headline: "Teach English",
    headlineAccent: "your way.",
    stats: [
      { n: "75%", l: "of every session is yours" },
      { n: "3", l: "ways to get paid" },
      { n: "25/50", l: "minute sessions" },
    ],
    phone: {
      hello: "Welcome back 👋",
      today: "Today's schedule",
      session: "Conversation",
      times: ["5:00 PM · 25 min", "7:30 PM · 50 min", "9:00 PM · 25 min"],
      priceLabel: "Your rate",
      price: "150",
      currency: "EGP",
      booking: "New booking",
      bookingSub: "Learner from Riyadh · 25 min",
      paid: "Payout sent",
      paidSub: "via InstaPay",
    },
  },
  soon: "Soon",
  footer: {
    links: ["About", "Terms", "Privacy", "Contact"],
  },
};

const dictionaries: Record<Locale, Dictionary> = { ar, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
