# Integration audit — session 2

**Project** `TituxMetal/lgdweb-hub` · **Date** 2026-12-10 · **Commit** `c390483` plus the
session-1 working tree (`AGENTS.md` modified; `WORKFLOW.md`, `docs/architecture.md`,
`docs/vcs.md` untracked).

**Nature** Door 2, integration. This is session 2. Nothing in the code, the existing
docs, `AGENTS.md` or `CODING_STANDARDS.md` was modified: the only write is this file.

**Doctrine loaded by name** `~/webdev/WORKSPACE.md`, `~/webdev/WORKFLOW.md`,
`~/webdev/CODE_STYLE.md`, `~/webdev/STACKS/react.md`, `~/webdev/STACKS/hono.md`,
`~/webdev/TOOLCHAIN.md`, `~/webdev/_DOCTRINE/integration.md`.

**How to read it** every check is PASS or FAIL against the cited rule, with the evidence
that produced it. A declared deviation is a PASS; a silent one is a FAIL. Each finding
carries one of four classifications:

| Class | Meaning | Lands in |
|---|---|---|
| `auto-fix` | mechanical and safe | session 3, first |
| `decide` | needs the human's arbitration | session 3, with the human |
| `issue` | a real defect outside the audit scope | a GitHub issue in session 3 |
| `ignore` | not worth fixing, and said so | nowhere |

## Verdict

| Gate / layer | Verdict | Failing checks |
|---|---|---|
| 1 — Truth (build, tests, docs against code) | **PASS** for the code, **FAIL** for the docs | J-04, J-06, J-07, J-09, J-10, J-11, J-13 |
| 2 — Structure | **FAIL** | J-04, J-05, J-09, J-10, J-11, J-13, J-14 |
| 3 — Walking skeleton | **PASS** — it exists and runs | — |
| Process (`docs/vcs.md`) | **FAIL** — 8 of 17 | P-06, P-07, P-08, P-09, P-11, P-12, P-14, P-16 |
| Code style (`CODE_STYLE.md`) | **FAIL** — 7 of 19 | C-01, C-02, C-06, C-07, C-09, C-10, C-16 |
| Stack profiles (react + hono) | **FAIL** — 6 of 20 | R-04, R-10, H-01, H-03, H-04, H-06 |
| Toolchain (`TOOLCHAIN.md`) | **PASS** | — |
| Project | **FAIL** — 11 of 22 | J-04, J-05, J-06, J-07, J-08, J-09, J-10, J-11, J-13, J-18, J-19 |

The code is green and the product is live. What fails is the doctrine sitting on top of it:
one deployment record that describes somewhere else, a tracker whose declared rules are
neither followed nor recorded as deviations, and two stack profiles this project ignores
without saying so.

## Gate 1 — truth, and the commands run

| Command | Result |
|---|---|
| `bun run build` | `✓ built in 1.07s`, 164 files, exit 0 |
| `bun test` | `382 pass`, `0 fail`, 38 files, 1620 assertions |
| `bun run typecheck` | `tsgo -p tsconfig.client.json` and `tsconfig.server.json`, exit 0 |
| `bun run lint:check` | `Checked 164 files in 101ms. No fixes applied.`, exit 0 |
| `bun run format:check` | `Checked 164 files in 19ms. No fixes applied.`, exit 0 |

Live, on `https://hub.lgdweb.fr`: `/` 200 (1344 bytes of HTML), `/api/health`
`{"status":"ok"}`, and all eight old projects 200 — `snake`, `tic-tac-toe`, `memory`,
`portfolio`, `pomodoro`, `game-of-life`, `chess`, `tetris`. `/thumbnails/snake.webp` 200
`image/webp`. The site is real, not a reading.

## Process layer — `docs/vcs.md` and `gh`

