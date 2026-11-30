# Conversation Spark

English speaking practice marketplace: learners book 1:1 video sessions (25 or 50 min) with coaches. Arabic (RTL, default) and English.

## Stack
- Next.js (App Router) + Tailwind CSS, hosted on Vercel
- Supabase (auth, database, storage), from phase 2
- Daily (in-platform video), from phase 4
- Paymob (card payments, EGP + USD), from phase 5

## Run locally
```bash
npm install
cp .env.example .env.local   # fill in values when needed
npm run dev                  # http://localhost:3000 -> redirects to /ar
```

## Structure
- `src/app/[locale]/` pages per language (`/ar`, `/en`)
- `src/i18n/` languages and translated text
