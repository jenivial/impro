# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

**Improbando** is a static website that helps a host run improv practice sessions. The host enters the participants, the site draws a game that fits that number of people, shows that game's interactive helper, scores each scene and runs eliminations and the final.

Right now the repo holds only the specification documents. No code has been written yet. `PROMPT.md` is the build brief: read it and the other docs **in full** before writing code. It also lays out a staged build plan; review each stage before starting the next.

## Source-of-truth documents

If the code ever disagrees with these documents, the documents win. Never invent game rules.

- `docs/JUEGOS.md`: rules and data for the 14 games (id, type, players, support people, helper). The summary table there maps directly to the game objects in `js/games.js`.
- `docs/PUNTAJES.md`: scoring. A scene's grade is `(público + host) / 2`. A person's score is the **average** of their scene grades, not the sum. Preguntas is never graded. Includes the required test cases.
- `docs/FLUJO-SESION.md`: session flow, how games and players are drawn, edge cases, and the **"Decisiones pendientes"** (open decisions). Until the user settles those, use the assumptions marked "Supuesto" and tell the user which ones you used.
- `docs/DISENO.md`: visual identity (colours as CSS variables, Anton and Poppins fonts with Impact and system-ui fallbacks) and the 10 screens.

## Hard technical constraints

- Plain HTML, CSS and JS only. No frameworks, no build step, no server, and no npm dependencies at runtime.
- **Classic `<script>` tags, not ES modules**, so the site works when `index.html` is opened from `file://` with a double-click. Share code through one global namespace (`Impro`), so script load order in `index.html` matters.
- All state lives in `localStorage`. Wrap every access in try/catch, because storage can be unavailable.
- Every visible string is in Colombian Spanish (español de Colombia). Show decimals with a comma and at most one decimal place (4,5; a 4.1666… average shows as 4,2). A `null` average shows as a dash.
- Design mobile-first for a 360 px wide screen. Buttons are at least 48 px tall. Each screen has one primary action, in red. Timers must not rely on colour alone to convey state.

## Architecture (planned, per README/PROMPT)

- `js/games.js`: static game data built from the `JUEGOS.md` table (`{id, nombre, tipo: normal|eliminacion|final, jugadores, apoyo, ayuda}`).
- `js/state.js`: the session object (participants, scenes, `fase: rondas|eliminacion|final|cerrada`) and saving it to `localStorage`.
- `js/session.js` and `js/scoring.js`: **pure logic with no DOM access**, so Node can test them. `session.js` handles the game and player draw, rounds, eliminations and the final. `scoring.js` handles grades, averages and the ranking. These files must also run under Node, for example by exporting through `module.exports` when it exists.
- `js/helpers/`: one interactive helper per game, keyed by the game's `ayuda` field.
- `js/app.js`: navigation and startup.

Draw rules that are easy to get wrong:
- Only `normal` games are eligible. Preguntas is reserved for eliminations and Monólogo for the final.
- A game is eligible if `jugadores ≤ activos`. When the "hay público" toggle is **off**, it must also satisfy `jugadores + apoyo ≤ activos`.
- Never repeat the previous game. Prefer the games drawn least often this session. Prefer the players who have played the fewest scenes, breaking ties at random.
- Every `rondasPorEliminacion` rounds (default 3), propose a Preguntas duel between the two active people with the lowest averages. A duel needs at least 3 active people. When 2 remain, move to the Monólogo final.

## Commands

- Run: open `index.html` directly in a browser. If the browser blocks something, serve the folder with `python3 -m http.server` or `npx serve`.
- Tests (to be written): `node tests/scoring.test.js`, using the cases from `PUNTAJES.md`. Add a matching Node test for `session.js` as well.
