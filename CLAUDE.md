# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

**Improbando** is a static website that helps a host run improv practice sessions. The host enters the participants, the site draws a game that fits that number of people, shows that game's interactive helper, scores each scene and runs eliminations and the final.

The first version (plain HTML/CSS/JS) is built and live. The project rules are in **`.specify/memory/constitution.md`**, which overrides this file if they disagree. Read it before planning any change. In short: test-first with end-to-end tests only (no unit tests), keep dependencies to a minimum, the simplest design that works, the site must work offline on show day, and the spec changes before the code.

**Planned direction:** `ROADMAP.md` lists the upcoming features in order (end-to-end tests and CI, the motor generator, the .NET Blazor WebAssembly migration on Azure Static Web Apps, an Azure Functions backend with a database, then optional registration). Each entry becomes the input for `/speckit-specify` when it's next; it isn't a spec yet. Until the migration spec is merged, the current-platform rules apply, and code must not add structure "to prepare for .NET".

## Source-of-truth documents

If the code ever disagrees with these documents, the documents win. Never invent game rules.

- `docs/JUEGOS.md`: rules and data for the 14 games (id, type, players, support people, helper). The summary table there maps directly to the game objects in `js/games.js`.
- `docs/PUNTAJES.md`: scoring. A scene's grade is `(público + host) / 2`. A person's score is the **average** of their scene grades, not the sum. Preguntas is never graded. Includes the required test cases.
- `docs/FLUJO-SESION.md`: session flow, how games and players are drawn, edge cases, and the **"Decisiones pendientes"** (open decisions). Until the user settles those, use the assumptions marked "Supuesto" and tell the user which ones you used.
- `docs/DISENO.md`: visual identity (colours as CSS variables, Anton and Poppins fonts with Impact and system-ui fallbacks) and the 10 screens.

## Hard technical constraints (current platform)

- Plain HTML, CSS and JS only. No frameworks, no build step, no server, and no npm dependencies at runtime.
- **Classic `<script>` tags, not ES modules**, so the site works when `index.html` is opened from `file://` with a double-click. Share code through one global namespace (`Impro`), so script load order in `index.html` matters.
- All state lives in `localStorage`. Wrap every access in try/catch, because storage can be unavailable.
- Every visible string is in Colombian Spanish (español de Colombia). Show decimals with a comma and at most one decimal place (4,5; a 4.1666… average shows as 4,2). A `null` average shows as a dash.
- Design mobile-first for a 360 px wide screen. Buttons are at least 48 px tall. Each screen has one primary action, in red. Timers must not rely on colour alone to convey state.

## Architecture

- `js/games.js`: static game data built from the `JUEGOS.md` table (`{id, nombre, tipo: normal|eliminacion|final, jugadores, apoyo, ayuda}`).
- `js/state.js`: holds the current session (`Impro.state.sesion`) and reads and writes it in `localStorage`, falling back to memory when storage is unavailable. It also keeps the editable Géneros and Famosos lists.
- `js/session.js` and `js/scoring.js`: **pure logic with no DOM access**, so Node can test them. `session.js` handles the game and player draw, rounds, eliminations and the final. `scoring.js` handles grades, averages and the ranking. Both files attach to `globalThis.Impro` and also export through `module.exports`, so they run under Node. The session object is a plain JSON-serialisable value that these functions change in place. Its fields: participants, scenes (`tipo: normal|eliminacion|final`), `fase: rondas|eliminacion|final|cerrada`, `actual` (the drawn game that hasn't been graded yet), `duelo` and `final`. `rondasDesdeEliminacion` counts the rounds since the last elimination, and `calcularFase` derives the next phase from it.
- `js/ui.js`: a small `h(tag, attrs, children)` DOM builder, the 3-second countdown and scene timer, an in-page confirm dialog (no `alert`/`confirm`) and toasts. `ui.alSalir(fn)` registers cleanup, such as stopping timers, that runs when the screen changes.
- `js/helpers/`: one interactive helper per game, registered as `Impro.helpers[ayuda] = function (container, ctx)`. `ctx` holds `jugadores`/`apoyo` (display names), `modo` (`sesion`|`practica`), plus `onEliminar` (Preguntas) and `turno` (Monólogo). The library and the session screens use the same helpers.
- `js/app.js`: every screen lives in a `pantallas` map, and `ir(nombre, params)` clears `#app` and re-renders the named screen from the session state. After each change, call `st.guardar()` before navigating.

Draw rules that are easy to get wrong:
- Only `normal` games are eligible. Preguntas is reserved for eliminations and Monólogo for the final.
- A game is eligible if `jugadores ≤ activos`. When the "hay público" toggle is **off**, it must also satisfy `jugadores + apoyo ≤ activos`.
- Never repeat the previous game. Prefer the games drawn least often this session. Prefer the players who have played the fewest scenes, breaking ties at random.
- Every `rondasPorEliminacion` rounds (default 3), propose a Preguntas duel between the two active people with the lowest averages. A duel needs at least 3 active people. When 2 remain, move to the Monólogo final.

## Commands

- Run: open `index.html` directly in a browser. If the browser blocks something, serve the folder with `python3 -m http.server` or `npx serve`.
- Tests: `node tests/scoring.test.js` and `node tests/session.test.js` (plain Node `assert`, no dependencies). Each file is its own runner, so to run one case, comment out the others or filter by name inside the file.
- Testing is **end-to-end only**, test-first. Every Gherkin scenario becomes one Playwright test (JavaScript, development-only) with the same name, written and seen to fail before the code. Tests find elements only by role and accessible name, label or visible Spanish text, never by CSS class, id or internal names, so the same suite also runs against the future .NET site. The random draw needs a fixed-seed test mode. Don't write unit tests.
- Playwright isn't set up yet. It's the first feature to build, together with the GitHub Actions CI workflow and branch protection on `main`. That feature replaces the v1 Node tests above with end-to-end tests and then deletes them. v1 screens have no end-to-end tests yet: before changing a screen, add tests for its current behaviour first.
- The site is published with GitHub Pages from the `main` branch root (https://jenivial.github.io/impro/). `.nojekyll` makes Pages serve the files as they are.

## Spec-driven workflow (Spec Kit)

New features are built with GitHub Spec Kit (`specify` CLI; `.specify/` holds the templates and the constitution, and `.claude/skills/speckit-*` holds the commands). For each feature the order is `/speckit-specify` → `/speckit-clarify` → `/speckit-plan` → `/speckit-tasks` → `/speckit-analyze` → `/speckit-implement` → `/speckit-converge` (repeat implement and converge until it reports converged). Each feature gets a numbered branch and its files go in `specs/NNN-name/`. A spec describes only the change being made, not the whole site.

- Project templates in `.specify/templates/overrides/` replace Spec Kit's defaults. `spec-template.md` writes acceptance criteria as Gherkin blocks (English keywords, on-screen text quoted in Spanish). `tasks-template.md` makes end-to-end test tasks mandatory, one per scenario, before the code they cover.
- Work is tracked on a Kanban board with one feature in progress at a time. A feature is done when it meets the Definition of Done in the constitution: every scenario has a passing end-to-end test, converge says it's done, CI is green, it's been checked at 360 px and offline, the docs are updated, and it's merged and deployed.
