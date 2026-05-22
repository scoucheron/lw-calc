import { DAYS } from '../data/days.js'

export default function DaySelector({ selectedDay, onSelect }) {
  return (
    <div className="flex gap-1">
      {DAYS.map((day) => (
        <button
          key={day.id}
          onClick={() => onSelect(day.id)}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
            selectedDay === day.id
              ? 'bg-amber-500 text-gray-900'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          Day {day.id}
        </button>
      ))}
    </div>
  )
}
