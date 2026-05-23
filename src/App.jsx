import { useState, useEffect } from 'react'
import { DAYS, getTodayDayId } from './data/days.js'
import DaySelector from './components/DaySelector.jsx'
import DayView from './components/DayView.jsx'
import MultiplierInput from './components/MultiplierInput.jsx'
import ScoreDisplay from './components/ScoreDisplay.jsx'

const MULTIPLIER_KEY = 'lw-calc-multiplier'

function calcBaseScore(day, inputs) {
  let score = 0
  const breakdown = []

  for (const action of day.actions) {
    if (action.type === 'quantity') {
      const qty = inputs[action.id] ?? 0
      const subtotal = qty * action.points
      score += subtotal
      breakdown.push({ id: action.id, label: action.label, subtotal })
    } else if (action.type === 'speedup') {
      const totalMins = inputs[action.id]?.totalMins ?? 0
      const subtotal = totalMins * action.pointsPerMin
      score += subtotal
      breakdown.push({ id: action.id, label: action.label, subtotal })
    } else if (action.type === 'tiered') {
      const counts = inputs[action.id] ?? {}
      const subtotal = action.tiers.reduce(
        (sum, tier) => sum + (counts[tier.level] || 0) * tier.points,
        0
      )
      score += subtotal
      breakdown.push({ id: action.id, label: action.label, subtotal })
    }
  }

  return { score, breakdown }
}

export default function App() {
  const todayId = getTodayDayId()
  const [selectedDayId, setSelectedDayId] = useState(todayId ?? 1)
  const [inputs, setInputs] = useState({})
  const [multiplierPct, setMultiplierPct] = useState(() => {
    const saved = localStorage.getItem(MULTIPLIER_KEY)
    return saved !== null ? JSON.parse(saved) : null
  })

  useEffect(() => {
    if (multiplierPct === null) {
      localStorage.removeItem(MULTIPLIER_KEY)
    } else {
      localStorage.setItem(MULTIPLIER_KEY, JSON.stringify(multiplierPct))
    }
  }, [multiplierPct])

  function handleDaySelect(id) {
    setSelectedDayId(id)
    setInputs({})
  }

  function handleInputChange(actionId, value) {
    setInputs((prev) => ({ ...prev, [actionId]: value }))
  }

  const day = DAYS.find((d) => d.id === selectedDayId)
  const { score: baseScore, breakdown } = calcBaseScore(day, inputs)

  return (
    <div className="min-h-screen bg-lw-deep text-lw-ivory">
      {/* Header */}
      <div className="border-b border-lw-border">
        <div className="max-w-2xl mx-auto px-5 py-4 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <div className="text-lg font-extrabold tracking-[.04em] text-lw-gold">ALLIANCE DUEL</div>
            <div className="text-xs text-lw-khaki tracking-[.06em] uppercase mt-0.5">Score Calculator</div>
          </div>
          <MultiplierInput value={multiplierPct} onChange={setMultiplierPct} />
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-5 pb-36">
        {/* Sunday banner */}
        {todayId === null && (
          <div className="mt-4 px-4 py-2 bg-lw-panel border border-lw-border rounded-lg text-[11px] text-lw-khaki text-center">
            No Alliance Duel today (Sunday) — showing Day 1 for planning
          </div>
        )}

        {/* Day selector */}
        <div className="mt-4 mb-4">
          <DaySelector selectedDay={selectedDayId} onSelect={handleDaySelect} />
        </div>

        {/* Day title */}
        <div className="flex items-center gap-2 mb-3">
          <div className="w-[3px] h-5 bg-lw-gold rounded-full" />
          <h2 className="text-base font-bold text-lw-ivory tracking-wide">
            Day {day.id} — {day.name}
          </h2>
        </div>

        {/* Actions */}
        <DayView day={day} inputs={inputs} onInputChange={handleInputChange} />
      </div>

      {/* Sticky score bar */}
      <ScoreDisplay
        baseScore={baseScore}
        multiplierPct={multiplierPct}
        breakdown={breakdown}
      />
    </div>
  )
}
