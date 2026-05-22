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
    <div className="flex items-center gap-3 py-2 border-b border-gray-700 last:border-0">
      <label className="flex-1 text-sm text-gray-300 min-w-0">{action.label}</label>
      <span className="text-xs text-gray-500 font-mono whitespace-nowrap">{formatNumber(action.points)}</span>
      <div className="flex items-center gap-2">
        <input
          type="text"
          inputMode="decimal"
          value={display}
          onChange={handleChange}
          placeholder="0"
          className="w-20 bg-gray-700 border border-gray-600 rounded px-2 py-1 text-right text-sm text-white focus:outline-none focus:border-amber-500"
        />
        <span className="w-28 text-right text-sm text-amber-400 font-mono">
          {subtotal > 0 ? `+${formatNumber(Math.round(subtotal))}` : <span className="text-gray-600">—</span>}
        </span>
      </div>
    </div>
  )
}
