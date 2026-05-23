export default function MultiplierInput({ value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-2">
        <label className="text-xs text-gray-400 whitespace-nowrap">VS Research Bonus %</label>
        <input
          type="number"
          min="0"
          value={value ?? ''}
          onChange={(e) => onChange(e.target.value === '' ? null : parseFloat(e.target.value) || 0)}
          placeholder="e.g. 50"
          className="w-24 bg-gray-700 border border-gray-600 rounded px-2 py-1 text-right text-sm text-white focus:outline-none focus:border-amber-500"
        />
        {value != null && (
          <span className="text-xs text-gray-400">= {(1 + value / 100).toFixed(2)}×</span>
        )}
      </div>
      <p className="text-xs text-gray-500">Score bonus from Alliance Duel research (Tech Center). Leave empty if unsure.</p>
    </div>
  )
}