Source read: `docs/vcs.md` (session-1 copy, `## Deviations` empty) and
`docs/git-workflow.md` (this project's own, no template counterpart). Evidence is `gh`
output only; `WORKFLOW.md` was not consulted for these rules.

| Id | Check | Verdict | Evidence |
|---|---|---|---|
| P-01 | `origin` is an ssh remote | PASS | `git@github.com:TituxMetal/lgdweb-hub.git` |
| P-02 | Derived default branch is `main` | PASS | `defaultBranchRef.name`: `main` |
| P-03 | Working clone is level with the remote | PASS | `git rev-list --left-right --count origin/main...main` → `0 0` |
| P-04 | State labels exist | PASS | `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix` |
| P-05 | Category labels exist | PASS | `bug`, `enhancement` |
| P-06 | Work-type labels exist | **FAIL** | `gh label list` has no `feature`, `docs`, `chore`, `deploy`, `refactor`; `docs/vcs.md` requires them "created in advance in the repository" |
| P-07 | Labels outside the three families are removed | **FAIL** | 24 of them live: 8 `slice/*`, 14 `area/*`, 2 `review/*`. They are declared a deviation in `docs/agents/issue-tracker.md`, not in `docs/vcs.md`, whose `## Deviations` is empty |
| P-08 | The default branch refuses direct commits, or says why not | **FAIL** | `gh api .../branches/main/protection` → 404 "Branch not protected"; `gh api .../rulesets` → `[]`; no deviation declared |
| P-09 | A PR body ends with the closing keyword | **FAIL** | merged #20 and #19 carry `Fixes #13` / `Fixes #12`; `docs/vcs.md` names `Closes #<number>` |
| P-10 | Milestones carry the unit slug, or the workflow index file holds it | PASS | `gh api .../milestones` → empty, and `docs/agents/workflow/showroom.md` carries stable identifiers only (spec #6, tickets #7–#13) |
| P-11 | Every issue and PR is assigned | **FAIL** | #21 and #17 merged with no assignee; `docs/agents/issue-tracker.md` says `--assignee @me` always |
| P-12 | Branch naming | **FAIL** | merged heads `showroom-13`, `docs/concepts-vocabulary`: the first matches `docs/git-workflow.md`'s `<slug>-<n>`, the second `docs/vcs.md`'s `docs/…`; the two files disagree |
| P-13 | Conventional commit subjects, ≤72 chars | PASS | `git log -12`: `fix(tetris): refuse a relay from a socket that no longer holds the seat` (65) |
| P-14 | Commits are signed | **FAIL** | `git log -20 --pretty=%G?` → 18 `N`, 2 `G`; `docs/git-workflow.md` requires the global `commit.gpgsign`, `commit.gpgsign` is `true` |
| P-15 | A PR body says what, why, how it was verified | PASS | #19 and #20 both do; #21 is terse but complete |
| P-16 | One merge path, as declared | **FAIL** | repo allows merge commit, squash **and** rebase; `docs/agents/issue-tracker.md` says "rebase-merges it" |
| P-17 | Repo hygiene | ignore | `hasWikiEnabled: true`, `hasProjectsEnabled: true`, `hasDiscussionsEnabled: false` — unused toggles, no rule broken |

## Code style layer — `CODE_STYLE.md`

| Id | Check | Verdict | Evidence |
|---|---|---|---|
| C-01 | Named exports only; `export default` only in root config files | **FAIL** | `src/server/index.ts:16 export default {`. Biome allows it through an override, which is a declaration in config, not in a doc |
| C-02 | No `function` keyword | **FAIL** | `src/features/chess/lib/stories.spec.ts:25 function moveQuestion(key: string)` |
| C-03 | `const` arrow functions elsewhere | PASS | 207 exported `const` arrows |
| C-04 | No `interface`, no `enum`, no `this` | PASS | greps return nothing |
| C-05 | No `any` | PASS | the only hit is the word inside a comment |
| C-06 | `as` only at a boundary, with a comment saying why | **FAIL** | 9 casts, no comment: `useChapterContent.ts:12`, `tetris/lib/queue.ts:39` (hides `shift()`'s `undefined`), `lib/router.tsx:135` and `:211`, `server/games/tetris/route.ts:175`, `shared/tetrisProtocol.ts:212`, `:227`, `:235`, `:398` |
| C-07 | Exported functions declare their return type | **FAIL** | 0 of 50 exported components and 0 of 11 exported hooks declare one. `STACKS/react.md` prescribes `export const Name = (props) => …` with no return type, so the two rules contradict each other and the contradiction is recorded nowhere |
| C-08 | No non-null assertion `!` | PASS | grep returns nothing |
| C-09 | Classes only where the framework requires them | **FAIL** | `src/server/games/tetris/room.ts:142 export class RoomRegistry`; `STACKS/hono.md`: "The class exception in `CODE_STYLE.md` does not apply here." |
| C-10 | Module files carry their role suffix | **FAIL** | `types.ts` ×5 (`game-of-life`, `memory`, `snake`, `tetris`, `tic-tac-toe`); the rule's form is `*.types.ts` |
| C-11 | One concept per file; no file with several exported components | ignore | `src/lib/router.tsx` exports `Link` and `RouterView` — one concept, the router, and splitting it would invent a seam |
| C-12 | No dead code, no commented-out code, no banner comments | PASS | spot-read across `src/` |
| C-13 | Comments are English, explain why | PASS | one comment quotes the French UI string it describes (`ChoiceQuestion.tsx:60`) |
| C-14 | `.spec` colocated, `describe`/`it`, English titles, never `.test` | PASS | 38 spec files, no `.test` anywhere, Biome refuses a bare `test` import from `bun:test` |
| C-15 | Typed errors, no empty catch, no thrown strings | PASS | greps return nothing |
| C-16 | `async`/`await`, no `.then()` chains | **FAIL** | `useChapterContent.ts:46`, `RoomPanel.tsx:80`. `features/registry.ts` uses `.then` as the `React.lazy` mapping — that one is the idiom, not a chain |
| C-17 | Imports carry no extension | PASS | — |
| C-18 | The formatter owns the formatting | PASS | `format:check` clean, `format` script present |
| C-19 | Code and comments English, UI copy French | PASS | `App.tsx` renders « Projet introuvable »; comments are English |

## Stack profile layer — `STACKS/react.md` and `STACKS/hono.md`

| Id | Check | Verdict | Evidence |
|---|---|---|---|
| R-01 | `features/<name>/` with a public `index.ts` | PASS | 9 project features, each with an `index.ts` barrel |
| R-02 | Cross-feature imports go through the public entry | PASS | one exception to note: `src/routes.spec.ts:4` imports `chess/lib/routes` — a root-level spec, not a second feature |
| R-03 | Routing is the project's choice, recorded | PASS (partial) | `App.tsx` route map + ADR-0001; the *recording* half fails at R-10 |
| R-04 | `components/ui/` for shared primitives, `lib/` for shared seams | **FAIL** | shell primitives live in `src/components/` (`BackToList`, `ExternalArrow`, `Layout`, `ProjectCard`); `lib/` is correct. Undeclared in `CODING_STANDARDS.md` |
| R-05 | No `domain/`, `application/`, `infrastructure/` in the React app | PASS | none present |
| R-06 | Components are `export const Name = (props) =>` | PASS | — |
| R-07 | Hooks are `useName`, inside the feature | PASS | — |
| R-08 | State local first; no global store without a reason | PASS | no store exists |
| R-09 | Data fetching goes through a feature API client | PASS / not exercised | the client makes no HTTP call: the only network path is the Tetris WebSocket |
| R-10 | The architecture doc records the shape and the deviations | **FAIL** | `docs/architecture.md` is six `TODO(audit)` sections, including `## Deviations from the selected stack profiles` |
| R-11 | No unit tests for presentational components | PASS | declared in `CODING_STANDARDS.md ## Tests`, and honoured |
| H-01 | One folder per vocabulary, with `domain/`, `application/`, `infrastructure/`, `presentation/` | **FAIL** | `src/server/` is `routes/`, `lib/`, `games/tetris/`. No layered folder exists. Undeclared |
| H-02 | `shared/` holds what crosses vocabularies | PASS | `src/shared/tetrisProtocol.ts`, read by both sides |
| H-03 | `createApp.ts` composes one app; `AppType` is the contract; the web imports it type-only through `hc<AppType>` | **FAIL** | the app is composed in `src/server/index.ts`; `grep -rn "AppType\|hc<" src` → nothing. Undeclared |
| H-04 | Every folder that exports symbols has an `index.ts` barrel | **FAIL** | `src/server/routes/`, `src/server/lib/`, `src/server/games/tetris/` have none |
| H-05 | Dependency injection by closures, not a container | PASS | `loadConfig()` returned into the route factory |
| H-06 | Input validation uses `zValidator` | **FAIL** | no `zod` in `package.json`; the WebSocket protocol validates by hand in `src/shared/tetrisProtocol.ts` |
| H-07 | Typed domain errors mapped by one error filter | not exercised | no HTTP surface throws yet — `health`, `static`, `tetris` only |
| H-08 | HTTP tested in-process against the contract | PASS | `health.spec.ts`, `static.spec.ts`, `games/tetris/route.spec.ts`; 382 tests green |
| H-09 | Pure domain rules tested as pure functions | PASS | `features/*/lib/*.spec.ts` |

## Toolchain layer — `TOOLCHAIN.md` diff

| Id | Check | Verdict | Evidence |
|---|---|---|---|
| T-01 | `gh` is the tracker | PASS | every `gh` command in `docs/agents/issue-tracker.md` works as written |
| T-02 | The Bun pin is one fact in three places and they agree | PASS | `bun --version` 1.3.14 · `docker/Dockerfile` `oven/bun:1.3.14-alpine` (×2) · `ci.yml` `bun-version: 1.3.14` |
| T-03 | No default claimed for runtime, package manager, bundler, test runner, lint | PASS | `TOOLCHAIN.md` `## Status` says so; "no default declared" is not a failure |
| T-04 | `AGENTS.md ## Stack` matches the dependencies | PASS | Vite ^7.0.0, React ^19.1.0, Tailwind ^4.1.7, Hono ^4.9.0, Biome ^2.2.0 |
| T-05 | The type checker is the project's own choice | PASS, recorded | `@typescript/native-preview` (installed `7.0.0-dev.20260511.1`, locked); no workspace default exists for it |
| T-06 | Runtime on the workstation | PASS | Node v26.15.0 installed and unused; Bun runs everything |

## Project layer — docs, mission, invariants

| Id | Check | Verdict | Evidence |
|---|---|---|---|
| J-01 | The `## Verify` table matches `package.json` | PASS | five commands, same names, `check` chains four of them |
| J-02 | The verification commands pass | PASS | gate 1 above |
| J-03 | The product runs end to end | PASS | live checks above; `ci.yml` also builds, boots and probes the image |
| J-04 | `AGENTS.md ## Discipline` points where its rule lives | **FAIL** | it points at `../AGENTS.md`, which does not exist: the workspace entry point is `WORKSPACE.md`, and the root deliberately carries no `AGENTS.md` |
| J-05 | `AGENTS.md` carries the template's `### Surfaces` | **FAIL** | section absent; recorded as missing by the session-1 doctrine block itself |
| J-06 | The mission names the real domain | **FAIL** | `AGENTS.md` and `CONTEXT.md` say the showroom is served "at the apex of `lgdweb.fr`"; `https://lgdweb.fr` answers `301 → https://hub.lgdweb.fr/`, and that is where the app is served |
| J-07 | `docs/deploy.md` describes the current deployment | **FAIL** | the doc names host `mary`, Nginx Proxy Manager, and an apex `A → 208.87.129.64` cutover with the `AAAA` removed. Reality: `lgdweb.fr` `A 84.16.66.164` + `AAAA 2001:1600:0:aaaa::2:14` (Infomaniak), `hub.lgdweb.fr` `A 89.233.108.164` behind `openresty` with `x-served-by: hub.lgdweb.fr`. The doc is written as a target ("The cutover is real", a numbered rollout), which `WORKFLOW.md` forbids |
| J-08 | The page's canonical URL resolves without a redirect | **FAIL** | `/` carries `<link rel="canonical" href="https://lgdweb.fr/">` while it is served from `hub.lgdweb.fr`, and `lgdweb.fr` 301s |
| J-09 | The architecture doc describes the current shape | **FAIL** | `docs/architecture.md`: six `TODO(audit)` sections, no content |
| J-10 | One fact, one home | **FAIL** | `docs/git-workflow.md` (`Fixes #<n>`, branches `<slug>-<n>`) and `docs/vcs.md` (`Closes #<number>`, branches `feature/…`) contradict each other on the same two facts |
| J-11 | `docs/vcs.md` is tuned to this project | **FAIL** | copied from `_TEMPLATE/` unmodified; still says "the workspace defaults"; `## Deviations` holds `_{none yet}_` while P-06 to P-16 show the project deviates |
| J-12 | `CODING_STANDARDS.md` exists, is project-specific, is self-sufficient | PASS | 56 lines: feature boundaries, per-feature palettes, colour anchoring, test policy, cleanup, a11y — none of it restates the guardrails |
| J-13 | One vocabulary home | **FAIL** | `CONTEXT.md` ("The showroom", "Old project", "Feature") and `CONCEPTS.md` overlap on the same terms; `docs/agents/domain.md` points at `CONTEXT.md` as the glossary, while the doctrine renames it `GLOSSARY.md` |
| J-14 | A plan is not a durable artifact | decide | `docs/plans/showroom.md` is 396 lines of design record kept "as history". The doctrine makes its survival a project decision, made once |
| J-15 | Agent-era residue is audited | PASS | no `CLAUDE.md`, no `.claude/`, no `.principal/`, no `PROGRESS.md`; `.compound-engineering/` is tracked config, `plugins/` is a Biome Grit plugin |
| J-16 | One language per document; docs EN, UI FR | PASS | `CONCEPTS.md` and `CONTEXT.md` carry no accented French prose; UI strings are French |
| J-17 | The manifest describes reality | PASS | 8 old slugs, all rendering 200 live; 3 recent entries carry `liveUrl`; `projects.spec.ts` enforces non-empty fields, unique and date-sorted slugs, and a thumbnail file present on disk |
| J-18 | Files above the project limit | **FAIL** | `chess/lib/stories.ts` 457 (content data), `shared/tetrisProtocol.ts` 401, `tetris/lib/roomSession.ts` 362, `server/games/tetris/room.ts` 336 |
| J-19 | Functions above the project limit | **FAIL** | 12 above 50 lines: `GameCanvas.tsx:36` 202, `useTetrisGame.ts:62` 179, `useTetrisRoom.ts:82` 175, `ChoiceQuestion.tsx:31` 139, `MoveQuestion.tsx:25` 133, `useSnakeGame.ts:25` 107, `Pomodoro.tsx:27` 104, `useGameOfLife.ts:44` 101, `PortfolioNav.tsx:62` 92, `ChapterScreen.tsx:59` 89, `ContactSection.tsx:29` 84, `CompletionScreen.tsx:25` 83 |
| J-20 | Nesting deeper than three levels | PASS | no control-flow line sits at ≥14 spaces of indentation outside specs |
| J-21 | The three `docs/agents/` files differ from the template and were kept | PASS | session-1 decision, recorded; they describe this repo's real labels and files |
| J-22 | `docs/git-workflow.md` has no template counterpart and overlaps `docs/vcs.md` | **FAIL** | same territory, opposite rules — see J-10 |

## The findings, classified

### `auto-fix` — mechanical and safe

| Id | From | Fix |
|---|---|---|
| A-01 | C-01 | Replace `export default` in `src/server/index.ts` with an exported `app`, and call `Bun.serve` from a thin entry — or record the exception in `CODING_STANDARDS.md` |
| A-02 | C-02 | `function moveQuestion` → `const moveQuestion = (key: string) => {` |
| A-03 | C-10 | Rename the five `types.ts` to `<feature>.types.ts` (e.g. `snake.types.ts`), then fix the imports — mechanical and type-checked |
| A-04 | P-06 | `gh label create feature\|docs\|chore\|deploy\|refactor` |
| A-05 | P-11 | Assign the two unassigned merged PRs, and keep `--assignee @me` in the tail |
| A-06 | J-04 | Point `AGENTS.md ## Discipline` at `WORKFLOW.md` and `docs/vcs.md` |
| A-07 | J-05 | Add the `### Surfaces` subsection, or record why this project has none |

### `decide` — the human's arbitration

| Id | From | The question |
|---|---|---|
| D-01 | P-08 | Protect `main`, or record "no protection, because the repository is a one-person shop and the spine's tail is the gate" as a deviation |
| D-02 | P-09, P-12, J-10 | Which file owns the git rules? Either `docs/vcs.md` absorbs `docs/git-workflow.md` and adopts `Fixes`/`<slug>-<n>`, or the reverse. One of them must die |
| D-03 | P-14 | The last 18 commits are unsigned while `git-workflow.md` requires a signature: fix the signing setup, or record the reality |
| D-04 | P-16 | Declare one merge method, or record that three are allowed |
| D-05 | P-07, J-11 | The four label families (`slice/*`, `area/*`, `review/*`) are declared in `issue-tracker.md` and silently absent from `vcs.md`. Write the `## Deviations` section once, for everything |
| D-06 | C-06 | Accept these casts as boundaries and comment each, or remove them — `queue.ts:39` first, since it hides `undefined` |
| D-07 | C-07 | `CODE_STYLE.md` demands an explicit return type on every exported function; `STACKS/react.md` prescribes a component arrow without one. Pick one, and write the exception where it is read |
| D-08 | C-09 | `RoomRegistry` is a class and the Hono profile rejects the exception. Convert it to a closure factory, or record it |
| D-09 | C-16 | Two `.then` chains to convert, or the rule to be read as "no chains, a single unwrapped call is fine" |
| D-10 | R-04 | Move the shell primitives to `src/components/ui/`, or declare `src/components/` as the shell's own seat |
| D-11 | H-01, H-03, H-04, H-06 | The server does not follow `STACKS/hono.md` at all: no layers, no `createApp`/`AppType`, no barrels, no zod. Either adopt the profile, or write the deviation the profile itself asks for in `docs/architecture.md ## Deviations` — and this is the decision with the largest consequence, since it shapes the server's future |
| D-12 | J-06 | Did the mission move to `hub.lgdweb.fr`? The apex now redirects there. Per `WORKFLOW.md`, a stale intent is asked, never inferred |
| D-13 | J-07 | `docs/deploy.md` describes a host, a proxy and a DNS cutover that are not what answers today. Rewrite it against reality, or restore the documented deployment |
| D-14 | J-09 | Fill `docs/architecture.md` from the constraints the code already shows (ADR-0001 to 0003 are the raw material) |
| D-15 | J-13, J-14 | Rename `CONTEXT.md` → `GLOSSARY.md`, fold the overlap between it and `CONCEPTS.md`, and decide whether `docs/plans/showroom.md` survives the doctrine |
| D-16 | J-18, J-19 | Adopt the limits below as the project's, and turn the files and functions above them into issues rather than a refactor mandate |

### `issue` — real defects, outside this audit's scope

| Id | From | Issue |
|---|---|---|
| I-01 | J-08 | The canonical URL points at a domain that redirects — harmful for indexing and for share previews |
| I-02 | J-18 | `shared/tetrisProtocol.ts` (401 lines), `tetris/lib/roomSession.ts` (362), `server/games/tetris/room.ts` (336) exceed the file limit and carry more than one concept each |
| I-03 | J-19 | 12 functions above the 50-line limit, six of them game loops and socket hooks |
| I-04 | P-17 | Unused repository toggles (`wiki`, `projects`) — worth closing, no rule broken |

### `ignore`

| Id | From | Why nothing is done |
|---|---|---|
| X-01 | C-11 | `router.tsx` exporting `Link` and `RouterView` is one concept, and ADR-0001 makes the split deliberate |
| X-02 | P-17 | Unused toggles — see I-04 if they annoy; otherwise cosmetic |

## Deviations to record in `docs/vcs.md ## Deviations`

Session 3 writes these, once D-02, D-05 and D-04 are answered:

- PR closing keyword: `Fixes #<n>` is what the tail writes today.
- Ticket branches: `<slug>-<n>`, not `<type>/<description>`.
- Four label families coexist (`slice/*`, `area/*`, `review/*`) beside the three triage families.
- Default branch: unprotected, if D-01 goes that way.
- Merge: three methods allowed, if D-04 goes that way.

## Definitions of done, one per layer

**Process.** Every merged PR shows a closing keyword, an assignee, a conventional subject ≤72
characters and a signature; the default branch's state is either protected or declared; every
label a skill applies exists in the repository; `docs/vcs.md` is the only place these rules
live and its `## Deviations` lists what differs from the workspace defaults. Evidence:
`gh pr list --json`, `gh api branches/main/protection`, `gh label list`.

**Code style.** `bun run check` passes, and the four rules the linter cannot see hold: no
`export default` in `src/`, no `function` keyword, no `class` outside a declared exception, no
`as` without a one-line reason. Evidence: the two greps any reviewer runs, plus the review.

**Stack profile.** For every row of `STACKS/react.md` and `STACKS/hono.md`, the code follows it
or `docs/architecture.md ## Deviations` says which rule it drops and why. Evidence: reading the
profile against the tree, once, and the deviations section.

**Toolchain.** The Bun pin agrees in the three places that carry it; `AGENTS.md ## Stack` matches
`package.json`; no tool claims a workspace default `TOOLCHAIN.md` does not hold. Evidence:
lockfile, `--version`, the workflow file.

**Project.** `AGENTS.md` is a map whose every pointer resolves; `docs/architecture.md` describes
the shape the code has; each doc's claims are checkable against the runtime — the domains, the
deployment, the routes; `CODING_STANDARDS.md` stands alone on a fresh clone. Evidence: every
command and URL in this file re-run.

## Proposed mission and invariants — for session 3 to write

**Mission** — keep `AGENTS.md`'s text, with one correction pending D-12: the host. It is
currently "at `lgdweb.fr`" while the traffic lands on `hub.lgdweb.fr`.

**Invariants worth freezing in `CODING_STANDARDS.md`** — each is a rule the code already follows
and that a newcomer could break without a guardrail:

1. **The feature entry point is the only door.** `src/features/<slug>/index.ts` exports the
   feature's view under its own name; nothing outside the feature imports an internal file
   (ADR-0002, honoured everywhere today).
2. **The manifest is the only source of truth for the project list.** A slug exists in
   `src/data/projects.ts`, in `src/features/registry.ts` or in neither — never in one only
   (`projects.spec.ts` enforces one direction, `registry.spec.ts` the other).
3. **A feature carries its own palette.** Every colour in a feature traces to
   `src/features/<slug>/palette.md` and to a Tailwind default entry, pinned by the
   `no-arbitrary-colors` Grit plugin — no bespoke hex in a class string.
4. **A feature that opens a resource closes it.** Loop, socket, audio, listener: released on
   unmount, checked in every PR that adds one (`CODING_STANDARDS.md ## Cleanup`).
5. **The sharing keyword is written plain, never in code span.** A closing keyword inside
   backticks is inert — the lesson of PR #19, worth one line so it is not relearned.

## Proposed limits — the audit records them

| Limit | Value | Current state |
|---|---|---|
| File | 300 lines, generated content and pure data excluded | 4 files above (J-18) |
| Function | 50 lines | 12 above (J-19) |
| Nesting | 3 levels | none above (J-20) |

## What this audit did not check

- The three TypeScript configuration files, `vite.config.ts` and `biome.json` beyond their
  effect on the commands above.
- The `plugins/no-arbitrary-colors.grit` rule against real violations: `lint:check` is clean,
  which is the only evidence gathered.
- `docker/Dockerfile` beyond the Bun pin, and the `docker-check`/`docker-publish` jobs beyond
  their existence.
- Browser behaviour: no game was played and no socket opened in this session. Gate 3 is
  claimed from the live routes, the 382 tests and `ci.yml`'s in-image probe, not from a session
  at the keyboard.
- `~/archived/webdev/` was not opened. The palettes are judged as documents, not against the
  originals they cite.
