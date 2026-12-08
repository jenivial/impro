# Improbando Constitution

## Core Principles

### I. Documents Are the Source of Truth

- `docs/JUEGOS.md` (game rules and data), `docs/PUNTAJES.md` (scoring), `docs/FLUJO-SESION.md`
  (session flow) and `docs/DISENO.md` (visual identity and screens) MUST win over the code. When
  code and a document disagree, the code is wrong.
- Game rules MUST NOT be invented. Every rule, helper behaviour and example shown on the site MUST
  trace back to `docs/JUEGOS.md`.
- Where the documents mark something as **Supuesto** or list it under "Decisiones pendientes",
  implementations MUST use the marked assumption and MUST report which assumptions they relied on.
- Changing a rule MUST start with changing the document, then the code. This holds on every
  platform, before and after the .NET migration.

Rationale: the site exists to rehearse the real show format; the group's written rules,
not the developer's guesses, define correct behaviour.

### II. Platform: Static Site Now, .NET on Azure Next

The project has two phases. Phase 1 rules apply until the migration feature is merged.

**Phase 1 — current site (HTML, CSS, JavaScript)**
- Plain HTML, CSS and JavaScript: no frameworks, no build or compile step, no server, and no
  npm dependencies needed at runtime.
- Classic `<script>` tags (not ES modules) sharing the global `Impro` namespace, so the site
  works when `index.html` is opened directly from disk (`file://`).
- The only external runtime resource is the Google Fonts stylesheet, with local fallbacks.
- Phase 1 code MUST NOT take on new architecture "to prepare for .NET"; it stays simple until
  the migration replaces it.

**Phase 2 — target platform (.NET on Azure)**
- Front end: Blazor WebAssembly, hosted on Azure Static Web Apps.
- Backend: .NET Azure Functions (isolated worker model) as the Static Web Apps API, added only
  when a feature needs data beyond the browser (see Principle VII).
- Database: an Azure-managed database, chosen in the feature specification that introduces it,
  within the limits of Principle VIII.
- Code MUST follow Microsoft's official .NET guidelines: C# coding conventions, .NET naming and
  framework design guidelines, nullable reference types enabled, and the SDK's built-in
  analyzers with their warnings addressed.
- The migration MUST be its own feature specification. It MUST preserve every behaviour the
  documents in `docs/` require, and the Phase 1 tests (as Gherkin scenarios) define what
  "preserved" means. The `file://` requirement ends with the migration.

Rationale: the double-click static site serves the December 2026 show today; .NET on Azure
is the agreed long-term platform, and each new piece arrives only when a feature needs it.

### III. Test-First Development (NON-NEGOTIABLE)

- All new or changed code MUST be developed with TDD: write a test, run it and see it fail
  (red), write the minimum code to pass (green), then refactor with all tests passing.
- Every Gherkin scenario in a spec MUST become at least one automated test, written before the
  code that makes it pass.
- Test layers:
  - Game logic (draw, rounds, elimination, final, scoring) MUST stay in modules with no access to
    the page or storage. Phase 1: Node's built-in `assert` (`node tests/*.test.js`).
    Phase 2: MSTest.
  - Screens and user flows: Phase 1 uses Playwright as a development-only tool; it MUST NOT be
    required to open or run the site. Phase 2 uses the approach chosen in the migration plan,
    preferring Microsoft-maintained tooling.
  - Azure Functions (Phase 2): tested with MSTest before they are implemented.
- Legacy rule: v1 code written before this principle MAY lack UI tests; any screen that is
  changed MUST first get tests covering its current behaviour, then the new behaviour.
- A change MUST NOT merge with failing, skipped or missing tests for the behaviour it adds.

Rationale: scoring and eliminations decide who wins on the night; test-first keeps every
rule provable as the platform changes underneath it.

### IV. Minimal Dependencies

- Prefer what the platform provides: browser APIs and Node built-ins in Phase 1; the .NET base
  class library, Blazor and the Azure Functions runtime in Phase 2.
- Every third-party package MUST be justified in the feature's plan: what it does, why the
  built-in option is not enough, and whether it ships to users or is development-only.
