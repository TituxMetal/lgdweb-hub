# Coding standards

`/code-review` Standards reads this file. Layout and why live in
`docs/architecture.md`. This page is the checklist. These are the rules the tree
already follows; do not mix a rename into an unrelated feature.

## Language

The single language rule is in `GLOSSARY.md` (`## Language`) and is not restated
here. Review checks code identifiers, comments and test titles against that rule;
visible UI strings are French, everything else English.

## Shape

- `export const` only. No `class`. No `function` keyword.
- No `export default` in `src/`. A root config file may default-export only where
  its tool requires it (`vite.config.ts`).
- Exported functions and hooks declare their return type. React components are
  exempt: they are written `export const Name = (props) => …` with the return type
  inferred, and that is the one exception to explicit return types.
- No `interface`, no `enum`, no `this`, no `any`, no non-null assertion `!`.
- `as` is allowed only at a boundary, and carries a one-line comment saying why
  the cast is safe. A cast that hides an `undefined` is removed, not commented.

## Feature boundaries

- A feature lives at `src/features/<slug>/` and publishes its surface through its
  `index.ts`. Another feature imports only that file; a feature's internals stay
  private.
- A feature's top-level component is exported under its own name — `Snake`,
  `Home` — and mounted from the route map in `src/App.tsx` (ADR-0002).
- The shell's components live in `src/components/`; shared seams live in
  `src/lib/`; the project list lives only in `src/data/projects.ts`; the Tetris
  wire contract lives in `src/shared/tetrisProtocol.ts`.
- A local stylesheet is allowed only directly in a feature folder (at most one),
  or in `src/styles/`; components do not grow stylesheets of their own.

## File naming and role suffixes

- Folders are kebab-case. Component files and React component identifiers are
  PascalCase; exported type identifiers are PascalCase.
- Type modules are camelCase with the `.types.ts` suffix: `<feature>.types.ts`,
  never `types.ts`.
- Function modules are camelCase, plus a role suffix when the role exists
  (`.types.ts`, `.spec.ts`, `.client.ts`); no invented suffix.
- A spec file is the source file name plus `.spec`: `game.ts` → `game.spec.ts`,
  `room.ts` → `room.spec.ts`. One file, one spec.
- Imports carry no file extension. Cross-folder imports use the `~/*` alias;
  siblings and files inside the same feature use relative paths. Alias imports
  merged on one line.

## Tests

- Specs are colocated with their source, named `*.spec.ts`, and use `describe` /
  `it` with English titles; never `.test`.
- Presentational components carry no unit tests: `src/components/` and
  `src/features/*/components/` are exercised by a browser, not by
  `*.spec.tsx` (CI fails on component specs). Tests cover routing primitives,
  data manifests, server modules and pure logic.
- Behaviour is tested at a public seam, not through implementation details. One
  test file proves one seam.

## Cleanup

A feature that opens an active resource releases it on unmount:
`cancelAnimationFrame` for a game loop, `ws.close()` for tetris, stopped audio
sources and a closed `audioContext`, removed global listeners.
Every feature PR adding a loop, a socket or audio gets this check.

## Size limits

- A file is at most 300 lines, excluding pure data and generated content.
- A function is at most 50 lines.
- Control-flow nesting is at most 3 levels.

A change that pushes a file or function past a limit splits what it added, or
opens an issue; an existing oversized file or function is not refactored inside
an unrelated change.

## Defaults

A hedged default is a decision: "maybe X" means X gets built, and a deviation from
it is surfaced, never re-asked.

## Format

Biome owns formatting and linting; do not hand-format. `bun run format:check` and
`bun run lint:check` must pass. Imports are sorted by Biome and carry no extension.
