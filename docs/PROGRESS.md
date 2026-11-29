# PROGRESS — Mitali

> Every agent: tick tasks you complete and add a dated note at the bottom.
> Format: `YYYY-MM-DD — <tool/agent name> — what was done / what's left / known bugs`

## Phase 0 — Round 1 static mockup (deadline 2026-12-05)
- [ ] Monorepo structure created
- [ ] Next.js + TS + Tailwind + Bangla font + PWA manifest
- [ ] i18n (bn.json / en.json), Bangla digits
- [ ] Mock data for রহিম মিয়া (src/mock)
- [ ] Typed api.ts with mock switch
- [ ] Screens: login, onboarding, home, feed, growth, water, oxygen, disease, assistant, alerts, settings
- [ ] Roadmap screens (credit, market, aratdar, traceability, outbreak map) with "পাইলট" badge
- [ ] Simulated voice / photo interactions
- [ ] Charts (growth, FCR)
- [ ] README draft
- [ ] `npm run build` passes, deployed (Vercel / GitHub Pages) — URL: ____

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