- Currently approved: Google Fonts (runtime, Phase 1), Playwright (development only, Phase 1),
  MSTest and the Microsoft Azure Functions worker SDK (Phase 2, Microsoft first-party).
  Anything else needs plan approval.

Rationale: fewer packages mean fewer breakages, updates and security risks for a project
maintained by one person.

### V. Colombian Spanish Everywhere

- All visible text MUST be in Colombian Spanish (español de Colombia).
- Numbers MUST use a comma as the decimal separator with at most one decimal (4,5). A missing
  average MUST display as a dash (—). In Phase 2 this MUST come from the `es-CO` culture, not
  hand-written string replacement.

Rationale: the site is used live in front of a Spanish-speaking audience and group.

### VI. Host-First, Mobile-First, Accessible

- Screens MUST be designed for a 360 px wide phone first, then adapt to larger screens, with no
  horizontal scrolling.
- Buttons MUST be at least 48 px tall and readable at a distance. Each screen MUST have one
  primary action, styled in the identity's red.
- Colours and fonts MUST come from the shared design tokens defined from `docs/DISENO.md`.
- Basic accessibility is REQUIRED: sufficient contrast, visible focus, labelled controls, and
  timers that do not rely on colour alone (number, bar and text).
- Confirmations MUST use an in-page dialog, never the browser's `alert`/`confirm`/`prompt`.

Rationale: the host runs the night from a phone or tablet, sometimes projected, while
also directing the scene.

### VII. Data and Privacy

- Until a backend feature is merged, all state MUST be stored in the browser (`localStorage`),
  every storage access MUST be wrapped in error handling with an in-memory fallback, and the host
  MUST see a warning when storage is unavailable.
- A database, server-side storage and user registration MAY be introduced only through feature
  specifications. Each such spec MUST state what personal data is collected, why, and how it will
  be used, including any later analysis.
- Registration MUST stay optional: the practice tool MUST keep working, with all game features,
  without an account.
- Personal data MUST be kept to the minimum the stated purpose needs. Before registering, people
  MUST see what is collected and for what, and MUST give explicit consent; registered people MUST
  be able to see and delete their data. The registration spec MUST check these rules against
  Colombia's personal data law (Ley 1581 de 2012, Habeas Data).
- Secrets and connection strings MUST NOT be committed. They live in GitHub Actions secrets and
  Azure configuration; managed identities SHOULD be used where Azure supports them.
- Destructive actions (reset, new session over an existing one, account deletion) MUST ask for
  confirmation.

Rationale: zero setup and privacy by default; growing the tool into a registered service
must not cost participants control over their own data.

### VIII. Simplicity Budget

- Each feature MUST use the simplest design that meets its spec. The default shape is one
  front end, one Functions API and one database.
- Distributed or heavyweight infrastructure (message brokers or event streaming such as Kafka or
  Event Hubs, container orchestration such as Kubernetes, multiple databases, microservices,
  caches) MUST NOT be introduced unless a spec shows a need the default shape cannot meet, and
  the plan records the simpler options that were rejected and why.
- Paid Azure tiers MUST be justified in the plan; free tiers are the default.

Rationale: this is a one-person learning project; every moving part is something to build,
test, secure, pay for and fix on show night.

### IX. Show-Day Reliability

- Once loaded, the site MUST support a complete practice session (participants, draw, games,
  scoring, eliminations, final, results) with no network connection.
- When a backend exists, the browser remains the place where the session in progress lives;
  data MUST sync to the backend when a connection is available, and a lost connection MUST NOT
  block the host or lose scores.
- In Phase 2 this means the Blazor WebAssembly app MUST be installable and work offline
  (progressive web app).

Rationale: venue Wi-Fi is unreliable and the show is live; the network is a bonus, never a
dependency.

### X. Specs Are Living Documents

- Any change to behaviour MUST start by changing the spec (or the relevant document in `docs/`),
  then the tests, then the code. Code MUST NOT be changed first and the spec updated later.
- A merged feature's `spec.md` MUST be kept up to date when a later feature changes that
  behaviour: the later spec names the earlier one it amends, and the earlier spec is updated in
  the same pull request.
