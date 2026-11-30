# মিতালি (Mitali) — মাছ চাষির AI বন্ধু

**The AI companion for Bangladesh’s fish journey — from pond to plate, from the Halda to the sea.**

- **Live prototype:** https://mitali-rho.vercel.app
- **Competition:** Aethermind 2026 (BUCC) · Track: Agriculture / Agritech
- **UN SDG targets:** **2.3** (primary) · 14.b · 14.4 · 15.1
- **License:** [MIT](LICENSE)

> **Round 1 status:** a static, frontend-only clickable prototype. Every number, buyer, river report and price on the site is **sample data**. There is no backend, database, external API call or trained ML model in this repository yet; those are built during the Round 2 build window (Dec 11–20, 2026).

---

## Problem
Bangladesh’s fish economy runs on guesswork:
- **Ponds:** farmers feed without knowing fish weight, waste costly feed, and lose whole ponds overnight when dissolved oxygen crashes after cloudy days.
- **Market:** fish pass through many hands; farmers earn less, families pay more, buyers can’t find traceable fish.
- **Sea:** storm signals don’t always reach fishers in time or in plain Bangla.
- **Rivers:** brood-fish poaching, current nets and sand mining hit the Halda and other rivers; locals have no safe way to report.

## Solution — one platform, four modules
| Module | For | What it does | Round 1 |
|---|---|---|---|
| **খামার Khamar** | Pond farmers | Daily feed plan with reasons, overnight oxygen alert, satellite/weather water check with action plan, disease help, Bangla voice, farm profit & loss | Clickable demo |
| **বাজার Bazar** | Families, shops, suppliers, exporters | Direct buying and bidding, batched delivery, input suppliers, cold storage, export lots | Pilot mockup |
| **সাগর Sagar** | Marine fishers | Storm signals by voice, likely fishing zones, ban alerts, SOS | Pilot mockup |
| **রক্ষা Rokkha** | Citizens and authorities | Anonymous reports on 9 rivers incl. the Halda, sand-mining watch, authority dashboard with separate login | Pilot mockup |

## Main pages
| Page | Route |
|---|---|
| Landing page | `/` |
| Farmer platform home | `/app` |
| Water test & action plan | `/app/water/plan` |
| Farm accounts | `/app/farm` |
| New farmer advisor & pond leases | `/app/start` |
| Export options · News | `/app/export` · `/app/news` |
| Bazar · Sagar · Rokkha | `/app/bazar` · `/app/sagar` · `/app/rokkha` |
| Buyer shop with bidding | `/shop` |
| B2B dashboards (dealer/MFI, buyer, delivery) | `/dashboard`, `/dashboard/bazar`, `/dashboard/delivery` |
| Authority login → river dashboard | `/admin/login` → `/dashboard/rokkha` (demo login, no real authentication) |

## Tech stack (Round 1)
- **Framework:** Next.js 15 (App Router, static export), React 19, TypeScript
- **Styling:** Tailwind CSS v4
- **Charts & icons:** Recharts, Lucide React
- **Maps:** Leaflet with OpenStreetMap tiles; Esri World Imagery tiles for the satellite view
- **Fonts:** Hind Siliguri and Baloo Da 2 (Google Fonts)
- **Hosting:** Vercel

**Planned for Round 2 (not in this repo yet):** FastAPI backend and database, Open-Meteo weather API, Copernicus Sentinel-2 satellite data, speech-to-text, LLM and vision models for Bangla voice logging and photo checks.

## Use of AI tools and outside resources (Rulebook §7.2)
We used AI coding assistants to help write this repository. A human team member reviewed, ran and tested the output.

| Tool | Used for |
|---|---|
| **Claude Code** (Anthropic) | Project spec, frontend code, sample data, landing page, pitch deck and video script drafts |
| **Google Antigravity** (Gemini models) | First version of the static frontend mockup |
| **OpenCode** (free hosted models) | Small frontend fixes |

- **Sample data:** all mock data in `frontend/src/mock/` and inside pages was written with AI help and is illustrative only. Feed rates, water thresholds, product doses, prices and dates are **unverified** and must be checked against Department of Fisheries (DoF) guidance before real use.
- **Images and video:** the prototype contains no AI-generated images. Any AI-generated image or video in our pitch will be labelled.
- **Open-source libraries and services:** listed under Tech stack above, each under its own license. Map data © OpenStreetMap contributors; satellite imagery © Esri.

## Run locally
```bash
cd frontend
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to frontend/out/
```

## Project structure
```
AGENTS.md            Full product & engineering spec
PROMPTS.md           Phase-by-phase prompts for AI coding agents
docs/PROGRESS.md     Progress log
docs/VIDEO_SCRIPT.md 3-minute pitch video script
frontend/            Next.js static prototype
backend/             Placeholder only (built in Round 2)
```

## Limitations (honest)
- Round 1 is a prototype on sample data; nothing has been field-tested.
- Satellites cannot measure oxygen, pH or ammonia directly; the water check shows estimates with confidence levels.
- The authority login is a demo stored in the browser.
- No real partnerships exist yet with any buyer, lender or government body; names of public bodies are information only.

## Team
| Name | Role | Department, University |
|---|---|---|
| [Name] | [Role] | [Dept, University] |
| [Name] | [Role] | [Dept, University] |
| [Name] | [Role] | [Dept, University] |
| [Name] | [Role] | [Dept, University] |
