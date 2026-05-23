import { useState, useEffect } from 'react'
import { SPEEDUP_DENOMINATIONS } from '../data/days.js'
import { formatNumber } from '../utils.js'

export default function SpeedupInput({ action, value, onChange }) {
  const denoms = value?.denominations ?? {}
  const totalMins = value?.totalMins ?? 0

  const [directMinutes, setDirectMinutes] = useState('')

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
    <div className="border-b border-lw-panel-hi last:border-0">
      {/* Header row */}
      <div className="flex items-center px-4 py-3.5">
        <div className={`w-[3px] h-8 rounded-full mr-3 flex-shrink-0 ${subtotal > 0 ? 'bg-lw-gold' : 'bg-lw-gold-dim'}`} />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-lw-tan">{action.label}</div>
          <div className="text-[11px] text-lw-khaki mt-0.5">{formatNumber(action.pointsPerMin)} pts/min</div>
        </div>
        <div className={`text-sm font-bold tabular min-w-[72px] text-right ${subtotal > 0 ? 'text-lw-gold' : 'text-lw-khaki'}`}>
          {subtotal > 0 ? formatNumber(subtotal) : '—'}
        </div>
      </div>

      {/* Denomination grid */}
      <div className="border-t border-lw-panel-hi pl-8 pr-4 pb-3.5 pt-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-2 mb-2.5">
          {SPEEDUP_DENOMINATIONS.map((d) => (
            <div key={d.minutes} className="flex items-center gap-1.5">
              <input
                type="number"
                min="0"
                value={denoms[d.minutes] || ''}
                onChange={(e) => handleDenomChange(d.minutes, parseFloat(e.target.value) || 0)}
                placeholder="0"
                className="w-14 bg-lw-deep border border-lw-border rounded px-2 py-1 text-right text-xs text-lw-ivory tabular focus:outline-none focus:border-lw-border-hi transition-colors"
              />
              <span className="text-[11px] text-lw-khaki whitespace-nowrap">{d.label}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-[11px] text-lw-khaki">or total min:</span>
          <input
            type="number"
            min="0"
            value={directMinutes}
            onChange={(e) => handleDirectMinutesChange(e.target.value)}
            placeholder="0"
            className="w-24 bg-lw-deep border border-lw-border rounded px-2 py-1 text-right text-xs text-lw-ivory tabular focus:outline-none focus:border-lw-border-hi transition-colors"
          />
          <span className="text-[11px] text-lw-khaki">
            = {formatNumber(totalMins)} min × {formatNumber(action.pointsPerMin)} pts
          </span>
        </div>
      </div>
    </div>
  )
}
