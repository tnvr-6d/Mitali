# AGENTS.md — Mitali Master Specification

> This file is the single source of truth for any AI coding agent (Codex, Antigravity, Claude Code, Cursor, etc.) working on this repo.
> **Before doing anything: read this whole file, then read `docs/PROGRESS.md`, then do only the task you were asked to do.**
> After finishing a task: update `docs/PROGRESS.md` (tick boxes, add a short note of what you did and anything left broken).

---

## 0. Hard rules (never break these)

1. **Never commit secrets.** The OpenAI API key lives only in `backend/.env` (git-ignored). Never put any key in frontend code, `NEXT_PUBLIC_*` variables, README, tests, logs, or commit messages. This repo is **public on GitHub** (competition requirement).
2. All AI calls go **through the backend**. The frontend never calls OpenAI directly.
3. **Never let the LLM invent medicine names or doses.** Treatment / antibiotic advice must come only from the curated file `backend/app/knowledge/treatments.json`. The LLM may only rephrase that content in simple Bangla. Always show: "নিশ্চিত হতে উপজেলা মৎস্য কর্মকর্তার সাথে যোগাযোগ করুন।"
4. Domain numbers (feed rates, thresholds, growth rates) live in **config JSON files**, never hard-coded inside logic, so the team can tune them.
5. Every AI feature must have a **graceful fallback** (timeout → cached/demo answer or rule-based answer). The Demo Day demo must never crash.
6. Code, comments, variable names: **English**. All user-facing text: **Bangla**, stored in `frontend/src/i18n/bn.json` (with `en.json` as secondary).
7. Keep changes small and focused. Do not refactor unrelated code. Do not add new heavy dependencies without noting why in PROGRESS.md.
8. Write tests for every calculator/engine in `backend/app/engines/`.

---

## 1. Product summary

**Mitali (মিতালি)** — "মাছ চাষির AI বন্ধু" — an AI farm-management assistant for small fish farmers (pond aquaculture) in Bangladesh. Bangla-first, voice-first, works on cheap Android phones (PWA).

