import { useEffect, useState } from 'react'
import { matches as mockMatches } from '@/data/matches'
import type { Match } from '@/types'

interface UseMatchesReturn {
  matches: Match[]
  isLoading: boolean
}

/**
 * Hook for fetching and managing match data with loading state.
 *
 * Simulates data loading with a 400ms delay to provide a realistic loading UI.
 * Currently loads mock data; can be extended to connect to a real API.
 *
 * @returns {UseMatchesReturn} Object with `matches` array and `isLoading` boolean
 *
 * @example
 * const { matches, isLoading } = useMatches()
 * if (isLoading) return <LoadingSpinner />
 * return <MatchList matches={matches} />
 *
 * @note When connected to a live API, consider wrapping dependent components
 * in React.memo() to avoid unnecessary re-renders on polling updates.
 */
export function useMatches(): UseMatchesReturn {
  const [isLoading, setIsLoading] = useState(true)
  const [matches, setMatches] = useState<Match[]>([])

  useEffect(() => {
    const timer = setTimeout(() => {
      setMatches(mockMatches)
      setIsLoading(false)
    }, 400)

    return () => clearTimeout(timer)
  }, [])

  return { matches, isLoading }
}
