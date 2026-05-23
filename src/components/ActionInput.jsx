import { useState, useEffect } from 'react'
import { formatNumber } from '../utils.js'

function parseGiga(text, batchSize) {
  const lower = text.trim().toLowerCase()
  if (lower.endsWith('g')) {
    const num = parseFloat(lower) || 0
    const raw = num * 1_000_000_000
    return batchSize ? raw / batchSize : raw
  }
  return parseFloat(text) || 0
}

export default function ActionInput({ action, value, onChange }) {
  const [display, setDisplay] = useState('')

  useEffect(() => {
    if (!value) setDisplay('')
  }, [value])

  function handleChange(e) {
    const text = e.target.value
    setDisplay(text)
    onChange(parseGiga(text, action.batchSize))
  }

  const qty = display ? parseGiga(display, action.batchSize) : (value || 0)
  const subtotal = qty * action.points

  return (
    <div className="flex items-center px-4 py-3.5 border-b border-lw-panel-hi last:border-0 transition-colors duration-150 hover:bg-lw-panel-hi">
      <div className={`w-[3px] h-8 rounded-full mr-3 flex-shrink-0 ${subtotal > 0 ? 'bg-lw-gold' : 'bg-lw-gold-dim'}`} />
      <div className="flex-1 min-w-0">
        <div className="text-sm font-semibold text-lw-tan">{action.label}</div>
        <div className="text-[11px] text-lw-khaki mt-0.5">{formatNumber(action.points)} pts each</div>
      </div>
      <div className="flex items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          value={display}
          onChange={handleChange}
          placeholder="0"
          className="w-20 bg-lw-deep border border-lw-border rounded-md px-2 py-1.5 text-sm text-right text-lw-ivory tabular focus:outline-none focus:border-lw-border-hi transition-colors"
        />
        <div className="min-w-[72px] text-right text-sm font-bold tabular text-lw-gold">
          {subtotal > 0 ? formatNumber(Math.round(subtotal)) : <span className="text-lw-border-hi">—</span>}
        </div>
      </div>
    </div>
  )
}
