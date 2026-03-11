# GoalFeed

A modern web application for Argentine football match results and statistics. GoalFeed provides a clean, fast, and mobile-first experience for viewing live match updates, detailed statistics, and competition schedules.

## Features

- **Match Listings** (`/`): Browse matches by date, grouped by competition (Liga Profesional, Copa Libertadores, Copa Argentina) with skeleton loading
  - **CompetitionFilter**: Tab-based filter bar with four options (Todas, Liga Pro, Libertadores, Copa ARG)
    - Defaults to "Todas" on load; state resets when navigating away and returning
    - Displays empty state message when filter returns zero matches
    - Horizontal scroll with hidden scrollbar at mobile viewports (≤375px) prevents page overflow
  - Three match card variants: Live (with pulsing "EN VIVO" badge and current minute), Finished (with "FINALIZADO" badge), and Upcoming (with scheduled time)
  - Responsive team names: full name on tablet+, truncated 3-char shortName on mobile
  - Conditional routing: live matches navigate to `/match/:id/live`, finished/upcoming to `/match/:id`
- **Match Details** (`/match/:id`): View detailed match information with comprehensive UI
  - **ScoreBoard**: Displays team names and match status (score for finished/live matches, scheduled time for upcoming)
  - **StatsPanel**: Shows 7 comparative statistics in bar chart format (possession, shots, corners, fouls, cards)
  - **EventTimeline**: Chronological timeline of match events with type-specific icons
    - Goals: Football icon with player name and minute
    - Cards: Yellow and red card icons
    - Substitutions: Up/down arrows indicating player in and player out
  - **Breadcrumb**: Navigation showing "Inicio > [Competition] > Fecha [Round]" (Round segment omitted when undefined)
  - Dynamic content: Finished/live matches show stats; upcoming matches show placeholder text; invalid match IDs display error message
- **Live Matches** (`/match/:id/live`): Simulated live match with real-time statistics, event timeline, and play/pause control (CARD-007)
  - **useLiveMatch Hook**: Manages 30-second interval ticks that advance minutes, update possession (±2-5% per tick, clamped 30-70%), and increment shots/corners/fouls per probability distributions
  - **Live Scoreboard**: Updates dynamically as goal events fire at their scheduled minute
  - **Live Stats Panel**: Shows evolving statistics (possession, shots, corners, fouls) from the simulation
  - **Event Feed**: Displays match events (goals, cards, substitutions) as they occur at their scheduled minute
  - **EN VIVO Badge**: Pulsing red badge when simulation is running; stops pulsing at minute 90
  - **Pause/Resume**: Button to pause and resume simulation without resetting the minute
  - **Auto-Redirect Guard**: Navigates non-live matches to `/match/:id` detail page
- **SEO & Accessibility** (CARD-008)
  - **Dynamic Page Titles**: react-helmet-async provides SEO-optimized titles per page (e.g., finished match: "Boca Juniors 2-1 River Plate | GoalFeed", live match: "EN VIVO: Defensa y Justicia vs Lanús | GoalFeed")
  - **WCAG Compliance**: Semantic HTML (`<header>`, `<main>`, `<footer>`), aria-live regions for live stats, and aria-labels on interactive elements
  - **Keyboard Navigation**: Visible focus ring on all focusable elements via global *:focus-visible CSS rule with outline ring
  - **ScrollToTop Button**: Floating button (bottom-right) appears when scrollY >= 300px; smoothly scrolls page to top on click with aria-label "Volver al inicio"
- **Dark Mode**: Toggle between light and dark themes, persisted to localStorage
- **Mobile-Optimized**: Mobile-first responsive design with Tailwind CSS
- **Type-Safe**: Full TypeScript with strict mode enabled
- **Fast Development**: Vite 5 with Hot Module Replacement (HMR)

## Quick Start

### Prerequisites

- Node.js 18+ and npm 9+

### Installation

```bash
npm install
```

### Development

Start the Vite development server:

```bash
npm run dev
```

The server will start at `http://localhost:5173` with HMR enabled.

### Build

Create an optimized production build:

```bash
npm run build
```

The output is written to the `dist/` folder.

### Lint

Check code style with ESLint:

```bash
npm run lint
```

### Testing

Run tests with Vitest:

```bash
npm test
```

## Project Structure

