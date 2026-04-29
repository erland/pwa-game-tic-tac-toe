# Delivery Plan: PWA Human-vs-Computer Tic Tac Toe

## Source references

This delivery plan is derived from:

- `docs/reference/pwa-tic-tac-toe-functional-specification.md`
- `docs/reference/pwa-tic-tac-toe-development-plan.md`

The functional specification is the product reference. This delivery plan is the active implementation sequence.

## Objective

Implement a responsive Progressive Web App that lets a human player play Tic Tac Toe against the computer on desktop and mobile screens. The implementation should prioritize correct game logic, simple usability, accessibility, offline support, and maintainable code structure.

## Implementation checklist

- [ ] Step 1 — Set up base frontend project and app shell.
  - Deliverables: running frontend app, basic application shell, initial project structure, package scripts for development, build, and tests.
  - Verification: run the development server, open the app in a browser, confirm no startup errors, and run the initial build command.

- [ ] Step 2 — Implement game state model and new-game initialization.
  - Deliverables: game state model, new-game factory or initializer, reset behavior at the logic level.
  - Verification: unit tests for initial state and reset behavior.

- [ ] Step 3 — Implement win, draw, and active-state detection.
  - Deliverables: win detection function, draw detection function, game result evaluation function.
  - Verification: tests for all rows, columns, diagonals, draw state, and active unfinished game state.

- [ ] Step 4 — Implement validated human move handling.
  - Deliverables: human move handler, illegal move handling.
  - Verification: tests for valid moves, occupied-cell protection, move rejection after game end, and turn transition.

- [ ] Step 5 — Implement legal computer move selection.
  - Deliverables: available-cell helper, basic computer move selection, computer move application.
  - Verification: tests confirming the computer only selects empty cells and handles full-board scenarios safely.

- [ ] Step 6 — Add recommended computer strategy: win, block, center, corners, edges.
  - Deliverables: deterministic computer strategy using win/block/position preference.
  - Verification: tests for winning move selection, blocking immediate human win, center preference, corner preference, and edge fallback.

- [ ] Step 7 — Render the 3x3 board UI.
  - Deliverables: board component, reusable cell component, visible nine-cell grid.
  - Verification: manual UI check and component tests if available.

- [ ] Step 8 — Connect human moves to board interaction.
  - Deliverables: click/tap handling for empty cells, UI protection for occupied cells.
  - Verification: manual play check and interaction tests if available.

- [ ] Step 9 — Connect computer responses and complete turn flow.
  - Deliverables: full human-computer game loop, computer turn handling, interaction lock during computer turn.
  - Verification: play multiple games manually, test quick repeated clicks, and test restart during or immediately after computer turn.

- [ ] Step 10 — Add result messages and winning-cell highlights.
  - Deliverables: status display, win/loss/draw messages, visual winning-cell state.
  - Verification: manually or automatically verify human win, computer win, and draw scenarios.

- [ ] Step 11 — Add New Game behavior.
  - Deliverables: New Game control, board reset, result reset, turn reset, winning highlight reset.
  - Verification: complete a game and start a new one; restart during an active game.

- [ ] Step 12 — Add optional score tracking if desired.
  - Deliverables: score panel for human wins, computer wins, and draws; optional Reset Score control.
  - Verification: confirm score updates only once per completed game and persists across New Game within the session.

- [ ] Step 13 — Implement responsive mobile-first styling.
  - Deliverables: single-column mobile layout, square board sizing, touch-friendly cells, no horizontal scrolling.
  - Verification: test around 320px, 375px, and 768px widths in portrait and landscape.

- [ ] Step 14 — Refine desktop layout.
  - Deliverables: centered or balanced desktop layout, sensible maximum board size, polished wide-screen presentation.
  - Verification: test around 1024px and wide desktop widths.

- [ ] Step 15 — Add keyboard accessibility.
  - Deliverables: keyboard-reachable cells, Enter/Space cell activation, visible focus indicators.
  - Verification: complete a game using only the keyboard.

- [ ] Step 16 — Add screen-reader labels and live status announcements.
  - Deliverables: accessible cell names, live status region, non-color-only result communication.
  - Verification: inspect labels and confirm turn/result changes are announced.

- [ ] Step 17 — Add PWA manifest and icons.
  - Deliverables: valid manifest, app name, short name, start URL, standalone display mode, theme/background colors, icons.
  - Verification: browser PWA checks and manifest validation.

- [ ] Step 18 — Add service worker registration and offline caching.
  - Deliverables: registered service worker, cached app shell, cached static assets, offline navigation fallback.
  - Verification: load once online, switch to offline mode, reload, and complete a game offline.

- [ ] Step 19 — Add automated tests for game logic and computer strategy.
  - Deliverables: unit tests for core rules, move handling, reset behavior, and computer strategy.
  - Verification: run the project test command successfully.

- [ ] Step 20 — Add UI interaction tests or documented manual QA.
  - Deliverables: UI interaction tests where practical or documented manual QA coverage.
  - Verification: validate major flows including valid moves, invalid moves, result display, restart, keyboard use, and responsive layouts.

- [ ] Step 21 — Run final production build and PWA/offline verification.
  - Deliverables: release candidate build, QA notes, known limitations list.
  - Verification: production build succeeds, preview works, PWA/offline behavior is checked.

## Definition of done

The implementation is complete when:

- Human-vs-computer Tic Tac Toe is fully playable.
- The game enforces valid moves.
- Wins, losses, and draws are detected correctly.
- Users can restart the game.
- The app works on mobile and desktop layouts.
- The app is keyboard accessible.
- The app has usable screen-reader labels.
- The app includes a valid PWA manifest.
- The app works offline after an initial successful load.
- Core game logic is covered by automated tests.
- Production build succeeds.

## Manual QA checklist

- [ ] Start a new game from a fresh load.
- [ ] Make a valid move.
- [ ] Try selecting an occupied cell.
- [ ] Confirm the computer responds.
- [ ] Complete a human win scenario.
- [ ] Complete a computer win scenario.
- [ ] Complete a draw scenario.
- [ ] Restart after a completed game.
- [ ] Restart during an active game.
- [ ] Play on a narrow mobile viewport.
- [ ] Play on a wide desktop viewport.
- [ ] Complete a game with keyboard only.
- [ ] Confirm status updates are announced to assistive technology.
- [ ] Load once online, then reload offline.
- [ ] Install the PWA where supported and launch it.