- **Track:** Agriculture / Agritech — Aethermind 2026 (BUCC)
- **SDG:** 2.3 (primary — productivity & incomes of small-scale food producers, incl. market access), 14.b (small-scale fishers' access to resources & markets), 14.4 (end illegal fishing), 15.1 (freshwater ecosystems — Halda). 2.4 and AMR/food-safety (3.9) as supporting angles.
- **Platform vision:** "পুকুর থেকে প্লেট, হালদা থেকে সাগর" — four modules (see section 2b). Khamar is the live demo; Bazar, Sagar, Rokkha are pilot mockups.
- **Target users:** pond fish farmers in Mymensingh, Jashore, Cumilla, etc. Low literacy possible → big buttons, icons, voice, Bangla numerals.
- **Brand:** product name and the voice assistant persona are both "Mitali / মিতালি" (friendly female voice, speaks simple Bangla). Example: "মিতালি, আজ কত খাবার দেব?"
- **Core promise:** "কম খাবারে বেশি মাছ, রাতে মাছ মরা বন্ধ।" (Less feed waste, no overnight fish kills.)

### Species supported in MVP
`pangas` (পাঙ্গাস), `tilapia` (তেলাপিয়া), `rui` (রুই; also used for carp polyculture), `koi` (কৈ).

### Units (Bangladesh-specific)
- Pond area input in **shotok/decimal (শতক)**. 1 decimal = 40.47 m². Optional bigha input (configurable; default 1 bigha = 33 decimal — varies by region, make it a setting).
- Depth in **feet**; convert internally to meters.
- Weight in grams (fish) and kg (feed/biomass). Money in ৳ (BDT).
- Display Bangla digits (০-৯) in UI by default; store plain numbers.

---

## 2. MVP scope (what must really work on Demo Day)

| # | Feature | Status target |
|---|---|---|
| F1 | Farmer onboarding + pond setup (area, depth, species, stocking count, stocking date, initial weight) | Live |
| F2 | **Smart Feed Planner** (sample weighing → biomass → daily feed kg, meals/day) | Live |
| F3 | **FCR Tracker** (feed logs → FCR, compare to target, weekly insight) | Live |
| F4 | **Oxygen Crash Predictor** (weather + pond data + water color → risk 0–100 + actions, tonight alert) | Live |
| F5 | **Test Strip Reader** (photo of pH/ammonia strip → values → status) | Live |
| F6 | **Fish Disease Checker** (photo of sick fish → likely disease + curated advice) | Live |
| F7 | **Bangla Voice Logging** (speak "আজ ৩ বস্তা খাবার দিলাম" → structured log) | Live |
| F8 | **Bangla AI Assistant chat** (answers grounded in our knowledge base) | Live |
| F9 | Alerts center (oxygen alerts, low FCR, overdue sample weighing) | Live |
| R1 | Feed-on-Credit (credit score from farm data → MFI partner) | Mockup screen only |
| R2 | Harvest timing + market price advisor | Mockup (optional live if time) |
| R3 | Aratdar pre-booking marketplace | Mockup only |
| R4 | Traceability QR ("safe fish" certificate page) | Mockup (optional live — easy win) |
| R5 | Upazila outbreak map | Mockup only |

Roadmap screens (R1–R5) use mock data and show a small "শীঘ্রই আসছে / Pilot" badge.

---

## 2b. Platform modules

| Module | Route (app) | Dashboard | Users | Status |
|---|---|---|---|---|
| **Khamar** (খামার) | `/app` + existing screens | `/dashboard` (feed dealer / MFI / officer) | Pond fish farmers | Live demo target |
| **Bazar** (বাজার) | `/app/bazar` — tabs: buyer demand ↔ farm match, suppliers (pona/feed/medicine/aerator), cold storage (FEFO, spoilage risk), export traceability checklist | `/dashboard/bazar` (buyer view: ready farms, trace score, pre-book) | Superstores, online grocers, restaurants, aratdars, suppliers, depots, exporters | Pilot mockup |
| **Sagar** (সাগর) | `/app/sagar` — sea signal + voice, 48h weather, SOS, potential fishing zones map (SST + chlorophyll), ban-period alerts, landing prices | — | Marine fishers | Pilot mockup |
| **Rokkha** (রক্ষা) | `/app/rokkha` — anonymous report (brood-fish poaching, current nets, sand mining, pollution), incident map on Halda, spawning-day forecast | `/dashboard/rokkha` (authority: KPIs, map, AI-prioritised queue, dispatch/resolve) | Citizens, Upazila Fisheries Office, river police, conservation bodies | Pilot mockup |

Rules for these modules:
- Mock data lives in `frontend/src/mock/{bazar,sagar,rokkha}.json`. Every screen shows a "নমুনা তথ্য" note.
- **Never use real company/agency names as if they were partners or buyers.** Use generic labels ("সুপারশপ চেইন", "অনলাইন গ্রোসারি"). Real names only after an actual partnership.
- Ban dates, BMD signals and spawning seasons are illustrative; real values must come from BMD / Department of Fisheries notices.
- Maps use the shared `components/MockMap.tsx` (Leaflet, client-only).

## Water Advisor (Khamar)
- `/app/water/plan` — full water test (temp, DO, pH, ammonia, nitrite, alkalinity, hardness, Secchi transparency, optional lab BOD/COD, water color, H2S smell, fish gasping) + tonight's weather + pond size → ordered action plan (এখনই / আজ রাতে / আগামী ৩ দিনে) with lime, zeolite, fertilizer (urea+TSP), aerator quantities for the pond, approximate cost and where to buy.
- Logic is a deterministic rules engine in `frontend/src/lib/waterAdvisor.ts` (no LLM). All thresholds and per-decimal rates are `reviewed: false` and must be verified against DoF guidelines. It never recommends antibiotic/medicine doses. Phase 1 should move it to `backend/app/engines/water_advisor.py` with tests.

## Platform features added in Phase 0c (all mock / rules-based)
| Feature | Route | Logic |
|---|---|---|
| Satellite + weather auto water estimate (no typing) | `/app/water/plan` (default "স্বয়ংক্রিয়" mode) | `lib/waterEstimator.ts` — water temp from weather, plankton/color/transparency from Sentinel-2 index, dawn DO oxygen-budget model, ammonia from feed nitrogen + last test; confidence + "measure these 1–2 first" |
| Rokkha for all rivers (Halda, Meghna, Padma, Jamuna, Karnaphuli, Buriganga, Turag, Teesta, Surma), sand mining & encroachment | `/app/rokkha` | `mock/rokkha.json` (rivers, incidents, sand satellite alerts) |
| Authority login (separate) | `/admin/login` → `/dashboard/rokkha` (gated) | `lib/adminAuth.ts` — DEMO localStorage session; Phase 1 must replace with real JWT + roles |
| Consumer marketplace with bidding | `/shop` | `mock/shop.json` — fixed-price + auction listings, cart, delivery slot, batched delivery fee |
| Delivery batching | `/dashboard/delivery` | `lib/delivery.ts` — group by area, merge nearest groups within rider capacity, nearest-neighbour stops |
| Farmer accounts: targets, cost/profit, orders & bids | `/app/farm` | inline mock |
| New farmer: AI species advisor + pond lease listings | `/app/start` | `lib/speciesAdvisor.ts` (profiles `reviewed: false`) |
| Export options (govt info + private buyers + checklist + group lot) | `/app/export` | inline; public bodies listed as information only |
| News feed (feed/market prices, new breeds, nearby freezers, notices, weather) | `/app/news` | inline sample items |

## Design system — "নদী ও হলুদ" (River & Turmeric)
- In `globals.css`, Tailwind `teal-*` is remapped to deep river-ink blue (primary) and `amber-*` to turmeric yellow (accent/CTAs). Keep using these class names.
- Background cream `#FFF8EC`. Headings use Baloo Da 2 (`--font-baloo`), body Hind Siliguri.
- Primary CTA = `bg-amber-400 text-teal-950`. Dark surfaces = `bg-teal-900/800` + `net-pattern` (fishing-net texture). Status colors (emerald/red/orange) stay semantic.

## 3. Tech stack

| Layer | Choice | Notes |
|---|---|---|
| Frontend | **Next.js (App Router) + TypeScript + Tailwind CSS**, installable **PWA** | Mobile-first (360px width). Font: Hind Siliguri or Noto Sans Bengali (Google Fonts). |
| Charts | Recharts | Growth curve, FCR trend, oxygen risk timeline |
| Backend | **Python 3.11+ FastAPI** | Pydantic v2 models |
| DB | **SQLite via SQLModel** for dev; Postgres-compatible (Supabase/Neon) for deploy via `DATABASE_URL` | Alembic optional |
| AI | **OpenAI API** via official `openai` Python SDK, behind a provider abstraction (`backend/app/ai/provider.py`) so another provider (e.g. Anthropic Claude) can be swapped in later | |
| Weather | **Open-Meteo** (free, no key) — hourly temperature, cloud cover, wind speed, precipitation, humidity | Cache responses 1h |
| Auth | Simple phone number + 4-digit PIN (hashed) for MVP; JWT | No SMS OTP needed for MVP |
| Deploy | Frontend: Vercel. Backend: Render / Railway / Fly.io | |
| Tests | pytest (backend), Playwright smoke test optional | |

### AI model configuration
Model names change often — **never hard-code them**. Read from env:

```
OPENAI_API_KEY=...
OPENAI_TEXT_MODEL=        # a current cheap/fast chat model with structured output support
OPENAI_VISION_MODEL=      # a current model that accepts image input
OPENAI_TRANSCRIBE_MODEL=  # a current speech-to-text model that supports Bengali
OPENAI_TTS_MODEL=         # optional, text-to-speech for Bangla voice replies
AI_TIMEOUT_SECONDS=20
```

Agent: when setting defaults in `.env.example`, check the current OpenAI docs for the right model names; if you cannot check, leave a clear TODO comment instead of guessing.

Use **Structured Outputs (JSON schema)** for every AI call that returns data (voice parsing, strip reading, disease check). Validate the result with Pydantic; on validation failure retry once, then fall back.

---

## 4. Repository structure

```
mitali/
├── AGENTS.md                 # this file
├── CLAUDE.md                 # points to AGENTS.md
├── README.md                 # public project README (problem, solution, SDG, screenshots, how to run)
├── docs/
│   ├── PROGRESS.md           # task checklist + agent notes (always update)
│   ├── ARCHITECTURE.md       # diagram + data flow (write in Phase 1)
│   └── DEMO_SCRIPT.md        # exact click-by-click Demo Day flow
├── frontend/
│   ├── src/app/              # Next.js routes
│   ├── src/components/
│   ├── src/lib/api.ts        # typed API client; switches to mock data when NEXT_PUBLIC_USE_MOCK=true
│   ├── src/mock/             # mock JSON used by static mockup (Phase 0) and offline demo
│   ├── src/i18n/bn.json, en.json
│   └── public/manifest.json, icons/
└── backend/
    ├── app/main.py
    ├── app/config.py         # pydantic-settings, reads .env
    ├── app/db.py, models.py, schemas.py
    ├── app/routers/          # auth, ponds, feed, water, disease, voice, assistant, alerts, weather
    ├── app/engines/          # PURE functions, fully unit tested
    │   ├── biomass.py
    │   ├── feed_planner.py
    │   ├── fcr.py
    │   └── oxygen_risk.py
    ├── app/ai/
    │   ├── provider.py       # interface: chat_json(), vision_json(), transcribe(), tts()
    │   ├── openai_provider.py
    │   ├── prompts/          # one .md/.txt prompt file per AI task
    │   └── fallbacks.py      # cached / rule-based answers
    ├── app/knowledge/        # curated, human-reviewed content
    │   ├── feed_tables.json
    │   ├── species.json
    │   ├── water_thresholds.json
    │   ├── oxygen_rules.json
    │   ├── diseases.json
    │   ├── treatments.json
    │   └── faq_bn.md         # source for the assistant (RAG)
    ├── seed/demo_seed.py     # creates the demo farmer + realistic 60-day history
    ├── tests/
    ├── .env.example
    └── requirements.txt
```

---

## 5. Data model (SQLModel)

```
Farmer:   id, name, phone (unique), pin_hash, district, upazila, lat, lon, language('bn'), created_at
Pond:     id, farmer_id, name, area_decimal, depth_ft, has_aerator(bool), water_source, lat, lon, created_at
Batch:    id, pond_id, species, stocking_date, stocked_count, initial_avg_weight_g, expected_survival(0.85 default), status('active'|'harvested')
Sample:   id, batch_id, date, fish_count_sampled, total_weight_g, photo_url?, note   # avg = total/count
FeedLog:  id, batch_id, date, feed_kg, feed_brand?, feed_price_per_kg?, meals, leftover_minutes? (time to finish feed), source('manual'|'voice')
Mortality:id, batch_id, date, count, cause_guess?
WaterTest:id, pond_id, date, ph?, ammonia_mgL?, nitrite_mgL?, water_color?('light_green'|'dark_green'|'brown'|'clear'|'black'), source('strip_photo'|'manual'), photo_url?
DiseaseCheck: id, batch_id, date, photo_url, result_json, top_label, confidence
OxygenForecast: id, pond_id, created_at, for_night_date, risk_score, level('low'|'medium'|'high'|'critical'), factors_json, actions_json
Alert:    id, farmer_id, pond_id?, type, level, title_bn, body_bn, created_at, read(bool)
Harvest:  id, batch_id, date, total_kg, price_per_kg, buyer?
```

Photos: store under `backend/uploads/` locally (git-ignored); abstract storage so Supabase Storage/S3 can replace it.

---

## 6. Engines (deterministic logic — the "brain" that must never fail)

All numbers below are **starting defaults** taken from common aquaculture practice. Put them in the JSON files, mark them `"reviewed": false`, and the team will verify against Department of Fisheries (DoF) / WorldFish guidelines.

### 6.1 Biomass (`engines/biomass.py`)
- `avg_weight_g(batch, on_date)`: use latest `Sample` (avg = total_weight_g / fish_count_sampled). If the latest sample is older than today, project forward using species daily growth (`species.json` → `sgr_percent_per_day` by weight class). If no sample yet, project from `initial_avg_weight_g`.
- `alive_count = stocked_count − sum(Mortality.count)`; if mortality isn't logged, apply `expected_survival` linearly over the culture period.
- `biomass_kg = alive_count × avg_weight_g / 1000`.
- Return also a `confidence` ('high' if sample ≤ 7 days old, 'medium' ≤ 14, 'low' otherwise) and a nudge: "নমুনা ওজন নিন" when low.

### 6.2 Feed planner (`engines/feed_planner.py`)
`feed_tables.json` default (percent of body weight per day, meals/day):

| Avg weight (g) | % body weight/day | Meals/day |
|---|---|---|
| < 5 | 8–10 (use 9) | 4 |
| 5–20 | 5–7 (6) | 4 |
| 20–50 | 4–5 (4.5) | 3 |
| 50–100 | 3–4 (3.5) | 3 |
| 100–250 | 2.5–3 (2.75) | 2 |
| 250–500 | 2–2.5 (2.25) | 2 |
| > 500 | 1.5–2 (1.75) | 2 |

Adjustments (multipliers, configurable):
- Water temp (use forecast air temp as proxy if no water temp): < 20 °C → 0.5; 20–25 → 0.8; 25–32 → 1.0; > 32 → 0.7.
- Appetite signal from yesterday's `leftover_minutes` (time to finish feed): ≤ 10 min → 1.05 (hungry); 10–20 → 1.0; 20–30 → 0.9; > 30 or feed left over → 0.8.
- Oxygen risk tonight high → 0.7; critical → 0.5 and advise skipping the evening meal.
- Last water test ammonia high → 0.7.
- Clamp total change vs. yesterday to ±15% for stability.

Output: `daily_feed_kg`, `per_meal_kg`, `meals`, `suggested_times` (e.g. 8 AM, 1 PM, 5 PM — never late evening when oxygen risk ≥ medium), `bags` (default bag 25 kg, configurable), `estimated_cost_bdt`, and an `explanation_bn` list of the multipliers that were applied (show farmers *why*).

### 6.3 FCR (`engines/fcr.py`)
- `FCR = total_feed_kg_since_stocking / (biomass_now_kg − initial_biomass_kg)`.
- Targets in `species.json` (defaults): pangas 1.5–1.8, tilapia 1.4–1.7, rui/carp 1.5–2.0, koi 1.4–1.8.
- Weekly insight: compare with target; estimate money wasted = (FCR − target_max) × biomass_gain × feed_price.
- Guard: if biomass gain ≤ 0 or data too thin, return `null` with a Bangla reason, never a crazy number.

### 6.4 Oxygen crash risk (`engines/oxygen_risk.py`)
Rule-based weighted score 0–100 (weights in `oxygen_rules.json`). Inputs: Open-Meteo hourly forecast for pond lat/lon + pond + batch + latest water test.

| Factor | Condition (default) | Points |
|---|---|---|
| Daytime cloud cover (9 AM–4 PM avg) | > 70% | +25 (50–70% → +12) |
| Consecutive cloudy days | ≥ 2 days > 70% | +10 |
| Night temperature (8 PM–6 AM avg) | > 30 °C | +15 (28–30 → +8) |
| Night wind speed | < 2 m/s (calm) | +10 |
| Stocking density (biomass kg per decimal) | above species threshold in `species.json` | +15 (scaled) |
| Water color | dark_green / black | +15; brown +8 |
| Heavy rain after hot day | > 10 mm in afternoon after day max > 32 °C | +10 (turnover risk) |
| Recent heavy feeding | yesterday feed > plan × 1.15 | +5 |
| Recent fish gasping/mortality logged | in last 2 days | +10 |
| Aerator available | yes | −10 (actions differ) |

Levels: 0–29 low, 30–54 medium, 55–74 high, 75–100 critical.

Actions (Bangla, from config), e.g.:
- medium: "সন্ধ্যার খাবার কমান। রাত ২টার দিকে পুকুর দেখুন।"
- high: "সন্ধ্যার খাবার বন্ধ রাখুন। রাত ১২টা–ভোর ৬টা এয়ারেটর চালান।"
- critical: same + "অক্সিজেন ট্যাবলেট/চুন হাতের কাছে রাখুন। ভোরে মাছ পানির উপরে খাবি খেলে সাথে সাথে পানি দিন/এয়ারেটর চালান।" (Treatment-like items must come from the curated knowledge file.)

Return `factors` (each with points + Bangla reason) so the UI can show a transparent breakdown. **Explainability is a key pitch point.**

Scheduler: run every day at 4 PM local time (Asia/Dhaka) for all ponds (APScheduler inside FastAPI is fine for MVP) and create an `Alert` if level ≥ high. Also expose `POST /ponds/{id}/oxygen/forecast` to run on demand (needed for live demo).

Future (note in README as roadmap, do not build now): replace/augment rules with an ML model trained on logged forecasts vs. reported outcomes.

---

## 7. AI features (OpenAI via provider abstraction)

Every AI endpoint: validate input size (images ≤ 5 MB, resize to max 1280 px before sending), timeout `AI_TIMEOUT_SECONDS`, log token usage (not content) to console, fallback on error.

### 7.1 Voice logging (F7)
`POST /voice/log` (multipart audio, ≤ 60 s, webm/m4a/wav)
1. `transcribe()` with language hint Bengali.
2. `chat_json()` with prompt `prompts/voice_parse.md` → JSON schema:
```json
{ "intent": "feed_log|mortality|sample|water_test|question|unknown",
  "pond_hint": "string|null",
  "feed_kg": "number|null", "bags": "number|null", "meals": "number|null",
  "mortality_count": "number|null",
  "sample_count": "number|null", "sample_total_weight_g": "number|null",
  "ph": "number|null", "ammonia_mgL": "number|null",
  "date": "today|yesterday|YYYY-MM-DD",
  "confidence": "0-1", "bangla_confirmation": "string" }
```
- Handle Bangla digits, Banglish, and units: বস্তা (bag → kg using bag size), কেজি, গ্রাম, "আধা" (0.5), "দেড়" (1.5), "আড়াই" (2.5).
- **Never save directly.** Return the parsed result; the UI shows a confirmation card ("আজ ৭৫ কেজি খাবার — ঠিক আছে?") with ✅/✏️ buttons. Then `POST /feed-logs` etc. saves it.
- If `intent=question` → forward to assistant (7.4).
- Include ≥ 15 test utterances in `tests/test_voice_parse_cases.json` (text-level, transcription mocked).

### 7.2 Test strip reader (F5)
`POST /water/strip-read` (image + strip_type: 'ph' | 'ammonia' | 'multi')
- `vision_json()` with prompt `prompts/strip_read.md`. The prompt includes the reference color chart description for common strips; ask the model to compare the pad color to the chart **printed on the strip bottle if visible in the photo** (instruct users to photograph strip next to the bottle chart).
- Schema: `{ "ph": number|null, "ammonia_mgL": number|null, "nitrite_mgL": number|null, "image_quality": "good|blurry|dark|no_strip", "confidence": 0-1 }`
- Evaluate against `water_thresholds.json` (defaults: pH ideal 7.0–8.5, warn 6.5–7.0 / 8.5–9.0, danger outside; total ammonia ideal < 0.5 mg/L, warn 0.5–1.0, danger > 1.0; nitrite ideal < 0.3 mg/L).
- If `image_quality != good` or confidence < 0.6 → ask to retake with tips ("আলোতে, বোতলের রং-চার্টের পাশে রেখে ছবি তুলুন").
- Always allow manual entry as an alternative.

### 7.3 Disease checker (F6)
`POST /disease/check` (image + optional symptoms checklist: ঘা/ক্ষত, লেজ-পাখনা পচা, সাদা দাগ, পেট ফোলা, খাবি খাওয়া, উকুন, চোখ ফোলা)
- MVP: `vision_json()` constrained to labels in `diseases.json`: `eus` (ক্ষত রোগ), `fin_tail_rot` (লেজ ও পাখনা পচা), `white_spot` (সাদা দাগ/ইক), `argulosis` (উকুন), `dropsy` (পেট ফোলা), `gill_disease` (ফুলকা পচা), `healthy`, `unclear`.
- Schema: `{ "top_label": enum, "candidates": [{label, probability}], "visible_signs": [string], "image_quality": enum, "needs_expert": bool }`
- Advice text = curated `treatments.json[label]` (prevention + management + "when to call officer"), optionally simplified by LLM **without adding facts**. No antibiotic doses unless they exist in the curated file with `"reviewed": true`.
- Show **withdrawal-period warning** for any curated medicine entry ("ওষুধ দেওয়ার পর অন্তত X দিন মাছ বিক্রি করবেন না").
- Stretch (only if time): train a small image classifier (e.g. EfficientNet/MobileNet fine-tune) on the public Kaggle freshwater fish disease dataset, run it first, and use the LLM as a second opinion. Report accuracy honestly in README.

### 7.4 Bangla assistant (F8)
`POST /assistant/chat` — simple RAG over `knowledge/faq_bn.md` + diseases/treatments JSON (chunk by heading, embed with an OpenAI embeddings model, store vectors in SQLite/numpy — no vector DB needed). Also inject the farmer's live pond context (species, age in days, biomass, FCR, tonight's oxygen risk). System prompt: answer in simple Bangla, ≤ 120 words, cite which section it came from, say "জানি না, মৎস্য কর্মকর্তাকে জিজ্ঞেস করুন" when not in the knowledge base. Optional TTS reply.

