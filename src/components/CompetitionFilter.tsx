import type { CompetitionFilter as CompetitionFilterType } from '@/types'

interface Tab {
  id: CompetitionFilterType
  label: string
}

const TABS: Tab[] = [
  { id: 'all', label: 'Todas' },
  { id: 'liga-profesional', label: 'Liga Pro' },
  { id: 'copa-libertadores', label: 'Libertadores' },
  { id: 'copa-argentina', label: 'Copa ARG' },
]

/**
 * Props for the CompetitionFilter component.
 */
interface CompetitionFilterProps {
  /** The currently active filter value */
  activeFilter: CompetitionFilterType
  /** Callback invoked when a filter tab is clicked, passing the selected competition ID */
  onFilter: (id: CompetitionFilterType) => void
}

/**
 * Tab-based filter component for browsing matches by competition.
 *
 * Displays four filter tabs (Todas, Liga Pro, Libertadores, Copa ARG) in a horizontal
 * layout with hidden scrollbar at narrow viewports. The active tab is highlighted in blue.
 * At mobile widths (≤375px), tabs scroll horizontally without showing a scrollbar.
 *
 * @example
 * ```tsx
 * const [activeFilter, setActiveFilter] = useState<CompetitionFilterType>('all')
 * return <CompetitionFilter activeFilter={activeFilter} onFilter={setActiveFilter} />
 * ```
 */
export function CompetitionFilter({
  activeFilter,
  onFilter,
}: CompetitionFilterProps) {
  return (
    <nav
      data-testid="competition-filter"
      className="mb-4 overflow-x-auto scrollbar-hide"
    >
      <div className="flex gap-2 whitespace-nowrap">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            data-testid={`filter-tab-${tab.id}`}
            onClick={() => onFilter(tab.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeFilter === tab.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