```
src/
├── components/        # Reusable UI components
│   ├── Header/
│   ├── Footer/
│   ├── MatchCard/
│   ├── MatchGroup/
│   ├── CompetitionFilter.tsx   # Tab-based competition filter (Todas, Liga Pro, Libertadores, Copa ARG)
│   ├── Breadcrumb.tsx      # Navigation breadcrumb for detail pages
│   ├── ScoreBoard.tsx      # Match score/time display
│   ├── StatsPanel.tsx      # Aggregated match statistics
│   ├── StatBar.tsx         # Comparative stat bar visualization
│   ├── EventTimeline.tsx   # Chronological match events
│   ├── ScrollToTop.tsx     # Floating scroll-to-top button (appears at scrollY >= 300px)
│   └── ...
├── pages/             # Page-level components (one per route)
│   ├── HomePage.tsx
│   ├── MatchDetailPage.tsx
│   ├── LiveMatchPage.tsx
│   └── NotFoundPage.tsx
├── data/              # Mocked data
│   └── matches.ts
├── types/             # Global TypeScript type definitions
│   ├── index.ts       # Barrel re-export of all types
│   └── match.types.ts
├── hooks/             # Custom React hooks
│   ├── useLiveMatch.ts
│   └── ...
├── utils/             # Pure utility functions
│   ├── formatMatchTime.ts    # Format match minute to display string
│   ├── filterMatches.ts      # Filter matches by competition
│   └── ...
├── App.tsx            # Root component with routes
├── main.tsx           # Application entry point
└── index.css          # Global styles (includes scrollbar-hide utility)
```

## Tech Stack

- **React 18**: UI library with Strict Mode enabled
- **TypeScript 5**: Full static typing with strict mode (noImplicitAny, strictNullChecks, etc.)
- **Vite 5**: Next-generation build tool with HMR
- **Tailwind CSS 3**: Utility-first CSS framework with dark mode support
- **React Router 6**: Client-side routing with future flag compatibility
- **react-helmet-async**: Document head management (SEO, title/meta tags)
- **Vitest**: Unit and component testing with jsdom environment
- **React Testing Library**: Component testing utilities
- **ESLint**: Code quality with typescript-eslint and React-specific rules
- **Prettier**: Code formatting (semi: false, single quotes, 100 char width)

## Configuration

### Path Aliases

The `@/` alias is configured to resolve to `src/`:

```json
// tsconfig.json
{
  "compilerOptions": {
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

Import components cleanly:

```tsx
import { matches } from '@/data/matches'
import type { Match } from '@/types/match.types'
```

### Dark Mode

Dark mode is configured in Tailwind via the `class` strategy. Toggle dark class on `<html>`:

```tsx
document.documentElement.classList.toggle('dark')
```

An FOUC (Flash of Unstyled Content) prevention script in `index.html` reads `localStorage.theme` on page load.

### Strict TypeScript

The project enforces strict TypeScript compilation:

- `noImplicitAny`: All `any` types must be explicit and justified
- `strictNullChecks`: Null/undefined must be handled explicitly
- `noUnusedLocals`, `noUnusedParameters`: No unused variables or parameters

## Deployment

The project is optimized for **Netlify**:

- `public/_redirects` contains the SPA catch-all rule for deep-link routing
- Pre-compression and other optimization plugins can be added via `vite-plugin-compression`

## Type Definitions

Core types are defined in `src/types/match.types.ts`:

- `Match`: Complete match data including teams, scores, stats, and events
- `Team`: Team information (id, name, shortName)
- `MatchStats`: Aggregated match statistics (possession, shots, cards, etc.)
- `MatchEvent`: Timeline events (goals, cards, substitutions)
- `CompetitionId`, `MatchStatus`: Enums for data integrity

Import types via the barrel export:

```tsx
import type { Match, MatchStatus, CompetitionId } from '@/types'
```

See `docs/04-standards/code-style.md` for detailed type schema documentation.

## Utilities

### formatMatchTime

Formats match minute values into display strings:

```tsx
import { formatMatchTime } from '@/utils/formatMatchTime'

formatMatchTime(45)        // "45'"
formatMatchTime(93)        // "90+3'" (extra time)
formatMatchTime(undefined) // ""
```

### filterMatches

Filter matches by competition and display competition names:

```tsx
import { filterMatchesByCompetition, COMPETITION_DISPLAY_NAMES } from '@/utils/filterMatches'

