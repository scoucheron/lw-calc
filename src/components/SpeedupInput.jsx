import { useState, useEffect } from 'react'
import { SPEEDUP_DENOMINATIONS } from '../data/days.js'
import { formatNumber } from '../utils.js'

export default function SpeedupInput({ action, value, onChange }) {
  // value = { totalMins: number, denominations: { [minutes]: count } }
  const denoms = value?.denominations ?? {}
  const totalMins = value?.totalMins ?? 0

  const [directMinutes, setDirectMinutes] = useState('')

  // Keep direct-minutes input in sync when denominations change
  useEffect(() => {
    const fromDenoms = SPEEDUP_DENOMINATIONS.reduce(
      (sum, d) => sum + (denoms[d.minutes] || 0) * d.minutes,
      0
    )
    if (fromDenoms !== totalMins) return
    setDirectMinutes(totalMins > 0 ? String(totalMins) : '')
  }, [totalMins])

  function handleDenomChange(minutes, count) {
    const newDenoms = { ...denoms, [minutes]: count }
    const newTotal = SPEEDUP_DENOMINATIONS.reduce(
      (sum, d) => sum + (newDenoms[d.minutes] || 0) * d.minutes,
      0
    )
    setDirectMinutes(newTotal > 0 ? String(newTotal) : '')
    onChange({ totalMins: newTotal, denominations: newDenoms })
  }

  function handleDirectMinutesChange(raw) {
    setDirectMinutes(raw)
    const mins = parseFloat(raw) || 0
    onChange({ totalMins: mins, denominations: {} })
  }

  const subtotal = totalMins * action.pointsPerMin

  return (
    <div className="py-2 border-b border-gray-700 last:border-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-200">
          {action.label}
          <span className="text-xs text-gray-600 ml-2">{formatNumber(action.pointsPerMin)} pts/min</span>
        </span>
        <span className="text-sm text-amber-400 font-mono">
          {subtotal > 0 ? `+${formatNumber(subtotal)}` : <span className="text-gray-600">—</span>}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 mb-2">
        {SPEEDUP_DENOMINATIONS.map((d) => (
          <div key={d.minutes} className="flex items-center gap-1">
            <input
              type="number"
              min="0"
              value={denoms[d.minutes] || ''}
              onChange={(e) => handleDenomChange(d.minutes, parseFloat(e.target.value) || 0)}
              placeholder="0"
              className="w-14 bg-gray-700 border border-gray-600 rounded px-2 py-1 text-right text-xs text-white focus:outline-none focus:border-amber-500"
            />
            <span className="text-xs text-gray-400 whitespace-nowrap">× {d.label}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">or total minutes:</span>
        <input
          type="number"
          min="0"
          value={directMinutes}
          onChange={(e) => handleDirectMinutesChange(e.target.value)}
          placeholder="0"
          className="w-24 bg-gray-700 border border-gray-500 rounded px-2 py-1 text-right text-xs text-white focus:outline-none focus:border-amber-400"
        />
        <span className="text-xs text-gray-500">
          = {formatNumber(totalMins)} min × {formatNumber(action.pointsPerMin)} pts
        </span>
      </div>
    </div>
  )
}
