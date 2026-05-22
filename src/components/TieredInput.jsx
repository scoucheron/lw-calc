import { formatNumber } from '../utils.js'

export default function TieredInput({ action, value, onChange }) {
  // value = { [level]: count }
  const counts = value ?? {}
  const subtotal = action.tiers.reduce(
    (sum, tier) => sum + (counts[tier.level] || 0) * tier.points,
    0
  )

  return (
    <div className="py-2 border-b border-gray-700 last:border-0">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-200">{action.label}</span>
        <span className="text-sm text-amber-400 font-mono">
          {subtotal > 0 ? `+${formatNumber(subtotal)}` : <span className="text-gray-600">—</span>}
        </span>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
        {action.tiers.map((tier) => (
          <div key={tier.level} className="flex items-center gap-1">
            <input
              type="number"
              min="0"
              value={counts[tier.level] || ''}
              onChange={(e) =>
                onChange({ ...counts, [tier.level]: parseFloat(e.target.value) || 0 })
              }
              placeholder="0"
              className="w-14 bg-gray-700 border border-gray-600 rounded px-2 py-1 text-right text-xs text-white focus:outline-none focus:border-amber-500"
            />
            <span className="text-xs text-gray-400">Lv.{tier.level}</span>
            <span className="text-xs text-gray-600 font-mono">{formatNumber(tier.points)}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
