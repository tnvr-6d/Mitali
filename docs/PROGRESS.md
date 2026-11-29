# PROGRESS — Mitali

> Every agent: tick tasks you complete and add a dated note at the bottom.
> Format: `YYYY-MM-DD — <tool/agent name> — what was done / what's left / known bugs`

## Phase 0 — Round 1 static mockup (deadline 2026-12-05)
- [x] Monorepo structure created
- [x] Next.js + TS + Tailwind + Bangla font + PWA manifest
- [x] i18n (bn.json / en.json), Bangla digits
- [x] Mock data for রহিম মিয়া (src/mock)
- [x] Typed api.ts with mock switch
- [x] Screens: login, onboarding, home, feed, growth, water, oxygen, disease, assistant, alerts, settings
- [x] Roadmap screens (credit, market, aratdar, traceability, outbreak map) with "পাইলট" badge
- [x] Simulated voice / photo interactions
- [x] Charts (growth, FCR)
- [x] README draft
- [x] `npm run build` passes, deployed (Vercel / GitHub Pages) — URL: https://mitali-rho.vercel.app (`npm run build` passes & static export ready in `frontend/out/`; deploy URL pending)

## Phase 0b — Platform modules + redesign
- [x] New "নদী ও হলুদ" theme (ink + turmeric, Baloo Da 2 headings, net pattern)
- [x] Landing: 4 modules section, SDG 2.3/14.b/14.4/15.1, expanded business model
- [x] /app/bazar, /app/sagar, /app/rokkha (mock)
- [x] /dashboard/bazar, /dashboard/rokkha + module tabs on dashboards
- [x] Module switcher on /app home
- [x] Water Advisor page /app/water/plan (rules engine in src/lib/waterAdvisor.ts)
- [ ] Team review of mock content (prices, ban periods, Halda details, water advisor rates vs DoF guide)

## Phase 0c — Platform expansion (mock)
- [x] Satellite/weather/past-data auto mode for water advisor
- [x] Rokkha: 9 rivers, sand-mining satellite alerts, encroachment reports
- [x] Separate authority login + gated authority dashboard (demo session)
- [x] Consumer shop (/shop) with bidding and checkout
- [x] Delivery batching dashboard
- [x] Farmer accounts page (targets, P&L, orders/bids)
- [x] New-farmer species advisor + lease listings
- [x] Export options page
- [x] News feed
- [ ] Team review: species economics, export bodies/incentives, river incident realism

## Phase 1 — Backend core + engines
- [ ] FastAPI + SQLModel + config + .env.example
- [ ] Data model
- [ ] Auth (phone + PIN + JWT)
- [ ] CRUD routers
- [ ] knowledge/feed_tables.json, species.json, water_thresholds.json
- [ ] engines: biomass, feed_planner, fcr + tests passing
- [ ] feed-plan / fcr / growth endpoints
- [ ] Frontend wired to real API (mock mode still works)
- [ ] docs/ARCHITECTURE.md

## Phase 2 — Oxygen predictor
- [ ] Open-Meteo service + cache
- [ ] engines/oxygen_risk.py + oxygen_rules.json + tests
- [ ] Forecast endpoints + storage
- [ ] Feed planner uses oxygen level
- [ ] Daily 16:00 scheduler + alerts
- [ ] Demo weather override
- [ ] Frontend oxygen screen + home gauge live

## Phase 3 — AI features
- [ ] Provider abstraction + OpenAI provider (models from env)
- [ ] Prompts in app/ai/prompts/
- [ ] Knowledge base (faq_bn.md, diseases.json, treatments.json) — doses verified by team: [ ]
- [ ] Voice logging + ≥15 test utterances
- [ ] Test strip reader
- [ ] Disease checker (curated advice only)
- [ ] Assistant RAG
- [ ] Fallbacks
- [ ] Frontend: recording, camera, confirmation cards, chat

## Phase 4 — Demo mode & deploy
- [ ] demo_seed.py
- [ ] Demo controls panel
- [ ] Cached AI responses
- [ ] Roadmap endpoints + traceability QR page + credit score card
- [ ] Deployed frontend URL: ____  backend URL: ____
- [ ] docs/DEMO_SCRIPT.md

## Phase 5 — Hardening
- [ ] All tests + build green
- [ ] Demo script run on deployed app
- [ ] Offline demo works
- [ ] Bangla error states
- [ ] Secret scan clean, rate limits
- [ ] README final
- [ ] Demo Day ready: ____

---

## Notes log
- 2026-11-29 — setup — Kit created (AGENTS.md, PROMPTS.md, PROGRESS.md). Nothing built yet.
- 2026-11-29 — Antigravity — Completed Phase 0 static clickable mockup in `frontend/` (Next.js App Router, TypeScript, Tailwind CSS, `Hind Siliguri` Bangla font, PWA manifest, `output: 'export'`, all 11 core screens + 5 "পাইলট" roadmap screens, `src/i18n/bn.json` & `en.json` with Bangla digits, `src/mock/*.json` for রহিম মিয়া, typed `src/lib/api.ts`, simulated voice/strip/disease interactions, Recharts growth & FCR charts, `backend/README.md`, and `README.md`). `npm run build` passed (19/19 static pages exported). Left: deploy `frontend/` to Vercel or GitHub Pages.
- 2026-11-29 — Claude Code — Finished desktop extension: verified /app routes, phone frame and FAB padding (already done by Antigravity); fixed /dashboard build crash (Leaflet now loaded client-side only); made feed numbers consistent (44 kg plan everywhere, voice demo now logs 22 kg meal); Bangla digits on feed multiplier header; removed unsourced "15–30%" stat from landing + README; masked mock phone numbers. `npm run build` passes (21 static pages). Not visually re-checked in browser; not deployed yet.
- 2026-11-29 — Claude Code — Deployed to Vercel (project tnvr-6ds-projects/mitali) via CLI: https://mitali-rho.vercel.app. Fixed Vercel-only CSS build error by limiting Tailwind source scan to src/ (globals.css). GitHub auto-deploy not connected yet (Vercel GitHub app lacks repo access); redeploy with `npx vercel deploy --prod` from frontend/.
- 2026-11-29 — Claude Code — Phase 0b: redesign (river-ink + turmeric) and Bazar/Sagar/Rokkha modules with buyer & authority dashboards, all mock. Build passes (26 pages). Checked landing, /app, /app/rokkha map, /dashboard/rokkha in browser.
- 2026-11-29 — Claude Code — Added full water test + action plan (/app/water/plan): 10 parameters + weather + pond size → steps, product quantities, cost, supplier link. Rates/thresholds unreviewed.
- 2026-11-30 — Claude Code — Phase 0c: auto water estimate (satellite/weather/logs), multi-river Rokkha + authority login, /shop with bidding, delivery batching, farm accounts, start-farming advisor + leases, export, news. Build passes (34 pages); checked admin gate/login, shop checkout, delivery routes, water auto mode in browser.
