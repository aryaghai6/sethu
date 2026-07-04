# SETHU — Strength · Energy · Tracking · Health · Unified

> One app for how Indians actually eat and train.

Built in public · Day 1 of 30

---

## What it is

A unified fitness and nutrition tracker built specifically for Indian users — Indian portion units (katori, roti, glass), full micronutrient tracking (iron, B12, calcium, vitamin D), composite meal logging, and strength training with PR detection and auto-progression. No paywall on core features.

## Stack

| Layer       | Tech                          |
|-------------|-------------------------------|
| Frontend    | Next.js 14 (App Router) + TypeScript |
| Styling     | Tailwind CSS                  |
| Backend     | Next.js API Routes            |
| Database    | Supabase (Postgres + Auth + Storage) |
| State       | Zustand + TanStack React Query |
| Charts      | Recharts                      |
| Camera/AI   | GPT-4o Vision (Day 19)        |
| Deploy      | Vercel                        |

## Getting started

```bash
# 1. Clone
git clone https://github.com/your-username/rasa.git
cd rasa

# 2. Install
npm install

# 3. Set up env
cp .env.example .env.local
# Fill in your Supabase URL, anon key, and service role key

# 4. Set up database
# Go to supabase.com → your project → SQL Editor
# Paste and run: supabase/schema.sql

# 5. Run
npm run dev
```

## 30-day build plan

| Phase | Days | Focus |
|-------|------|-------|
| Foundation | 1–7 | Schema, auth, core logging UI |
| Core features | 8–21 | PR detection, recipes, dashboard, camera logging |
| Polish | 22–29 | Mobile UX, offline, testing |
| Launch | 30 | Ship v1 |

## Folder structure

```
src/
├── app/
│   ├── (auth)/          # login, signup
│   ├── (app)/           # dashboard, workout, nutrition, progress, profile
│   └── api/             # Next.js API routes
├── components/
│   ├── ui/              # StatCard, EmptyState, SectionHeader
│   ├── dashboard/       # MacroRing, MicroNutrientPanel, QuickActions
│   ├── workout/         # SetLogger, RestTimer, ExercisePicker
│   └── nutrition/       # FoodSearch, MealCard, RecipeBuilder
├── lib/
│   ├── supabase/        # browser, server, middleware clients
│   ├── stores/          # Zustand stores
│   ├── hooks/           # custom React hooks
│   ├── utils/           # epley, plate calculator, nutrient scaling
│   ├── types/           # TypeScript interfaces
│   └── constants/       # ICMR RDAs, volume targets, unit labels
└── styles/
    └── globals.css
```

## Building in public

Follow the build on LinkedIn: [your profile link]

---

**Day 1 deliverable:** Repo scaffolded, schema written, auth + dashboard skeleton live.
