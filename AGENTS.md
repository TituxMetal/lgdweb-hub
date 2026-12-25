# lgdweb-hub

## Mission

Serve the author's old learning projects at `hub.lgdweb.fr` — listed by a showroom landing page,
each entered at `/projects/<slug>` and rewritten in the current canonical stack while keeping
the identity (look, gameplay, content) of its original. It is the first piece of the future
`lgdweb.fr` Hub, and that ecosystem — hub + journal + blog — **is** the author's portfolio.
Success: a visitor recognizes a project from the learning years, and every project runs on one
codebase.

## Invariants

Five rules the code already obeys. Each names where it lives: read that, not this list.

1. The feature entry point is the only door: `src/features/<slug>/index.ts` publishes the
   feature's view, and nothing outside the feature imports an internal file. (ADR-0002)
2. The manifest is the only source of truth for the project list. (`src/data/projects.ts`,
   `src/features/registry.ts`)
3. Two levels of visual identity never mix: a feature carries its own palette anchored on
   Tailwind defaults, and the shell's tokens never enter it. (`src/features/<slug>/palette.md`,
   ADR-0003)
4. A feature that opens a resource closes it. (`CODING_STANDARDS.md ## Cleanup`)
5. English identifiers, French for what a visitor reads. (`GLOSSARY.md ## Language`)

## Boundaries

Not a platform: no accounts, no database, no user content — the only server-held state is
in-memory Tetris rooms a restart loses.
Not a CMS: the showroom lists projects from one manifest in code; the journal and the blog come
later, in their own design.
Not a host for recent projects: they live on their own deployment and the showroom only links
out.
Not a new look: modernization replaces the code, never the identity of the original.

## Stack

Bun (runtime, package manager, test runner) + Vite 7 / React 19 / Tailwind 4 client + Hono
server, single package, Biome for lint and format.

## Archived sources

The originals — each feature's source and the source of its original colours — are frozen
read-only at `~/archived/webdev/oldProjects/<project>/`.
The showroom brainstorms and design (`brainstorm-overall.md`, `-server.md`, `-client.md`,
`-visual-identity.md`, `design.md`) are frozen read-only at
`~/archived/webdev/projects-ideas/showroom/`.

## Verify

Before a task is called done, these pass:

| What | Command |
|---|---|
| Build | `bun run build` |
| Tests | `bun test` |
| Types | `bun run typecheck` |
| Lint | `bun run lint:check` |
| Format | `bun run format:check` |

`bun run check` runs Format, Lint, Types and Tests in one pass; Build stays on its own.

An agent that cannot run them **says so**. It does not call a task done on a reading of the
code alone.

## Language

This project's docs: **English**. The full rule, including French for visible UI strings and
the identifier constraints, lives in `GLOSSARY.md` (`## Language`).

## Agent skills

### Issue tracker

Issues live as GitHub issues in `TituxMetal/lgdweb-hub`, driven by the `gh` CLI; PRs are a triage surface too. See `docs/agents/issue-tracker.md`.

### Triage labels

Five state roles, two categories and six work types. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the root. See `docs/agents/domain.md`.

### Surfaces

Visible work — the frontend — is declared in `docs/frontend.md`. A ticket touching a visible
surface carries that profile's checks as acceptance criteria. See `WORKFLOW.md` §2.

### Coding standards

Language, files, tests, feature boundaries: `CODING_STANDARDS.md`. Shape:
`docs/architecture.md`. Look: `docs/frontend.md`.

## Where artifacts go

| Path | What |
|---|---|
| `GLOSSARY.md` | the product's vocabulary |
| `docs/adr/` | decisions that are expensive to undo |
| `docs/architecture.md` | the product's shape and constraints |
| `docs/frontend.md` | the visible surface: identity, palettes, contrast |
| `docs/agents/` | tracker, labels, domain rules |
| `docs/deployment.md` | the deploy runbook |
| `docs/vcs.md` | Git and GitHub rules |
| `WORKFLOW.md` | sizing, grill depth, implement order, review triage |
| `docs/ideation/` | ranked directions, when they have lasting value |
| `docs/research/` | a dated note settling a question against the source |
| `docs/solutions/` | a recurring problem and its fix |
| `docs/archive/` | closed plans, workflow indexes, dated artifacts |

A spec and its tickets live as GitHub issues, never in a file. A workflow unit's state lives in
a tracker milestone, not in a file. `docs/archive/` keeps what those replaced, as records, and
nothing in it is updated to match the code.

Categories inside `docs/solutions/` are emergent: a sub-folder appears when a theme does.

## Definition of done

A task is done when:

- [ ] the verification commands above pass;
- [ ] the changed surface has been exercised for real — a game plays in a browser, a route
      resolves with its status code — not merely typed;
- [ ] `src/data/projects.ts` still describes reality: no listed project 404s, no reachable
      project is missing from the list;
- [ ] what was learned and will serve again is banked in `docs/solutions/` — once really
      implemented **and** tested, not before.

## Writing to the user

Write every report, summary, or handoff to the user in plain, direct prose that carries no AI
writing tells and keeps every source fact. Do not apply it to code, config, verbatim quotes, or
text the user asked to post as written.

## Discipline

Agent process — sizing, grill depth, implement/review/push order, review triage:
[`WORKFLOW.md`](WORKFLOW.md). Those rules override skill defaults when they conflict.

Git and GitHub conventions are this project's own: [`docs/vcs.md`](docs/vcs.md).
