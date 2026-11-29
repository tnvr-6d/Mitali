# Mitali — AI Agent Prompts (Codex / Antigravity / Claude Code)

## 📌 Age eta porun (kivabe use korben)

1. Notun GitHub repo khulun (nam `mitali`, **Public**). Clone korun.
2. Ei kit-er shob file repo-r root-e copy korun:
   `AGENTS.md`, `CLAUDE.md`, `PROMPTS.md`, `.gitignore`, `docs/PROGRESS.md`, `backend/.env.example`
3. `backend/.env.example` copy kore `backend/.env` banan, ar sekhane **apnar OpenAI key** boshan.
   - ⚠️ `.env` **kokhono commit korben na**. `.gitignore`-e eta age thekei deya ache.
   - ⚠️ OpenAI dashboard-e ekta **monthly budget limit** set korun, jemon $10–20.
   - ⚠️ Key kokhono kono AI chat-e paste korben na. Agent-ke shudhu bolben "key `.env`-e ache".
4. Codex ba Antigravity khule repo folder open korun. Tarpor niche theke **ekta phase-er prompt** copy-paste korun.
5. Ek phase shesh hole:
   - nije run kore test korun
   - commit korun
   - tarpor porer phase-er prompt din
6. **Tool bodlate chaile** (Codex → Antigravity → Claude Code): kono shomossa nai. Shob tool `AGENTS.md` ar `docs/PROGRESS.md` pore bujhe nibe kothay kaj thamche. Shudhu "Continue prompt" ta din.
7. **Ek shathe 2 jon 2 agent chalale** alada branch-e kaj korun (jemon frontend ar backend), ar ekই file 2 jon edit korben na.

> Tip: Ekta prompt-e puro app chaben na. Phase dhore dhore din, protita phase-er por test korun. Etai "perfectly kaj kora"-r gopon kotha.

---

## 🔁 UNIVERSAL CONTINUE PROMPT (jekono tool, jekono shomoy)

```
Read AGENTS.md completely, then docs/PROGRESS.md.
Find the first unchecked task in the current phase and complete it.
Follow every Hard Rule in AGENTS.md section 0 (no secrets in code, AI only via backend,
no invented medicine doses, config-driven numbers, fallbacks for AI).
Before coding, write a short plan (max 8 bullets). Then implement, run the tests/build,
fix errors, and update docs/PROGRESS.md (tick boxes + a 2–3 line note of what you did,
what is left, and any known bug). Do not start the next phase unless I ask.
```

---

## PHASE 0 — Round 1 Static Mockup (deadline: Dec 5)

```
Read AGENTS.md fully. We are in PHASE 0: a static, clickable frontend mockup for the
Round 1 submission. NO backend, NO real AI calls yet.

Do this:
1. Create the monorepo structure from AGENTS.md section 4 (frontend/ and backend/ folders;
   backend can be just a placeholder README for now).
2. In frontend/: Next.js (App Router) + TypeScript + Tailwind, mobile-first (360px),
   Bangla font (Hind Siliguri or Noto Sans Bengali via next/font/google), PWA manifest + icons.
   Configure static export (output: 'export') so it can be deployed to Vercel or GitHub Pages.
3. Build ALL screens from AGENTS.md section 9, including the roadmap screens with a
   "পাইলট" badge. Use realistic mock data in src/mock/*.json for farmer
   "রহিম মিয়া, ত্রিশাল, ময়মনসিংহ" (pangas pond, 40 decimal, day 60).
4. All UI text in src/i18n/bn.json (Bangla) with en.json fallback; display Bangla digits.
5. src/lib/api.ts must be a typed client that reads mock JSON when
   NEXT_PUBLIC_USE_MOCK=true, so Phase 1 can switch to the real API without rewriting screens.
6. Simulated interactions so the demo feels alive:
   - 🎤 button: shows a recording animation, then a fake confirmation card
     "আজ ৭৫ কেজি খাবার (৩ বস্তা) — ঠিক আছে?"
   - Strip/disease photo upload: shows a 2-second "বিশ্লেষণ চলছে..." then a mock result.
   - Oxygen screen: gauge + factor breakdown with points (from mock).
7. Charts with Recharts: growth (actual vs projected), FCR trend vs target band.
8. Design: green/teal water theme, cards, big tap targets (≥48px), icons with labels,
   bottom navigation (হোম, খাবার, পানি, রোগ, সহকারী).
9. Write README.md (problem, solution, features, SDG 2.3 & 2.4, tech stack, roadmap,
   how to run, "Round 1: static mockup" note). Leave a placeholder for screenshots.
10. Make sure `npm run build` passes. Update docs/PROGRESS.md.
```

**Follow-up prompts (dorkar hole):**
```
Review every screen at 360x740. Fix overflow, tiny text, missing Bangla labels,
inconsistent spacing. Make the Home dashboard look like a polished fintech/agritech app.
```
```
Add a GitHub Actions workflow that builds the frontend and deploys the static export to
GitHub Pages on push to main. Handle basePath for the repo name.
```

