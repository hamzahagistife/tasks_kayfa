import { getSeatsStatus } from '../utils/movies.js'

const TONE_CLASSES = {
  red: 'bg-red-500/15 text-red-300 ring-red-400/40',
  amber: 'bg-amber-400/15 text-amber-200 ring-amber-300/40',
  green: 'bg-emerald-500/15 text-emerald-300 ring-emerald-400/40',
}

function SeatsLabel({ seats }) {
  const { tone, text } = getSeatsStatus(seats)

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${TONE_CLASSES[tone]}`}>
      {text}
    </span>
  )
}

export default SeatsLabel
