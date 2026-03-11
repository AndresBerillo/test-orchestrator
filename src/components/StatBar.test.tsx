import { render, screen } from '@testing-library/react'
import { StatBar } from './StatBar'

describe('StatBar', () => {
  it('renders 50%/50% when both values are zero without throwing', () => {
    render(<StatBar label="Tiros totales" homeValue={0} awayValue={0} />)

    const homeBar = screen.getByTestId('home-bar')
    const awayBar = screen.getByTestId('away-bar')
    expect(homeBar).toHaveStyle({ width: '50%' })
    expect(awayBar).toHaveStyle({ width: '50%' })
  })

  it('renders possession 58% home / 42% away correctly', () => {
    render(<StatBar label="Posesión" homeValue={58} awayValue={42} isPercentage />)

    const homeBar = screen.getByTestId('home-bar')
    const awayBar = screen.getByTestId('away-bar')
    expect(homeBar).toHaveStyle({ width: '58%' })
    expect(awayBar).toHaveStyle({ width: '42%' })

    expect(screen.getByTestId('home-value')).toHaveTextContent('58%')
    expect(screen.getByTestId('away-value')).toHaveTextContent('42%')
  })

  it('displays raw numbers when not percentage', () => {
    render(<StatBar label="Tiros totales" homeValue={12} awayValue={10} />)

    expect(screen.getByTestId('home-value')).toHaveTextContent('12')
    expect(screen.getByTestId('away-value')).toHaveTextContent('10')
  })
})
