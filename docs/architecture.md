# Architecture

This page records this product's architecture and the constraints behind it. The
layout is one Bun/Vite/React/Hono package, split into a browser client and a Bun
server by two TypeScript projects (`tsconfig.client.json` and
`tsconfig.server.json`) over one shared base and one `~/*` alias.

## Product constraints

The showroom lists old learning projects and recent ones from one manifest, and
mounts each old project's feature from `/projects/<slug>`. The client is a
single-page app with a hand-written History API router, so any deep path must be
served the SPA shell. There are no accounts, no database and no user content: the
only server-held state is the in-memory Tetris rooms, which a restart loses. The
interface is French, the code and comments are English.

## Modules and boundaries

| Module | Owns |
| --- | --- |
| `src/data/projects.ts` | The project manifest — the only list of old and recent projects, their slugs, titles, descriptions, links and thumbnails. |
| `src/features/<slug>/` | One old project's feature: components, hooks, pure logic, types and its palette record. Its `index.ts` is the public entry and exports the feature's view under its own name (`Snake`, `Home`, …). |
| `src/features/registry.ts` | The lazy map from slug to feature component, wired at one line per landed feature; it holds no project facts. |
| `src/components/` | The shell's own components: `Layout`, `ProjectCard`, `BackToList`, `ExternalArrow`. They stay here, outside `features/`. |
| `src/lib/` | Shared seams: the router (`router.tsx`), outbound link props, site metadata rendering, ranked numbers and a test storage helper. |
| `src/shared/tetrisProtocol.ts` | The Tetris wire vocabulary and its hand-written validation, imported by both the browser feature and the Bun server. |
| `src/server/index.ts` | The composed Hono application, exported as `app`: `/api/health` (through `routes/health.ts`), `/ws/tetris` (through `games/tetris/route.ts`) and the static SPA routes (`routes/static.ts`). |
| `src/server/main.ts` | The runtime entry: reads `lib/config.ts` and starts `Bun.serve` with `app.fetch` and the Bun websocket adapter. |
| `src/server/games/tetris/room.ts` | The in-memory room registry, created by `createRoomRegistry()`: room codes, two seats per room, seat tokens, the grace period and broadcast/relay rules. |
| `src/server/lib/config.ts` | The `PORT`, `HOST` and `NODE_ENV` contract with safe defaults. |

The server is deliberately flat: `routes/`, `lib/` and `games/tetris/`, with no
four-layer `domain/`/`application/`/`infrastructure/`/`presentation/` split, no
`createApp`/`AppType` contract and no zod. The Tetris WebSocket protocol is
validated by hand in `src/shared/tetrisProtocol.ts`, and the server's import graph
is the Hono app plus that shared module.

## Dependency direction

- Features import their own files relatively; another feature or the shell reaches
  a feature only through `src/features/<slug>/index.ts` (ADR-0002).
- The shell imports `src/components/`, `src/lib/`, `src/data/` and the feature
  registry; it never imports a feature's internals.
- Client code may import `src/shared/` and `src/data/`; server code may import
  `src/shared/`; `src/shared/` imports neither side.
- The Vite config and build plugins read `src/data/projects.ts` and
  `src/lib/siteMetadata.ts` to emit documents, so those two stay alias-free or
  use only relative imports the config can resolve.
- ADR-0001 records the router and its prefix route; ADR-0002 records the feature
  boundary; ADR-0003 records the two levels of visual identity.

## Data flow and server/client split

The project list is static: `src/data/projects.ts` feeds the client directly and
feeds the Vite build, which emits one HTML document per old project
(`dist/projects/<slug>/index.html`) and rewrites the apex document with the site
metadata. The server's static route serves the built assets, thumbnails and those
documents, hands a deep `/projects/<slug>/*` path its project's document, and
falls back to `dist/index.html` for everything else so the client router can
resolve the path.

At runtime the only network paths are `GET /api/health` and the Tetris WebSocket
at `/ws/tetris`. The browser's `roomSession` opens the socket, sends and receives
JSON frames parsed by `src/shared/tetrisProtocol.ts`, and keeps its own game
state locally. The server's route validates each frame, and `room.ts` holds rooms
in memory and relays each player's snapshot to the other seat; the server never
runs a game or persists a room. In development, Vite serves the client and
proxies `/api` and `/ws` to the server on port `3001`.

## Test seams

Tests are colocated `*.spec.ts` files run by `bun test`. They exercise:

- pure feature logic in `src/features/*/lib/` (games, boards, decks, timers,
  validation and content helpers);
- routing primitives in `src/lib/router.spec.ts`;
- manifest and registry agreement in `src/data/projects.spec.ts` and
  `src/features/registry.spec.ts`;
- server routes in-process through Hono (`routes/health.spec.ts`,
  `routes/static.spec.ts`) and the config parser (`lib/config.spec.ts`);
- the Tetris room registry as pure functions (`games/tetris/room.spec.ts`) and
  the real endpoint over a real `Bun.serve` and two WebSocket clients
  (`games/tetris/route.spec.ts`);
- the wire parser in `src/shared/tetrisProtocol.spec.ts` and the room session
  over injected timers and sockets (`features/tetris/lib/roomSession.spec.ts`).

Presentational components carry no unit specs; the build's emitted documents and
the shell are expected to be exercised in a browser.

## Decisions

- [ADR-0001](adr/0001-in-house-mini-router.md) — the in-house mini-router.
- [ADR-0002](adr/0002-feature-folders-are-boundaries.md) — feature folders as
  boundaries.
- [ADR-0003](adr/0003-two-levels-of-visual-identity.md) — the two isolated levels
  of visual identity.
