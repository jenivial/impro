# Roadmap

The backlog of future features, in order. This is **not** a set of specs. When a feature reaches
the top of the Kanban board, its entry here becomes the input for `/speckit-specify`, and the
real spec is written in `specs/NNN-name/`. Then the entry is removed from this file.

Decisions recorded here were agreed during planning (December 2026). They are starting points
for each spec's clarify and plan steps, not binding rules. The binding rules are in
`.specify/memory/constitution.md`.

## 1. End-to-end tests and CI

The site's current behaviour, as described in `docs/`, is covered by end-to-end tests that run
on every pull request.

- Playwright Test in JavaScript, development-only. It sets up the suite all later features use.
- Gherkin scenarios for the behaviour that already exists, then tests that pass against v1.
- A fixed-seed test mode so the random draw can be tested.
- Replaces the v1 Node logic tests (`tests/*.test.js`) with end-to-end coverage, then deletes them.
- GitHub Actions workflow that runs the suite on every pull request; `main` protected so it only
  accepts pull requests with passing checks; the Pages deploy runs only after the checks pass.

## 2. Motor generator

Listed as out of scope for v1 in `README.md`. The host can draw a random motor (tema, lugar o
situación) to start a scene, from the game screen and the library, with editable lists.

## 3. Migration to .NET (Blazor WebAssembly on Azure)

- Front end rewritten in Blazor WebAssembly, hosted on Azure Static Web Apps, deployed with
  GitHub Actions.
- Installable and fully usable offline (progressive web app), to meet the show-day reliability
  principle.
- Follows Microsoft's official .NET guidelines: C# coding conventions, naming and framework design
  guidelines, nullable reference types, SDK analyzers with warnings addressed.
- Numbers formatted with the `es-CO` culture.
- Done when the end-to-end suite from feature 1 passes **unchanged** against the new site.
- The plan decides when GitHub Pages is retired and the .NET solution layout.

## 4. Backend and database

- .NET Azure Functions (isolated worker model) as the Static Web Apps API.
- An Azure-managed database, chosen in this feature's spec and plan (free tier by default).
- The browser keeps the session in progress; data syncs to the backend when a connection is
  available, and a lost connection never blocks the host or loses scores.

## 5. Optional registration

- People can register to keep their history; the practice tool keeps working fully without an
  account.
- The spec states what personal data is collected, why, and how it will be used, including later
  analysis. People see this and give explicit consent before registering, and can see and delete
  their data.
- Checked against Colombia's personal data law (Ley 1581 de 2012, Habeas Data).
- Identity provider chosen in the plan (for example Static Web Apps' built-in authentication).