const lipaMatches = filterMatchesByCompetition(matches, 'liga-profesional')
const name = COMPETITION_DISPLAY_NAMES['copa-libertadores'] // "Copa Libertadores"
```

**Performance Note**: When used in React components, wrap `filterMatchesByCompetition` in `useMemo` to avoid rescanning on unrelated re-renders:

```tsx
const filtered = useMemo(
  () => filterMatchesByCompetition(matches, competitionId),
  [matches, competitionId]
)
```

### CompetitionFilter

A tab-based filter component for browsing matches by competition:

```tsx
import { CompetitionFilter } from '@/components/CompetitionFilter'
import type { CompetitionFilter as CompetitionFilterType } from '@/types'
import { useState } from 'react'

export function MyPage() {
  const [activeFilter, setActiveFilter] = useState<CompetitionFilterType>('all')

  return (
    <CompetitionFilter activeFilter={activeFilter} onFilter={setActiveFilter} />
  )
}
```

**Props**:
- `activeFilter`: One of `'all'`, `'liga-profesional'`, `'copa-libertadores'`, or `'copa-argentina'`
- `onFilter`: Callback function called with the selected competition ID when a tab is clicked

The component displays four tab buttons (Todas, Liga Pro, Libertadores, Copa ARG) and automatically resets to "Todas" on remount (useful for simulating state reset on route navigation). At narrow viewports (≤375px), tabs scroll horizontally with a hidden scrollbar to prevent page overflow.

### getCompetitionName

Maps CompetitionId enums to display-friendly strings for breadcrumbs and navigation:

```tsx
import { getCompetitionName } from '@/utils/competitionName'
import type { CompetitionId } from '@/types'

const name = getCompetitionName(CompetitionId.LigaProfesional) // "Liga Profesional"
```

### MatchDetailPage Components

The `MatchDetailPage` route renders a detail view with the following sub-components:

- **Breadcrumb**: Shows navigation path "Inicio > [Competition] > Fecha [Round]" (round segment is optional)
  ```tsx
  <Breadcrumb competitionId={match.competitionId} round={match.round} />
  ```

- **ScoreBoard**: Displays match header with team names and score (if finished/live) or scheduled time (if upcoming)
  ```tsx
  <ScoreBoard match={match} />
  ```

- **StatsPanel**: Grid of 7 comparative statistics using StatBar rows (possession, shots, corners, fouls, cards)
  ```tsx
  <StatsPanel stats={match.stats} />
  ```

- **StatBar**: Individual stat bar showing home vs away percentages
  ```tsx
  <StatBar label="Possession" homeValue={58} awayValue={42} isPercentage />
  ```

- **EventTimeline**: Chronological list of match events with type-specific icons
  - Goals: Football icon
  - Cards: Yellow/red card icons
  - Substitutions: Up/down arrows with player names
  ```tsx
  <EventTimeline events={match.events} />
  ```

### useMatches

Hook for fetching and managing match data with loading state:

```tsx
import { useMatches } from '@/hooks/useMatches'

function MyComponent() {
  const { matches, isLoading } = useMatches()

  if (isLoading) return <LoadingSpinner />

  return matches.map(match => <MatchCard key={match.id} match={match} />)
}
```

Returns:
- `matches`: Array of `Match` objects
- `isLoading`: Boolean indicating data load state (simulates 400ms artificial delay for loading UI)

**Note**: Currently simulates loading with mock data. When connected to a real API, consider:
- Wrapping the hook in `React.memo` if `MatchCard` receives frequent parent re-renders
- Using `useCallback` for refetch handlers if polling is implemented
- See `docs/phases/CARD-004/performance-report.json` for optimization guidance

### useLiveMatch

Hook for managing live match simulation with minute advancement, dynamic statistics, and event-driven scoring:

```tsx
import { useLiveMatch } from '@/hooks/useLiveMatch'
import type { Match } from '@/types'

