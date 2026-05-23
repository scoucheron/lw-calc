import { useState } from 'react'
import { formatNumber } from '../utils.js'

export default function ScoreDisplay({ baseScore, multiplierPct, breakdown }) {
  const [expanded, setExpanded] = useState(false)
  const multiplier = multiplierPct != null ? 1 + multiplierPct / 100 : 1
  const total = baseScore * multiplier
  const activeBreakdown = breakdown.filter((b) => b.subtotal > 0)

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t border-lw-border bg-gradient-to-t from-lw-deep via-lw-deep to-transparent">
      <div className="max-w-2xl mx-auto px-5 pt-3 pb-5">

        {/* Breakdown panel */}
        {expanded && activeBreakdown.length > 0 && (
          <div className="bg-lw-panel border border-lw-border rounded-xl px-4 py-3 mb-3 space-y-1.5 max-h-40 overflow-y-auto scrollbar-hide">
            {activeBreakdown.map((b) => (
              <div key={b.id} className="flex justify-between">
                <span className="text-xs text-lw-khaki">{b.label}</span>
                <span className="text-xs text-lw-stone tabular font-medium">
                  {formatNumber(Math.round(b.subtotal * multiplier))}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Score row */}
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="text-[11px] text-lw-khaki uppercase tracking-widest mb-0.5">Total Score</div>
            {multiplierPct != null && baseScore > 0 && (
              <div className="text-[11px] text-lw-khaki tabular">
                {formatNumber(Math.round(baseScore))} base × {multiplier.toFixed(2)}×
              </div>
            )}
            {activeBreakdown.length > 0 && (
              <button
                onClick={() => setExpanded((e) => !e)}
                className="text-[11px] text-lw-khaki hover:text-lw-stone transition-colors mt-0.5"
              >
                {expanded ? '▲ skjul' : '▼ breakdown'}
              </button>
            )}
          </div>
          <div className="text-3xl font-black text-lw-gold tabular tracking-tight leading-none">
            {formatNumber(Math.round(total))}
          </div>
        </div>

      </div>
    </div>
  )
}
