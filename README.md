# Real Estate App Mock Up

Investor-first real estate web app with:

- goal wizard (including an "unsure" decision checklist)
- goal-matched listings feed
- listing analyzer with editable assumptions
- single-metro regulation feasibility checks
- weighted ranking into Good/Okay/Bad buckets

## Workspace layout

- `apps/web` - React frontend
- `apps/api` - Express API
- `packages/domain` - shared domain types
- `data/regulations` - curated single-metro regulation rules
- `docs` - assumptions and disclaimers

## Quick start

1. Install deps:
   - `npm install`
2. Run both apps:
   - `npm run dev`
3. Open frontend:
   - `http://localhost:5173`
4. API runs on:
   - `http://localhost:4000`
