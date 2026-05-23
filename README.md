# Alliance Duel Score Calculator

A real-time score calculator for the Alliance Duel (VS) event in **Last War: Survival**.

**Live app → [lw-calc.vercel.app](https://lw-calc.vercel.app)**

## What it does

Enter the resources and speed-ups you spend each day of the 6-day Alliance Duel event, and see your total score update instantly. Supports all six daily themes:

| Day | Theme |
|-----|-------|
| 1 | Radar Training |
| 2 | Base Expansion |
| 3 | Age of Science |
| 4 | Train Heroes |
| 5 | Total Mobilization |
| 6 | Enemy Buster |

The app auto-selects today's day and shows a notice on Sundays (no event).

## Features

- **Real-time score** — updates as you type, no submit needed
- **Speed-up breakdowns** — enter individual denominations (1 min, 5 min, 1 hr …) or a raw total; the other updates automatically
- **Tiered kills/losses** — separate point values per troop level for Day 6
- **VS Research Bonus** — optional field to apply your Alliance Duel research multiplier (e.g. +50% → 1.50×). Persists across page refreshes
- **Score breakdown** — expandable panel showing per-action contributions
- **Offline-capable** — purely static, no server

## Stack

- React 18 + Vite 5
- Tailwind CSS 3

## Run locally

```bash
npm install
npm run dev
```

## Build & deploy

```bash
npm run build     # outputs to dist/
npx serve dist    # preview locally
```

The repo is connected to Vercel — every push to `main` deploys automatically.

## Updating point values

All point values live in [`src/data/days.js`](src/data/days.js). Each day is an object with an `actions` array. Action types:

- `quantity` — `points` field, user enters a count
- `speedup` — `pointsPerMin` field, user enters speed-up denominations or total minutes
- `tiered` — `tiers` array with `{ level, points }`, user enters count per level

Example: to change the Research Speed-up rate from 150 to 200 on Day 3, find `{ id: 'research_speedup', ... }` in Day 3's actions and update `pointsPerMin`.
