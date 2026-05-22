# LW-Calc Design Spec

**Date:** 2026-05-22  
**Status:** Implemented

## Problem

The user plays Last War: Survival and participates in the daily Alliance Duel (VS) event (Mon–Sat). Each day has a unique theme with specific scoring actions. There was no easy way to calculate total expected score before spending resources.

## Solution

A lightweight, mobile-friendly single-page web calculator. Select today's day (auto-detected), enter quantities and speed-ups, see your total score update in real time.

## Architecture

- **React 18 + Vite** — static SPA, zero backend
- **Tailwind CSS** — utility-first, mobile-first layout
- **Deployment** — any static host (Vercel, Netlify, GitHub Pages)

## Data

Point values sourced from in-game screenshots (2026-05-22) and stored in `src/data/days.js`. Three action types:

- `quantity` — simple multiplier (qty × points)
- `speedup` — user enters denomination counts OR total minutes; score = totalMins × pointsPerMin
- `tiered` — separate count per unit level (used for kills/losses on Day 6)

## Day Schedule

| Day | Theme |
|---|---|
| 1 (Mon) | Radar Training |
| 2 (Tue) | Base Expansion |
| 3 (Wed) | Age of Science |
| 4 (Thu) | Train Heroes |
| 5 (Fri) | Total Mobilization |
| 6 (Sat) | Enemy Buster |

Sunday: no duel, banner shown.

## Key UX Decisions

- **Auto day detection** — `new Date().getDay()` maps Mon=1 to Sat=6
- **Day switch resets inputs** — avoids stale data from previous day
- **Multiplier persists** — localStorage, survives refresh; inputs do not
- **Speed-up denominations** — 1/5/10/30/60/180/480/1440 min; total minutes field syncs with denomination inputs
- **Sticky score bar** — always visible, expandable breakdown on tap

## State Shape (App.jsx)

```js
{
  selectedDayId: 1,
  inputs: {
    "construction_speedup": { totalMins: 120, denominations: { 60: 2 } },
    "building_power": 5,
  },
  multiplierPct: 150   // null = not set
}
```