---

## PHASE 1 — Backend Core + Engines

```
Read AGENTS.md and docs/PROGRESS.md. We are in PHASE 1.

1. Backend: FastAPI + SQLModel + SQLite (DATABASE_URL from env, Postgres-compatible),
   pydantic-settings config reading backend/.env. Create backend/.env.example
   (no real values) and requirements.txt.
2. Implement the data model from AGENTS.md section 5.
3. Auth: phone + 4-digit PIN (bcrypt hash) + JWT.
4. CRUD routers for ponds, batches, samples, feed-logs, mortality, water-tests, alerts.
5. Implement engines as PURE functions exactly per AGENTS.md section 6.1–6.3:
   biomass.py, feed_planner.py, fcr.py. All numbers come from JSON files in
   app/knowledge/ (feed_tables.json, species.json, water_thresholds.json) with
   "reviewed": false.
6. Endpoints: /batches/{id}/feed-plan, /batches/{id}/fcr, /batches/{id}/growth.
   Each returns an explanation_bn list so the UI can show WHY.
7. pytest tests for every engine: normal cases, edge cases (no sample, zero gain,
   very old sample, temperature extremes, ±15% clamp). Run them and make them pass.
8. Wire the frontend: NEXT_PUBLIC_USE_MOCK=false → call the real API
   (NEXT_PUBLIC_API_URL). Login, onboarding, feed log, sample log, dashboard must work
   end to end. Keep mock mode working too.
9. CORS from env. /api/health endpoint.
10. Update docs/PROGRESS.md and write docs/ARCHITECTURE.md (mermaid diagram).
```

---

## PHASE 2 — Oxygen Crash Predictor + Weather + Alerts

```
Read AGENTS.md and docs/PROGRESS.md. We are in PHASE 2.

1. Weather service: Open-Meteo hourly forecast (temperature_2m, cloud_cover,
   wind_speed_10m, precipitation, relative_humidity_2m), timezone Asia/Dhaka,
   cached 1 hour (in-memory or DB). Proxy endpoint GET /api/weather.
2. Implement engines/oxygen_risk.py exactly per AGENTS.md 6.4 with weights/thresholds
   in knowledge/oxygen_rules.json. Return score, level, factors[{key, points, reason_bn}],
   actions_bn[].
3. Endpoints: POST /ponds/{id}/oxygen/forecast, GET /ponds/{id}/oxygen/latest.
   Store OxygenForecast rows.
4. Feed planner must use tonight's oxygen level (multiplier + no evening meal when ≥ medium).
5. APScheduler job daily 16:00 Asia/Dhaka: forecast all ponds, create Alert if level ≥ high.
6. Weather override for demo mode (force "cloudy & hot" scenario) — only when DEMO_MODE=true.
7. Tests: each factor in isolation, combined critical case, aerator reduction,
   missing weather data → safe fallback (medium + "আবহাওয়ার তথ্য পাওয়া যায়নি").
8. Frontend: Oxygen screen + Home gauge use real data; 3-day outlook; alerts center live.
9. Update docs/PROGRESS.md.
```

---

## PHASE 3 — AI Features (OpenAI)

```
Read AGENTS.md and docs/PROGRESS.md. We are in PHASE 3. The OpenAI key is already in
backend/.env as OPENAI_API_KEY — never print, log, or hard-code it.

1. Build app/ai/provider.py (Protocol from AGENTS.md 7.5) and app/ai/openai_provider.py
   using the official openai Python SDK. Model names ONLY from env
   (OPENAI_TEXT_MODEL, OPENAI_VISION_MODEL, OPENAI_TRANSCRIBE_MODEL, OPENAI_TTS_MODEL).
   Check current OpenAI docs for correct API usage and Structured Outputs; if unsure,
   leave a TODO instead of guessing. Timeout, 1 retry on schema failure, token-usage logging.
2. Put every prompt in app/ai/prompts/*.md (voice_parse, strip_read, disease_check,
   assistant_system).
3. Implement, in this order, each fully working + tested before the next:
   a) Voice logging (AGENTS.md 7.1): transcribe → structured parse → return for confirmation.
      Create tests/test_voice_parse_cases.json with ≥15 Bangla/Banglish utterances
      (বস্তা, কেজি, আধা, দেড়, আড়াই, Bangla digits, "গতকাল"). Test the parser with the
      provider mocked AND a separate optional live test marked @pytest.mark.live.
   b) Test strip reader (7.2) with image_quality handling + manual entry fallback.
   c) Disease checker (7.3): labels constrained to diseases.json; advice ONLY from
      treatments.json; withdrawal-period warning; officer CTA. No invented doses.
   d) Assistant (7.4): simple RAG over knowledge/faq_bn.md + JSON files using embeddings
      stored locally (numpy/SQLite), plus live pond context. Short Bangla answers.
4. Images: resize to max 1280px, max 5MB. Audio: max 60s.
5. app/ai/fallbacks.py: on timeout/error return a safe message (and cached demo answer in
   DEMO_MODE).
6. Frontend: real recording (MediaRecorder), camera/upload, confirmation cards, chat UI
   with read-aloud (TTS optional).
7. Update docs/PROGRESS.md with any accuracy observations.
```