### 7.5 Provider abstraction
```python
class AIProvider(Protocol):
    def chat_json(self, system: str, user: str, schema: type[BaseModel]) -> BaseModel: ...
    def vision_json(self, system: str, image_bytes: bytes, user: str, schema: type[BaseModel]) -> BaseModel: ...
    def transcribe(self, audio_bytes: bytes, filename: str, language: str = "bn") -> str: ...
    def tts(self, text: str) -> bytes: ...
    def embed(self, texts: list[str]) -> list[list[float]]: ...
```
`AI_PROVIDER=openai` (default). Adding `anthropic` later must require only a new file + env change.

---

## 8. API endpoints (FastAPI, prefix `/api`)

```
POST /auth/register, /auth/login
GET  /me
CRUD /ponds, /ponds/{id}/batches
POST /batches/{id}/samples          GET same
POST /batches/{id}/feed-logs        GET same
POST /batches/{id}/mortality
GET  /batches/{id}/feed-plan?date=  -> feed_planner output
GET  /batches/{id}/fcr              -> fcr output + weekly insight
GET  /batches/{id}/growth           -> series for chart (actual samples + projected curve)
POST /ponds/{id}/oxygen/forecast    GET /ponds/{id}/oxygen/latest
POST /ponds/{id}/water-tests        POST /water/strip-read
POST /disease/check
POST /voice/log
POST /assistant/chat
GET  /alerts  PATCH /alerts/{id}/read
GET  /weather?lat=&lon=             (cached proxy to Open-Meteo)
GET  /health
# roadmap (mock data):
GET  /credit/score/{farmer_id}   GET /market/prices   GET /trace/{batch_id} (public page)
```
Enable CORS only for the frontend origin(s) from env.

