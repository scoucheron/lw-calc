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
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="max-w-2xl mx-auto px-4 pb-32">
        {/* Header */}
        <div className="flex items-center justify-between py-4 gap-4">
          <div>
            <h1 className="text-lg font-bold text-amber-400">Alliance Duel Score Calculator</h1>
            <p className="text-xs text-gray-500">Last War: Survival</p>
          </div>
          <MultiplierInput value={multiplierPct} onChange={setMultiplierPct} />
        </div>

        {/* Sunday banner */}
        {todayId === null && (
          <div className="mb-4 px-4 py-2 bg-gray-800 border border-gray-600 rounded-lg text-sm text-gray-400 text-center">
            No Alliance Duel today (Sunday) — showing Day 1 for planning
          </div>
        )}

        {/* Day selector */}
        <div className="mb-4">
          <DaySelector selectedDay={selectedDayId} onSelect={handleDaySelect} />
        </div>

        {/* Day title */}
        <h2 className="text-base font-semibold text-gray-200 mb-3">
          Day {day.id} — {day.name}
        </h2>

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
