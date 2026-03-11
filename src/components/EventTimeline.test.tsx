import { render, screen, within } from '@testing-library/react'
import { EventTimeline } from './EventTimeline'
import type { MatchEvent } from '@/types'

describe('EventTimeline', () => {
  it('renders events sorted ascending by minute', () => {
    const events: MatchEvent[] = [
      { minute: 55, type: 'goal', player: 'Player B', side: 'away' },
      { minute: 23, type: 'goal', player: 'Player A', side: 'home' },
      { minute: 80, type: 'yellow', player: 'Player C', side: 'away' },
    ]

    render(<EventTimeline events={events} />)

    const items = screen.getAllByTestId('event-item')
    expect(items[0]).toHaveTextContent("23'")
    expect(items[1]).toHaveTextContent("55'")
    expect(items[2]).toHaveTextContent("80'")
  })

  it('renders goal events with player name and minute', () => {
    const events: MatchEvent[] = [
      { minute: 23, type: 'goal', player: 'Edinson Cavani', side: 'home' },
    ]

    render(<EventTimeline events={events} />)

    const item = screen.getByTestId('event-item')
    expect(item).toHaveTextContent('Edinson Cavani')
    expect(item).toHaveTextContent("23'")

    const goalIcon = within(item).getByLabelText('Gol')
    expect(goalIcon).toBeInTheDocument()
  })

  it('renders yellow card events with yellow card icon', () => {
    const events: MatchEvent[] = [
      { minute: 34, type: 'yellow', player: 'Gabriel Rojas', side: 'away' },
    ]

    render(<EventTimeline events={events} />)

    const item = screen.getByTestId('event-item')
    const icon = within(item).getByLabelText('Tarjeta amarilla')
    expect(icon).toBeInTheDocument()
  })

  it('renders red card events with red card icon', () => {
    const events: MatchEvent[] = [
      { minute: 60, type: 'red', player: 'Nahuel Barrios', side: 'home' },
    ]

    render(<EventTimeline events={events} />)

    const item = screen.getByTestId('event-item')
    const icon = within(item).getByLabelText('Tarjeta roja')
    expect(icon).toBeInTheDocument()
  })

  it('renders substitution with playerIn (up-arrow) and playerOut (down-arrow)', () => {
    const events: MatchEvent[] = [
      {
        minute: 70,
        type: 'substitution',
        player: 'Pol Fernández',
        playerOut: 'Guillermo Fernández',
        side: 'away',
      },
    ]

    render(<EventTimeline events={events} />)

    const item = screen.getByTestId('event-item')
    expect(item).toHaveTextContent('Pol Fernández')
    expect(item).toHaveTextContent('Guillermo Fernández')

    const upArrow = within(item).getByLabelText('Entra')
    const downArrow = within(item).getByLabelText('Sale')
    expect(upArrow).toBeInTheDocument()
    expect(downArrow).toBeInTheDocument()
  })

  it('renders 90+3\' for minute 93', () => {
    const events: MatchEvent[] = [
      { minute: 93, type: 'goal', player: 'Late Scorer', side: 'home' },
    ]

    render(<EventTimeline events={events} />)

    const item = screen.getByTestId('event-item')
    expect(item).toHaveTextContent("90+3'")
  })
})
