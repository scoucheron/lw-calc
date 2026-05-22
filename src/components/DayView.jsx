import ActionInput from './ActionInput.jsx'
import SpeedupInput from './SpeedupInput.jsx'
import TieredInput from './TieredInput.jsx'

export default function DayView({ day, inputs, onInputChange }) {
  return (
    <div className="space-y-0">
      {day.actions.map((action) => {
        if (action.type === 'speedup') {
          return (
            <SpeedupInput
              key={action.id}
              action={action}
              value={inputs[action.id]}
              onChange={(v) => onInputChange(action.id, v)}
            />
          )
        }
        if (action.type === 'tiered') {
          return (
            <TieredInput
              key={action.id}
              action={action}
              value={inputs[action.id]}
              onChange={(v) => onInputChange(action.id, v)}
            />
          )
        }
        return (
          <ActionInput
            key={action.id}
            action={action}
            value={inputs[action.id]}
            onChange={(v) => onInputChange(action.id, v)}
          />
        )
      })}
    </div>
  )
}
