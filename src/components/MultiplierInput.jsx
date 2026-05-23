export default function MultiplierInput({ value, onChange }) {
  return (
    <div className="flex items-center gap-2 bg-lw-panel border border-lw-border rounded-lg px-3 py-1.5">
      <label className="text-[11px] text-lw-khaki uppercase tracking-widest whitespace-nowrap">VS Bonus</label>
      <input
        type="number"
        min="0"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value === '' ? null : parseFloat(e.target.value) || 0)}
        placeholder="0"
        className="w-12 bg-lw-deep border border-lw-border-hi rounded px-2 py-1 text-right text-sm font-bold text-lw-gold tabular focus:outline-none focus:border-lw-gold transition-colors"
      />
      <span className="text-[11px] text-lw-khaki">%</span>
      {value != null && (
        <span className="text-xs text-lw-gold font-semibold tabular">= {(1 + value / 100).toFixed(2)}×</span>
      )}
    </div>
  )
}