---

## 9. Frontend screens (mobile-first, Bangla)

1. **Splash / Login** — phone + PIN, language toggle.
2. **Onboarding wizard** — pond (area in শতক, depth ft, aerator yes/no, location via GPS button), batch (species picker with fish pictures, count, date, initial weight).
3. **Home dashboard ("আজকের কাজ")**
   - Big card: **আজকের খাবার** → "৭৫ কেজি (৩ বস্তা) · ৩ বেলা" + why.
   - **আজ রাতের অক্সিজেন ঝুঁকি** gauge (green/yellow/orange/red) + actions.
   - Mini stats: মাছের গড় ওজন, মোট ওজন (biomass), FCR, দিন (culture age).
   - Huge floating **🎤 বলুন** button (voice logging) on every screen.
4. **Feed** — today's plan, log feed (manual/voice), history, FCR chart vs target, money wasted/saved.
5. **Growth** — log sample weighing (with simple illustrated instructions), growth chart actual vs projected.
6. **Water** — strip photo reader, manual entry, history, thresholds legend.
7. **Oxygen** — tonight's risk breakdown (each factor with points), 3-day outlook, alert history.
8. **Disease** — camera/upload + symptom chips → result card with advice + "officer" CTA.
9. **Assistant** — chat with voice input & read-aloud.
10. **Alerts** center.
11. **Roadmap screens** (badge "পাইলট"): Feed-on-Credit score card, Market price & harvest timing, Aratdar booking, Traceability QR page, Outbreak map.
12. **Settings** — bag size, bigha conversion, language, digits.

