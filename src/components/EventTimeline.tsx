import type { MatchEvent } from '@/types'
import { formatMatchTime } from '@/utils/formatMatchTime'

interface EventTimelineProps {
  events: MatchEvent[]
}

/**
 * Renders a chronological timeline of match events (goals, cards, substitutions).
 *
 * Events are sorted by minute in ascending order. Home events are left-aligned,
 * away events are right-aligned (via flex-row-reverse).
 *
 * Event icons:
 * - Goal: Football icon (green)
 * - Yellow card: Yellow rectangle
 * - Red card: Red rectangle
 * - Substitution: Up/down arrows indicating player in/out on separate lines
 *
 * @param events - Array of match events. If empty, renders a placeholder message.
 *
 * @example
 * <EventTimeline events={match.events} />
 * // Renders sorted events with type-specific icons and player names
 */
function GoalIcon() {
  return (
    <svg className="w-5 h-5 text-green-600" viewBox="0 0 20 20" fill="currentColor" aria-label="Gol">
      <circle cx="10" cy="10" r="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="10" r="3" fill="currentColor" />
      <line x1="10" y1="2" x2="10" y2="7" stroke="currentColor" strokeWidth="1" />
      <line x1="10" y1="13" x2="10" y2="18" stroke="currentColor" strokeWidth="1" />
      <line x1="2" y1="10" x2="7" y2="10" stroke="currentColor" strokeWidth="1" />
      <line x1="13" y1="10" x2="18" y2="10" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

function YellowCardIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" aria-label="Tarjeta amarilla">
      <rect x="5" y="2" width="10" height="16" rx="1" fill="#FACC15" />
    </svg>
  )
}

function RedCardIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 20 20" aria-label="Tarjeta roja">
      <rect x="5" y="2" width="10" height="16" rx="1" fill="#EF4444" />
    </svg>
  )
}

function SubstitutionIcon() {
  return (
    <svg className="w-5 h-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor" aria-label="Sustitución">
      <path d="M7 4l-4 4 4 4" stroke="red" strokeWidth="2" fill="none" />
      <path d="M13 4l4 4-4 4" stroke="green" strokeWidth="2" fill="none" />
    </svg>
  )
}

function EventIcon({ type }: { type: MatchEvent['type'] }) {
  switch (type) {
    case 'goal':
      return <GoalIcon />
    case 'yellow':
      return <YellowCardIcon />
    case 'red':
      return <RedCardIcon />
    case 'substitution':
      return <SubstitutionIcon />
  }
}

export function EventTimeline({ events }: EventTimelineProps) {
  const sorted = [...events].sort((a, b) => a.minute - b.minute)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 mt-4" data-testid="event-timeline">
      <h2 className="text-lg font-semibold mb-4">Eventos</h2>
      {sorted.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400 text-sm">No hay eventos registrados.</p>
      ) : (
        <ul className="space-y-3">
          {sorted.map((event, index) => (
            <li
              key={`${event.minute}-${event.type}-${event.player}-${index}`}
              className={`flex items-start gap-3 text-sm ${event.side === 'away' ? 'flex-row-reverse text-right' : ''}`}
              data-testid="event-item"
            >
              <EventIcon type={event.type} />
              <div>
                {event.type === 'substitution' ? (
                  <>
                    <div>
                      <span aria-label="Entra">&#x2191;</span> {event.player}
                    </div>
                    <div className="text-gray-500 dark:text-gray-400">
                      <span aria-label="Sale">&#x2193;</span> {event.playerOut}
                    </div>
                  </>
                ) : (
                  <span>{event.player}</span>
                )}
              </div>
              <span className="text-gray-400 dark:text-gray-500 whitespace-nowrap ml-auto">
                {formatMatchTime(event.minute)}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