**Knowledge base banano-r prompt** (Phase 3-er age ba shathe):
```
Create backend/app/knowledge/faq_bn.md, diseases.json and treatments.json for pond
aquaculture in Bangladesh (pangas, tilapia, rui/carp, koi). Write in simple Bangla.
Cover: pond preparation, liming, stocking density, feeding, sample weighing method,
water quality, oxygen crash signs, the 6 diseases in AGENTS.md 7.3 (signs, causes,
prevention, management). For any medicine or chemical: include it ONLY as a general
category with "reviewed": false and NO dose numbers — the team will fill verified doses
from Department of Fisheries (DoF) guidelines. Add a "source_to_verify" field per entry.
```
> ⚠️ Treatment/dose-er tottho team-er keu DoF ba WorldFish-er official guide theke nije verify kore boshaben. AI-er lekha dose bishshash korben na.

---

## PHASE 4 — Demo Mode, Roadmap Screens, Deploy

```
Read AGENTS.md and docs/PROGRESS.md. We are in PHASE 4.

1. seed/demo_seed.py per AGENTS.md section 10 (রহিম মিয়া, 2 ponds, 60-day realistic
   history, one high-ammonia test, one disease check). Command: python -m seed.demo_seed.
2. Hidden Demo Controls panel (only when DEMO_MODE=true): force critical oxygen scenario,
   reset demo data, toggle offline fallback.
3. Pre-cached successful responses for every AI feature in fallbacks.py.
4. Roadmap screens with mock endpoints: /credit/score, /market/prices, /trace/{batch_id}.
   Make the Traceability page a public, shareable page with a QR code (easy win).
   Feed-on-Credit: show an explainable score card built from FCR consistency, logging
   regularity, survival rate (mock formula, clearly labelled "পাইলট").
5. Deploy: frontend to Vercel, backend to Render/Railway (Dockerfile or start command).
   Env vars set in the hosting dashboards, never in code. Document steps in README.
6. Write docs/DEMO_SCRIPT.md: exact 3-minute click path
   (login → dashboard → voice log → feed plan changes → force cloudy night → critical
   oxygen alert → strip photo → disease photo → traceability QR → credit score).
7. Update docs/PROGRESS.md.
```

---

## PHASE 5 — Hardening & Final QA

```
Read AGENTS.md and docs/PROGRESS.md. We are in PHASE 5 (final QA before Demo Day).

1. Run all tests and the production build; fix every failure.
2. Go through docs/DEMO_SCRIPT.md step by step against the deployed app; fix anything
   slow (>3s without a loading state) or broken.
3. Test with Wi-Fi off: demo must still complete using fallbacks/cache.
4. Error states in Bangla for: no internet, AI timeout, bad photo, empty data.
5. Security check: grep the full git history for secrets; confirm .env is ignored;
   confirm no OpenAI call from frontend; rate-limit AI endpoints (e.g. 20/min per user).
6. README final: screenshots/GIF, architecture diagram, honest limitations
   (rule-based oxygen model, AI accuracy not field-validated, doses need expert review),
   roadmap, team roles.
7. Produce a short checklist in docs/PROGRESS.md: "Demo Day ready: yes/no + open risks".
```

---

## 🐛 Bug fix prompt

```
Read AGENTS.md. Bug: <ki hocche, exact error message, kon screen/endpoint, kivabe reproduce>.
Expected: <ki howa uchit>.
Find the root cause (don't just hide the error), fix it with the smallest change,
add a test that would have caught it, run all tests, and note it in docs/PROGRESS.md.
```

## 🔍 Review prompt (phase shesh-e chalan)

```
Read AGENTS.md. Review the code changed in this phase for: bugs, Hard Rule violations
(secrets, AI from frontend, invented doses, hard-coded numbers), missing fallbacks,
missing tests, and Bangla UI text not in i18n files. List findings by severity, then fix
the important ones and re-run tests.
```

---

## 🤖 Claude Code diye kaj korale

Ei repo folder-e Claude Code (desktop app ba `claude` terminal-e) khule shudhu bolun:

```
AGENTS.md আর docs/PROGRESS.md পড়ো, তারপর পরের unchecked task টা করো।
```

`CLAUDE.md` file-ta Claude-ke automatic `AGENTS.md`-er dike pathiye dibe, tai Codex ba Antigravity jekhane kaj thamiyeche, Claude shekhan thekei shuru korte parbe.