- If code and spec disagree, the disagreement MUST be resolved by deciding which one is right and
  fixing the other, never by leaving both.

Rationale: a spec that drifts from the code is worse than no spec; keeping the chain
docs → spec → tests → code intact is the point of spec-driven development.

## Scope and Delivery Constraints

- Items listed as out of scope in `README.md` ("Fuera de la primera versión") MAY be added only
  through a feature specification that respects every principle above.
- Phase 1 is published with GitHub Pages from the root of the `main` branch
  (https://jenivial.github.io/impro/), with a `.nojekyll` file at the root. Whatever is on `main`
  is live.
- Phase 2 is published to Azure Static Web Apps through GitHub Actions. Its plan decides when
  GitHub Pages is retired.
- New code goes in the folder that matches the current structure (`README.md`, "Estructura
  sugerida") until the migration defines the .NET solution layout.

**CI quality gates (GitHub Actions)**
- Every pull request MUST run all test suites (Phase 1: Node tests and Playwright; Phase 2:
  `dotnet test`, which includes the analyzers) and MUST be green before merging.
- `main` MUST be protected: changes arrive only through pull requests with passing checks.
- Deployments MUST run only from `main` after the checks pass.

## Development Workflow

- New features MUST go through Spec Kit: `/speckit-specify` → `/speckit-clarify` (recommended)
  → `/speckit-plan` → `/speckit-tasks` → `/speckit-analyze` (recommended) → `/speckit-implement`
  → `/speckit-converge`, on a numbered feature branch with its files in `specs/NNN-name/`.
- A spec describes only the change being made, in user terms and without technology; existing
  behaviour is documented by `docs/` and the code.
- Acceptance criteria in every `spec.md` MUST be written in Gherkin, in fenced ```` ```gherkin ````
  blocks: one `Feature` per user story, and one `Scenario` per acceptance criterion using
  `Given` / `When` / `Then` (with `And` / `But`). Rules that vary only by data MUST use
  `Scenario Outline` with an `Examples` table. Gherkin keywords stay in English; on-screen text
  inside steps MUST be quoted exactly as shown on the site, in Spanish.
- Scenarios MUST describe observable behaviour from the host's point of view (no file, function
  or CSS names).
- In `tasks.md`, the test task for each scenario MUST come before the implementation task it
  covers, and implementation starts only after that test has been run and seen to fail.
- The plan's Constitution Check MUST list any principle a design would bend and justify it, or the
  design MUST change.

**Kanban flow**
- Work is tracked on a Kanban board (GitHub Projects) with columns that follow the Spec Kit
  steps: Backlog → Specify → Clarify → Plan → Tasks → Implement → Review → Done.
- Work-in-progress limit: one feature in Specify through Implement at a time.
- A card moves to Done only when it meets the Definition of Done.

**Definition of Done**
A feature is done when all of the following are true:
1. Every Gherkin scenario in its `spec.md` has a passing automated test.
2. `/speckit-converge` reports the feature as converged.
3. CI is green on the pull request.
4. It has been checked in a browser at 360 px width (Phase 1 also by opening `index.html` from
   disk), including once with the network switched off (Principle IX).
5. `docs/`, `README.md` and `CLAUDE.md` reflect any change in behaviour, rules or structure.
6. It is merged into `main` and deployed.

## Governance

- This constitution overrides other practices in the repository. `CLAUDE.md` holds day-to-day
  guidance and MUST stay consistent with it.
- Amendments are made with `/speckit-constitution`, reviewed by the project owner, and committed
  with a message stating the new version.
- Versioning follows semantic versioning: MAJOR for removing or redefining a principle, MINOR for
  adding a principle or section or materially expanding guidance, PATCH for wording and
  clarifications.
- Every plan (`/speckit-plan`) and analysis (`/speckit-analyze`) MUST check compliance with these
  principles; reviewers MUST reject changes that violate them without a recorded justification.

**Version**: 3.1.0 | **Ratified**: 2026-12-08 | **Last Amended**: 2026-12-08
