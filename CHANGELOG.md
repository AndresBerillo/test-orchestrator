# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **SEO Meta Tags & Accessibility Hardening** (CARD-008): Implemented dynamic page titles with react-helmet-async and accessibility compliance
  - **Dynamic Page Titles**: Each page sets SEO-optimized titles (HomePage: "GoalFeed | Resultados de Fútbol Argentino"; MatchDetailPage finished: "{HomeTeam} {homeScore}-{awayScore} {AwayTeam} | GoalFeed"; MatchDetailPage upcoming: "{HomeTeam} vs {AwayTeam} | {formatted datetime} | GoalFeed"; LiveMatchPage: "EN VIVO: {HomeTeam} vs {AwayTeam} | GoalFeed")
  - **Accessibility Enhancements**:
    - `aria-live='polite'` on live stats region in `LiveMatchPage` for real-time updates
    - Semantic HTML landmarks verified: `<header>`, `<main>`, `<footer>` elements present across all pages
    - Global `*:focus-visible` CSS rule with `outline` class for visible keyboard focus ring (outline-style: solid, outline-width: 2px, outline-color: blue-500)
    - `aria-hidden='true'` on decorative SVG icons (Header theme toggle, ScrollToTop button)
  - **ScrollToTop Button**: New component at bottom-right when scrollY >= 300px
    - Smooth scroll-to-top animation on click
    - aria-label "Volver al inicio" for Spanish-language accessibility
    - Uses passive scroll listener to avoid blocking native scrolling (passive: true)
  - **Helmet Provider**: `<HelmetProvider>` wraps entire App tree for per-page title management
  - 8 new tests in `seo-a11y.test.tsx` covering page titles, landmark elements, and ScrollToTop visibility/behavior
  - All 116 tests passing across 14 test files
- **Live Match Simulation** (CARD-007): Real-time match simulation with dynamic statistics and event-driven scoring
  - `useLiveMatch` hook: Manages 30-second interval ticks advancing minute from 0–90, with automatic status transitions to 'finished' at minute 90
  - **Possession fluctuation**: ±2–5% per tick, clamped to [30%, 70%] range
  - **Shot increments**: 50% probability per team per tick; shots on target increment at 50% probability when shots total increments
  - **Rare stat increments**: Corners and fouls each have 10% probability per team per tick
  - **Event feed**: Events are appended to feed when simulated minute matches event.minute
  - **Goal scoring**: Goal events increment homeScore/awayScore based on event.side and update live scoreboard
  - **Pause/Resume**: Users can pause simulation (freezing minute) and resume from paused minute without reset
  - **Minute 90 termination**: Stats freeze, EN VIVO badge stops pulsing, pause/resume button hides
  - **Interval cleanup**: Proper cleanup on unmount prevents state updates and memory leaks
  - **Redirect guard**: Non-live matches automatically navigate to `/match/:id` detail page
  - `LiveMatchPage` component: Renders EN VIVO badge, live scoreboard, stats panel, event timeline, and pause/resume toggle
  - 26 passing tests: 12 unit tests for useLiveMatch hook behavior (minute advancement, possession clamping, event timing, goal scoring, pause/resume, finish-at-90, unmount cleanup), 14 integration tests for LiveMatchPage rendering and redirect guard
- **CompetitionFilter Component** (CARD-005): Tab-based filter bar for browsing matches by competition
  - Four tabs: Todas (all), Liga Pro, Libertadores, Copa ARG
  - State management with useState; resets to "Todas" on component remount (AA-002)
  - Empty state message displayed when active filter returns zero matches (AA-005)
  - Horizontal scroll with hidden scrollbar at narrow viewports (≤375px) prevents page overflow
  - Integrated into HomePage with filter state passed to match grouping logic
  - 16 passing tests: 7 unit tests for CompetitionFilter callback verification, 9 integration tests for HomePage filtering and empty state
- **MatchDetailPage Feature Slice** (CARD-006): Implemented comprehensive match detail page with statistics, events, and navigation
  - `Breadcrumb` component: Navigation showing "Inicio > [Competition] > Fecha [Round]", with optional round segment
  - `ScoreBoard` component: Renders team names with score (for finished/live matches) or scheduled time (for upcoming)
  - `StatsPanel` component: Grid of 7 comparative statistics (possession, shots total, shots on target, corners, fouls, yellow cards, red cards)
  - `StatBar` component: Individual comparative stat visualization with bar charts; handles 0/0 edge case with 50%/50% fallback
  - `EventTimeline` component: Chronological timeline of match events with type-specific icons and minute tracking
    - Goal events: Football icon with player name and minute
    - Card events: Yellow/red card icons
    - Substitution events: Up/down arrows with player in/out names on separate lines, right-aligned for away team
  - `getCompetitionName` utility: Maps CompetitionId enums to display names for breadcrumbs
  - Dynamic page behavior:
    - Finished/live matches: Show ScoreBoard, StatsPanel, and EventTimeline
    - Upcoming matches: Show ScoreBoard, placeholder text ("Las estadísticas estarán disponibles cuando el partido comience")
    - Invalid match IDs: Show inline error message while preserving Header and Footer layout
  - Formatted match times using existing `formatMatchTime` utility (e.g., minute 93 → "90+3'")
  - All 23 tests passing across 3 test files (MatchDetailPage, StatBar, EventTimeline) covering happy paths, edge cases, and error states