Design: green/teal water theme, large tap targets (≥ 48 px), icons with every label, high contrast, works offline for viewing last data (service worker cache), loading skeletons, friendly Bangla error messages.

---

## 10. Demo mode (critical for Demo Day)

- `DEMO_MODE=true` → seed farmer **"রহিম মিয়া, ত্রিশাল, ময়মনসিংহ"**, 2 ponds (pangas 40 decimal with 60-day history; tilapia 25 decimal), realistic feed logs, samples every 7–10 days, one water test with high ammonia, one disease check.
- A hidden **"Demo controls"** panel (only in demo mode): force tonight's weather to "cloudy & hot" to show a critical oxygen alert live; reset demo data.
- Pre-cache one successful response for each AI feature in `ai/fallbacks.py` so that if venue Wi-Fi fails, the demo still completes (clearly labelled in logs, not shown to users as live).
- `docs/DEMO_SCRIPT.md`: 3-minute click path.

---

## 11. Quality bar / Definition of Done

- `pytest` passes; engines have ≥ 90% coverage of branches.
- `npm run build` passes with no TypeScript errors; Lighthouse PWA installable.
- All screens usable at 360×740 without horizontal scroll.
- No secret in git history (`git log -p | grep -i "sk-"` returns nothing).
- README has: problem, solution, SDG 2.3 target, architecture diagram, screenshots/GIF, how to run locally, honest limitations, team.
- Each phase ends with a commit tagged `phase-N-done`.

---

## 12. Phases (see `PROMPTS.md` for copy-paste prompts)

- **Phase 0 — Round 1 static mockup (deadline Dec 5, 2026):** frontend only, mock data, all screens clickable, deployed; README draft.
- **Phase 1 — Backend core:** models, auth, CRUD, engines + tests, wire frontend to API.
- **Phase 2 — Oxygen predictor + weather + alerts + scheduler.**
- **Phase 3 — AI features:** voice logging, strip reader, disease checker, assistant.
- **Phase 4 — Demo mode, seed data, roadmap screens, polish, deploy.**
- **Phase 5 — Hardening:** tests, error states, offline, README/ARCHITECTURE/DEMO_SCRIPT, final QA.
