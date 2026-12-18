# Marcelo Boff — Portfolio

Personal website of [Marcelo Boff](https://marcelo-boff.vercel.app), full stack developer (Toptal Top 3%).

## Goal

A simple, direct introduction to who I am professionally: experience, day-to-day stack, education and certifications, plus a way to get in touch about new projects. The site is bilingual (English and Portuguese).

## How it's built

- **Next.js 16** (App Router) with **React 19** and **TypeScript**
- **Tailwind CSS v4** for styling
- Localized routes under `src/app/[lang]` (`/en` and `/br`); all copy lives in `src/lib/dictionaries`
- Hand-written animations with CSS and `IntersectionObserver`, no animation libraries, respecting the system's reduced-motion setting
- Contact form that sends email through an API route (`src/app/api/contact`)
- Deployed on **Vercel**

## Running locally

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

For the contact form to work, create a `.env.local` with:

```
GMAIL_EMAIL=your-email@gmail.com
GMAIL_PASSWORD=your-app-password
```