- **HomePage Feature Slice** (CARD-004): Implemented homepage with match listings, skeleton loading, and responsive match cards
  - `useMatches` hook: Provides match data with 400ms simulated loading state for UX testing
  - `MatchCard` component: Renders three status variants with conditional routing
    - Live matches: Pulsing red "EN VIVO" badge with current minute and live score
    - Finished matches: "FINALIZADO" badge with final score
    - Upcoming matches: Scheduled time only
    - Responsive team names using CSS media queries (full name on tablet+, 3-char shortName on mobile)
    - Conditional navigation: `/match/:id/live` for live matches, `/match/:id` for others
  - `MatchGroup` component: Sections with competition titles and grouped match cards
  - `SkeletonMatchCard` component: Animated loading placeholder with smooth transitions
  - Matches automatically grouped by competition in order: Liga Profesional → Copa Libertadores → Copa Argentina
  - All 40 tests passing including 7 new MatchCard tests and 2 HomePage tests
  - Performance-optimized: Uses CSS-based responsive switching instead of JS media queries
- **UI Scaffold & Routing** (CARD-003): Implemented core page layout with routing, dark mode theme management, and document head management
  - Four page components: `HomePage` (/), `MatchDetailPage` (/match/:id), `LiveMatchPage` (/match/:id/live), `NotFoundPage` (*)
  - `Header` component with theme toggle button (dark/light mode icons with Spanish aria-labels)
  - `Footer` component with basic layout structure
  - `useTheme` hook for theme state management with localStorage persistence and OS preference fallback
  - FOUC (Flash of Unstyled Content) prevention: Inline script in `index.html <head>` applies theme class synchronously before React hydration
  - `<HelmetProvider>` wraps entire app tree for document head management (title, meta tags)
  - All 14 tests passing: covers routing (4 routes), header, dark mode toggle & persistence, layout
- **Data & Utilities** (CARD-002): Populated mock dataset with 15 matches across all competitions
  - 5 finished matches, 3 live matches, 7 upcoming matches
  - Distributed across Liga Profesional (7), Copa Libertadores (4), and Copa Argentina (4)
  - Type barrel export in `src/types/index.ts` for cleaner imports
  - `formatMatchTime` utility: Formats match minutes with proper extra-time display (90+X format)
  - `filterMatchesByCompetition` utility: Filter matches by competition ID with memoization guidance
  - `COMPETITION_DISPLAY_NAMES` constant: User-friendly labels for all three competitions
  - 100% test coverage (15 tests) for both utility functions

## [0.1.0] - 2026-03-11

### Added

- **Project Bootstrap** (CARD-001): Initialized Vite 5 + React 18 + TypeScript 5 + Tailwind CSS 3 project scaffold
  - Vite 5.4.x with @vitejs/plugin-react for Fast Refresh and HMR
  - React Router 6 with future flag compatibility
  - react-helmet-async for document head management
  - TypeScript strict mode with path alias `@/` configured in both vite.config.ts and tsconfig.json
  - Tailwind CSS 3 with dark mode (`darkMode: 'class'`)
  - FOUC prevention script in index.html to eliminate theme flash on page load
  - Netlify SPA routing configuration in public/_redirects
  - ESLint 9 with typescript-eslint, eslint-plugin-react, and eslint-plugin-react-hooks (flat config)
  - Prettier formatting rules (semi: false, single quotes, 100 char width)
  - Vitest + React Testing Library for component and unit testing with jsdom environment
  - Project directory structure per code-style.md: src/components, src/pages, src/hooks, src/utils, src/types, src/data
  - Type schema pre-populated in src/types/match.types.ts (Match, Team, MatchStats, MatchEvent, CompetitionId, MatchStatus)
  - Mock data example in src/data/matches.ts importing types via @/ alias
  - All npm scripts functional: dev, build, lint, test

### Notes

- React Router v6 future-flag warnings in tests are informational for v7 migration (not errors)
- Development server security: Vite dev server should not be run on untrusted networks due to dev-only esbuild vulnerability (GHSA-67mh-4wv8-2f99) — no production impact
- Pre-production security requirements: Add CSP headers and security response headers before deploying
- Performance opportunities identified: route-level lazy loading, manual chunk splitting, pre-compression

[0.1.0]: https://github.com/yourusername/test-orchestrator/releases/tag/v0.1.0
