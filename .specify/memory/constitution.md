# Improbando Constitution

## Core Principles

### I. Documents Are the Source of Truth

- The documents in `docs/` (game rules, scoring, session flow, design) MUST win over the code.
  When they disagree, the code is wrong.
- Game rules MUST NOT be invented; everything the site says about a game traces back to
  `docs/JUEGOS.md`.
- Where a document marks a **Supuesto** or lists "Decisiones pendientes", implementations MUST use
  the marked assumption and report which ones they relied on.

Rationale: the group's written rules, not the developer's guesses, define correct behaviour.

### II. Platform

- Current: plain HTML, CSS and JavaScript with no frameworks, build step, server or runtime
  dependencies. The site MUST work by opening `index.html` directly from disk.
- Direction: .NET on Azure (Blazor WebAssembly). The move MUST happen through its own feature
  spec (see `ROADMAP.md`); until it is merged, current-platform rules apply and code MUST NOT add
  structure "to prepare for .NET".
- .NET code MUST follow Microsoft's official .NET coding and design guidelines.

Rationale: the static site serves the show today; the platform changes only when a spec
says how.

### III. Test-First with End-to-End Tests Only (NON-NEGOTIABLE)

- All new or changed behaviour MUST be built test-first: write the test, see it fail, write the
  minimum code to pass, then refactor with all tests passing.
- Tests MUST be end-to-end only: they drive the site in a real browser and check what the host
  sees. Unit tests and tests of internal code MUST NOT be written.
- Each Gherkin scenario MUST become exactly one end-to-end test with the same name.
- Tests MUST find elements only by role and accessible name, label or visible text, never by
  how the site is built, so the same suite runs unchanged against any implementation.
- Behaviour that depends on chance MUST be testable through a deterministic test mode.
- A change MUST NOT merge with failing, skipped or missing tests for the behaviour it adds.

Rationale: the spec is the lasting contract and the end-to-end suite is its executable form;
it must survive refactors and rewrites.

### IV. Minimal Dependencies

- Prefer what the platform provides. Every third-party package MUST be justified in the plan:
  what it does, why the built-in option is not enough, and whether it ships to users.

Rationale: fewer packages mean fewer breakages and risks for a one-person project.

### V. Colombian Spanish Everywhere

- All visible text MUST be in Colombian Spanish. Decimals use a comma with at most one decimal
  (4,5); a missing value shows as a dash (—).

Rationale: the site is used live in front of a Spanish-speaking audience.

### VI. Host-First, Mobile-First, Accessible

- Designed for a 360 px phone first, with no horizontal scrolling; buttons at least 48 px tall;
  one primary action per screen.
- Colours and fonts come from the design in `docs/DISENO.md`.
- Contrast, visible focus and labelled controls are REQUIRED; timers MUST NOT rely on colour alone.

Rationale: the host runs the night from a phone, sometimes projected, while directing.

### VII. Data and Privacy

- Data stays in the browser until a feature spec introduces a backend. Any spec that sends data
  out of the browser MUST state what is collected, why, and how it will be used.
- Personal data MUST be minimal, collected only with explicit consent, and visible and deletable
  by its owner, in line with Colombia's Ley 1581 de 2012.
- Secrets MUST NOT be committed.
- Destructive actions MUST ask for confirmation.

Rationale: growing the tool must not cost participants control over their data.

### VIII. Simplicity Budget

- Each feature MUST use the simplest design that meets its spec. Heavyweight infrastructure
  (message brokers, orchestrators, multiple databases, microservices) MUST NOT be added unless the
  spec shows the simple option cannot work and the plan records why.
- Free tiers are the default; paid tiers MUST be justified in the plan.

Rationale: every moving part is something to build, test, pay for and fix on show night.

### IX. Show-Day Reliability

- Once loaded, the site MUST support a complete practice session with no network connection. A
  backend, when it exists, MUST NOT be required to run a session.

Rationale: venue Wi-Fi is unreliable and the show is live.

### X. Specs Are Living Documents

- Behaviour changes MUST start with the spec (or `docs/`), then the tests, then the code.
- When a feature changes behaviour from an earlier spec, that earlier spec MUST be updated in the
  same pull request. Code and spec MUST NOT be left disagreeing.

Rationale: a spec that drifts from the code is worse than no spec.

## Delivery

- Whatever is on `main` is live.
- Every pull request MUST run the end-to-end suite in CI and MUST be green before merging; `main`
  only accepts changes through pull requests.

## Development Workflow

- Features go through Spec Kit, one numbered branch and `specs/NNN-name/` folder each:
  specify → clarify → plan → tasks → analyze → implement → converge.
- Specs describe behaviour from the host's point of view, without technology. Acceptance criteria
  MUST be Gherkin (`Feature`, `Scenario`, `Scenario Outline` with `Examples`), with on-screen text
  quoted in Spanish.
- In `tasks.md`, each scenario's test comes before the code it covers.
- Work flows on a Kanban board with one feature in progress at a time.

**Definition of Done**: every scenario has a passing end-to-end test; `/speckit-converge` reports
converged; CI is green; checked at 360 px and with the network off; `docs/`, `README.md` and
`CLAUDE.md` reflect the change; merged and deployed.

## Governance

- This constitution overrides other practices; `CLAUDE.md` MUST stay consistent with it.
- Amend it with `/speckit-constitution`, only when a feature has shown a rule is missing or wrong.
- Versioning: MAJOR when a principle is removed or redefined, MINOR when one is added or materially
  expanded, PATCH for wording.
- Every plan and analysis MUST check compliance; violations need a recorded justification.

**Version**: 4.0.0 | **Ratified**: 2026-12-08 | **Last Amended**: 2026-12-08