function LiveMatchComponent({ match }: { match: Match }) {
  const { minute, homeScore, awayScore, stats, feedEvents, status, pause, resume } =
    useLiveMatch(match)

  return (
    <>
      <div>{minute}&apos;</div>
      <div>{homeScore} - {awayScore}</div>
      {status === 'running' && <button onClick={pause}>Pause</button>}
      {status === 'paused' && <button onClick={resume}>Resume</button>}
    </>
  )
}
```

**Parameters:**
- `match`: A `Match` object with `currentMinute`, `homeScore`, `awayScore`, `stats`, and `events` properties

**Returns:**
- `minute`: Current simulated minute (0–90), increments every 30-second tick
- `homeScore` / `awayScore`: Live scores, incremented when goal events fire at their scheduled minute
- `stats`: Live `MatchStats` object with updated possession, shots, corners, and fouls
- `feedEvents`: Array of `MatchEvent` objects that have fired at or before the current minute
- `status`: One of `'running'` | `'paused'` | `'finished'`
- `pause()`: Pauses the simulation (clears interval); minute does not advance
- `resume()`: Resumes from the paused minute without resetting to 0

**Simulation Details:**
- **Ticks**: Every 30 seconds (in-app time), minute advances by 1
- **Initialization**: Starts at `match.currentMinute` if defined, else 0
- **Possession**: Fluctuates ±2–5% per tick, clamped to [30%, 70%]
- **Shots**: Each team has 50% chance to increment shots total per tick; shots on target increment at 50% probability when shots total increments
- **Corners & Fouls**: Each stat has 10% chance to increment per tick for each team
- **Events**: When `minute` equals an event's minute, that event is appended to `feedEvents`
- **Goals**: Goal events increment `homeScore` or `awayScore` based on `event.side`
- **Finish**: At minute 90, simulation stops, stats freeze, and status becomes `'finished'`
- **Cleanup**: Interval is cleared on component unmount (no state updates after unmount)

**Performance Notes:**
- Memoize the `liveMatch` object passed to child components if using `React.memo` to avoid forcing re-renders every tick
- For large event lists (>100 entries), consider pre-indexing events by minute to avoid O(n) scans per tick

### ScrollToTop

A floating button that scrolls the page to the top when clicked. The button only appears when the user scrolls down the page beyond a threshold (300px).

```tsx
import { ScrollToTop } from '@/components/ScrollToTop'

export function App() {
  return (
    <>
      {/* ... page content ... */}
      <ScrollToTop />
    </>
  )
}
```

**Behavior**:
- **Visibility**: Hidden when `scrollY < 300px`, fixed at bottom-right corner when `scrollY >= 300px`
- **Scroll Action**: Smooth scroll animation to top (0px) on button click
- **Accessibility**: Button has `aria-label="Volver al inicio"` (Spanish: "Back to top"); decorative SVG icon is hidden from assistive tech with `aria-hidden="true"`
- **Performance**: Uses passive scroll listener to avoid blocking page scrolls

## Development Guidelines

See `docs/04-standards/code-style.md` for the complete code style guide covering:

- Naming conventions (PascalCase components, camelCase functions)
- File organization and component patterns
- Import ordering and TypeScript best practices
- Formatting (Prettier configuration with 2-space indentation, no semicolons)

## Security & Performance Notes

### Security Considerations

⚠️ **Development Server**: The Vite dev server (npm run dev) should not be run on untrusted networks. A dev-only vulnerability in the pinned esbuild version (GHSA-67mh-4wv8-2f99) allows arbitrary requests to the dev server. This is a dev-only risk with no production impact.

⚠️ **Dynamic Page Titles** (CARD-008): Page titles are dynamically set via react-helmet-async from static match data (`src/data/matches.ts`). Page titles on `MatchDetailPage` and `LiveMatchPage` are currently safe because they are sourced from hardcoded match data. If match data is fetced from an API in the future, ensure the title content is sanitized to prevent XSS or HTML injection.

⚠️ **Match ID Validation**: When the app is extended to fetch match IDs from an API or URL parameters, validate IDs before constructing navigation routes. Currently, match IDs are hardcoded from static mock data, but future implementations should:

```tsx
// Example: Validate ID format before navigation
const isValidId = /^[a-zA-Z0-9_-]+$/.test(id)
const safePath = isValidId ? `/match/${id}` : '/not-found'
```

This prevents path traversal or open redirect attacks from untrusted ID sources.

**Pre-Production Checklist**:

- Add a Content-Security-Policy (CSP) via netlify.toml or `<meta http-equiv>` tag in `App.tsx` with react-helmet-async. Recommended directives: `script-src 'self'`, `style-src 'self' 'nonce-*'` to restrict inline styles
- Set security response headers: X-Frame-Options, X-Content-Type-Options, Referrer-Policy
- Implement ID validation if adding API-driven match data
- Sanitize any dynamic page title content if match data is fetched from external APIs (currently safe with static mock data)
- See `docs/phases/CARD-008/security-report.json` and `docs/phases/CARD-004/security-report.json` for detailed security findings

### Performance Optimization Opportunities

- Implement route-level code splitting with React.lazy() and Suspense
- Add manual chunk splitting in vite.config.ts for stable vendor bundles
- Configure pre-compression (gzip/brotli) with vite-plugin-compression

See `docs/phases/CARD-001/performance-report.json` for details.
