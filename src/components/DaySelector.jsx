import { DAYS } from '../data/days.js'

export default function DaySelector({ selectedDay, onSelect }) {
  return (
    <div className="flex gap-1">
      {DAYS.map((day) => (
        <button
          key={day.id}
          onClick={() => onSelect(day.id)}
          className={`flex-1 py-2.5 rounded-lg text-[11px] font-bold tracking-wider uppercase transition-all duration-200 ${
            selectedDay === day.id
              ? 'bg-lw-gold text-lw-deep'
              : 'bg-lw-panel border border-lw-border text-lw-khaki hover:border-lw-border-hi hover:text-lw-stone'
          }`}
        >
          Day {day.id}
        </button>
      ))}
    </div>
  )
}
