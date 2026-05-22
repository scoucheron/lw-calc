import { useState } from 'react'
import { formatNumber } from '../utils.js'

export default function ScoreDisplay({ baseScore, multiplierPct, breakdown }) {
  const [expanded, setExpanded] = useState(false)
  const multiplier = multiplierPct != null ? 1 + multiplierPct / 100 : 1
  const total = baseScore * multiplier
  const activeBreakdown = breakdown.filter((b) => b.subtotal > 0)

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-gray-900 border-t border-gray-700 shadow-2xl">
      <button
        onClick={() => setExpanded((e) => !e)}
        className="w-full px-4 py-3 flex items-center justify-between"
      >
        <div className="text-left">
          <div className="text-2xl font-bold text-amber-400 font-mono">
            {formatNumber(Math.round(total))}
            <span className="text-sm text-gray-400 font-normal ml-1">pts</span>
          </div>
          {multiplierPct != null && baseScore > 0 && (
            <div className="text-xs text-gray-500">
              base {formatNumber(Math.round(baseScore))} × {(multiplier).toFixed(2)}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2 text-gray-400 text-sm">
          {activeBreakdown.length > 0 && (
            <span>{expanded ? '▲ Hide' : '▼ Breakdown'}</span>
          )}
        </div>
      </button>

      {expanded && activeBreakdown.length > 0 && (
        <div className="px-4 pb-4 max-h-48 overflow-y-auto border-t border-gray-700">
          {activeBreakdown.map((b) => (
            <div key={b.id} className="flex justify-between py-1 text-sm">
              <span className="text-gray-400">{b.label}</span>
              <span className="text-amber-300 font-mono">+{formatNumber(Math.round(b.subtotal * multiplier))}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
