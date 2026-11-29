# মিতালি (Mitali) — মাছ চাষির AI বন্ধু

> **Round 1 Status:** Static, clickable frontend mockup (`NEXT_PUBLIC_USE_MOCK=true`). Backend & live AI integration are scheduled for Phases 1–3.

**"কম খাবারে বেশি মাছ, রাতে মাছ মরা বন্ধ।"**
A Bangla-first, voice-first, mobile-ready PWA for smallholder pond fish farmers in Bangladesh.

---

## Problem
Smallholder pond farmers in Bangladesh (Mymensingh, Jashore, Cumilla, etc.) regularly lose money to two preventable problems: <!-- TODO: add sourced statistic -->
1. **Over- or under-feeding:** Without regular biomass calculation and FCR tracking, expensive feed is wasted or fish grow slowly.
2. **Overnight dissolved-oxygen crashes:** Cloudy days followed by warm, calm nights cause sudden dawn fish kills.

## Solution
**Mitali (মিতালি)** turns complex aquaculture science into simple daily Bangla guidance:
- **আজকের খাবার (Smart Feed Planner):** Daily kg, bags (বস্তা), meal times, and plain-Bangla explanations.
- **রাতের অক্সিজেন ঝুঁকি (Oxygen Crash Predictor):** 0–100 risk gauge with point-by-point factor breakdown and night action steps.
- **ভয়েস লগিং (🎤 বলুন):** Speak feed logs in Bangla/Banglish with a confirmation card before saving.
- **টেস্ট স্ট্রিপ ও রোগ শনাক্তকরণ:** Photo-based pH/ammonia strip reading and fish disease guidance with withdrawal-period warnings and Upazila Fisheries Officer CTAs.
- **বৃদ্ধি ও FCR চার্ট:** Actual vs. projected growth and weekly FCR vs. target band.
- **পাইলট রোডম্যাপ (Pilot):** Feed-on-Credit score, Market & Harvest timing, Aratdar booking, Safe Fish QR traceability, and Upazila outbreak map.

## SDG Alignment
- **SDG 2.3 (Primary):** Double agricultural productivity and incomes of small-scale food producers through data-driven feeding and reduced mortality.
- **SDG 2.4:** Sustainable food production systems that reduce feed waste and water pollution.
- **SDG 3.9 (Bonus):** Curated, non-antibiotic-first disease guidance with withdrawal-period warnings for safer food.

## Tech Stack
- **Frontend (Phase 0):** Next.js (App Router, static export), TypeScript, Tailwind CSS, Recharts, Lucide Icons, `Hind Siliguri` Bangla font, PWA manifest.
- **Backend (Phase 1+):** FastAPI, SQLModel, SQLite/Postgres, Open-Meteo weather API, OpenAI SDK behind `AIProvider` abstraction.

## Screenshots
> _Placeholder: Add mobile screenshots (360×740) of Home, Feed, Oxygen, and Disease screens here._

## How to Run Locally (Frontend Mockup)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:3000` in your browser (recommended mobile viewport: `360×740`).

To build the static export (`frontend/out/`):

```bash
cd frontend
npm run build
```

## Roadmap
- **Phase 0 (Done):** Round 1 static clickable mockup + PWA manifest + static export.
- **Phase 1:** FastAPI backend, SQLModel DB, deterministic biomass/feed/FCR engines + pytest.
- **Phase 2:** Live Open-Meteo weather + Oxygen Crash Predictor + daily 4 PM alerts.
- **Phase 3:** OpenAI voice logging, test strip vision, disease checker, and Bangla RAG assistant.
- **Phase 4–5:** Demo mode, live deployment (Vercel + Render/Railway), offline hardening, final QA.
