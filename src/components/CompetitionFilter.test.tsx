import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { CompetitionFilter } from './CompetitionFilter'
import type { CompetitionFilter as CompetitionFilterType } from '@/types'

function renderFilter(
  activeFilter: CompetitionFilterType = 'all',
  onFilter = vi.fn(),
) {
  const result = render(
    <CompetitionFilter activeFilter={activeFilter} onFilter={onFilter} />,
  )
  return { ...result, onFilter }
}

describe('CompetitionFilter', () => {
  it('renders all four tabs', () => {
    renderFilter()

    expect(screen.getByTestId('filter-tab-all')).toHaveTextContent('Todas')
    expect(screen.getByTestId('filter-tab-liga-profesional')).toHaveTextContent(
      'Liga Pro',
    )
    expect(
      screen.getByTestId('filter-tab-copa-libertadores'),
    ).toHaveTextContent('Libertadores')
    expect(screen.getByTestId('filter-tab-copa-argentina')).toHaveTextContent(
      'Copa ARG',
    )
  })

  it('calls onFilter with "all" when Todas is clicked', async () => {
    const user = userEvent.setup()
    const { onFilter } = renderFilter('liga-profesional')

    await user.click(screen.getByTestId('filter-tab-all'))
    expect(onFilter).toHaveBeenCalledWith('all')
  })

  it('calls onFilter with "liga-profesional" when Liga Pro is clicked', async () => {
    const user = userEvent.setup()
    const { onFilter } = renderFilter()

    await user.click(screen.getByTestId('filter-tab-liga-profesional'))
    expect(onFilter).toHaveBeenCalledWith('liga-profesional')
  })

  it('calls onFilter with "copa-libertadores" when Libertadores is clicked', async () => {
    const user = userEvent.setup()
    const { onFilter } = renderFilter()

    await user.click(screen.getByTestId('filter-tab-copa-libertadores'))
    expect(onFilter).toHaveBeenCalledWith('copa-libertadores')
  })

  it('calls onFilter with "copa-argentina" when Copa ARG is clicked', async () => {
    const user = userEvent.setup()
    const { onFilter } = renderFilter()

    await user.click(screen.getByTestId('filter-tab-copa-argentina'))
    expect(onFilter).toHaveBeenCalledWith('copa-argentina')
  })

  it('applies active styling to the selected tab', () => {
    renderFilter('copa-libertadores')

    const activeTab = screen.getByTestId('filter-tab-copa-libertadores')
    expect(activeTab.className).toContain('bg-blue-600')

    const inactiveTab = screen.getByTestId('filter-tab-all')
    expect(inactiveTab.className).toContain('bg-gray-100')
  })

  it('has horizontal scroll container', () => {
    renderFilter()

    const nav = screen.getByTestId('competition-filter')
    expect(nav.className).toContain('overflow-x-auto')
  })
})
