# LW-Calc

Alliance Duel (VS) score calculator for Last War: Survival. Single-page React app — enter resources and speed-ups, see your total duel score in real time.

## Stack

- React 18 + Vite 5
- Tailwind CSS 3
- No backend, no routing — purely static files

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

Deploy `dist/` to Vercel, Netlify, or GitHub Pages. No server required.

## Updating point values

All point values live in **`src/data/days.js`**. Each day is an object with an `actions` array. Action types:

- `quantity` — `points` field, user enters a count
- `speedup` — `pointsPerMin` field, user enters speed-up denominations or total minutes
- `tiered` — `tiers` array with `{ level, points }`, user enters count per level

Example: to change the Research Speed-up rate from 150 to 200 on Day 3, find `{ id: 'research_speedup', ... }` in Day 3's actions and update `pointsPerMin`.

## Component map

| File | Purpose |
|---|---|
| `src/App.jsx` | Root — state, score calculation, layout |
| `src/data/days.js` | All point values + `getTodayDayId()` helper |
| `src/utils.js` | `formatNumber()` for thousand separators |
| `src/components/DaySelector.jsx` | Tab strip, auto-selects today |
| `src/components/DayView.jsx` | Renders action inputs for selected day |
| `src/components/ActionInput.jsx` | Single quantity input row |
| `src/components/SpeedupInput.jsx` | Speed-up with denomination breakdown + total minutes |
| `src/components/TieredInput.jsx` | Per-level inputs (kills/losses on Day 6) |
| `src/components/MultiplierInput.jsx` | Optional bonus % field (persisted to localStorage) |
| `src/components/ScoreDisplay.jsx` | Sticky bottom bar with total + expandable breakdown |

## Multiplier

The optional "VS Research Bonus %" field applies your Alliance Duel score bonus from the Tech Center research tree. All point values in `days.js` are **base rates** (no research bonus). The bonus is a multiplier on top: `total = base × (1 + bonus/100)`.

Example: if your research gives +50%, enter `50` → all scores multiply by 1.50×. The per-activity "Incentive" research nodes each give around +50%, and a global "Duel Expert"-style node may add more — check your own Tech Center for the exact %. Value persists across page refreshes via localStorage.
