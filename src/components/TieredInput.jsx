import { formatNumber } from '../utils.js'

export default function TieredInput({ action, value, onChange }) {
  const counts = value ?? {}
  const subtotal = action.tiers.reduce(
    (sum, tier) => sum + (counts[tier.level] || 0) * tier.points,
    0
  )

  return (
    <div className="border-b border-lw-panel-hi last:border-0">
      {/* Header row */}
      <div className="flex items-center px-4 py-3.5">
        <div className={`w-[3px] h-8 rounded-full mr-3 flex-shrink-0 ${subtotal > 0 ? 'bg-lw-gold' : 'bg-lw-gold-dim'}`} />
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-lw-tan">{action.label}</div>
        </div>
        <div className={`text-sm font-bold tabular min-w-[72px] text-right ${subtotal > 0 ? 'text-lw-gold' : 'text-lw-khaki'}`}>
          {subtotal > 0 ? formatNumber(subtotal) : '—'}
        </div>
      </div>

      {/* Tier inputs */}
      <div className="border-t border-lw-panel-hi pl-8 pr-4 pb-3.5 pt-2.5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-3 gap-y-2">
          {action.tiers.map((tier) => (
            <div key={tier.level} className="flex items-center gap-1.5">
              <input
                type="number"
                min="0"
                value={counts[tier.level] || ''}
                onChange={(e) =>
                  onChange({ ...counts, [tier.level]: parseFloat(e.target.value) || 0 })
                }
                placeholder="0"
                className="w-14 bg-lw-deep border border-lw-border rounded px-2 py-1 text-right text-xs text-lw-ivory tabular focus:outline-none focus:border-lw-border-hi transition-colors"
              />
              <div>
                <div className="text-[11px] text-lw-khaki leading-tight">Lv.{tier.level}</div>
                <div className="text-[9px] text-lw-border-hi tabular leading-tight">{formatNumber(tier.points)}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
