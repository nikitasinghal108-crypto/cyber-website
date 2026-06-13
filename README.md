# THREATIQ

**Transform Employees Into Human Firewalls**

Enterprise cybersecurity training platform built with Next.js 15, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion, and Recharts.

## Features

- **Landing Page** — Hero, features, company logos, product showcase, CTA
- **Dashboard** — Security readiness, threat mastery, charts, streaks
- **Threat Library** — 8 interactive threat category cards
- **Inbox Defender** — Phishing email classification simulator
- **Password Lab** — Live strength analysis with entropy & crack time
- **Social Engineering** — Scenario-based multiple-choice training
- **Challenge Hub** — Badges, achievements, XP, levels, streaks
- **Threat Assessment** — 20-question security readiness test
- **Analytics** — Executive reporting with Recharts
- **Certification** — Print-friendly completion certificate

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Authentication

Frontend-only auth using `localStorage`. Each user gets an isolated profile with security score, XP, assessment progress, and certificate data.

| Route | Description |
|-------|-------------|
| `/sign-in` | Sign in to existing account |
| `/sign-up` | Create new account |
| `/forgot-password` | Reset password |
| `/profile` | View and edit profile |

Dashboard routes require login. Session persists across page refreshes.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- shadcn/ui components
- Framer Motion
- Lucide React
- Recharts

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   └── (app)/                # Dashboard layout group
│       ├── dashboard/
│       ├── threat-library/
│       ├── inbox-defender/
│       ├── password-lab/
│       ├── social-engineering/
│       ├── challenge-hub/
│       ├── threat-assessment/
│       ├── analytics/
│       └── certification/
├── components/
│   ├── ui/                   # shadcn/ui primitives
│   ├── layout/               # Sidebar, topbar, nav
│   └── shared/               # Reusable components
├── lib/
│   ├── data/                 # Dummy data
│   ├── password-utils.ts     # Frontend password analysis
│   └── utils.ts
└── types/
```

## Design System

| Token | Value |
|-------|-------|
| Background | `#050816` |
| Secondary BG | `#0B1120` |
| Card BG | `rgba(14,19,39,0.75)` |
| Primary Purple | `#8B5CF6` |
| Electric Blue | `#3B82F6` |
| Cyan Accent | `#06B6D4` |
