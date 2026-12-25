# Deployment

The showroom runs as one Arcane stack on a VPS, behind Nginx Proxy Manager (NPM).
A single HTTPS hostname terminates TLS at NPM and reaches the one container, which
serves the interface, the API and the Tetris WebSocket itself. There is no
database and no volume: the only server-held state is the in-memory Tetris rooms,
so a restart or a redeploy loses every open room and nothing else.

This runbook covers the first deploy, the update and the rollback. It assumes no
knowledge of the source.

## Prerequisites

These must already exist on the server. The stack attaches to them and never
creates them.

- Docker with Arcane, running the other stacks.
- The external Docker networks `reverse-proxy-nw` and `default-nw`.
- NPM attached to `reverse-proxy-nw`.
- Nothing to authenticate: the image is public on the GitHub Container Registry,
  and stays public, so the stack pulls it anonymously.

The image is published by CI: every push to `main` builds
`ghcr.io/tituxmetal/lgdweb-hub` under a `sha-<hash>` tag, and the commit that is
newest on `main` also tags it `prod` and `latest`.

## First deploy

1. In Arcane, create a stack and paste the contents of `docker/compose.yaml`.
2. Check the runtime settings the image expects are in place:

   | Variable | Value | Meaning |
   | --- | --- | --- |
   | `NODE_ENV` | `production` | Production mode. |
   | `HOST` | `0.0.0.0` | Listen on every interface so the container is reachable on the stack networks. |
   | `PORT` | `3000` | The fixed port the container listens on. |

3. Deploy the stack.

## The NPM host

Create one Proxy Host for `hub.lgdweb.fr`, forwarding to the stack:

- Domain Names: `hub.lgdweb.fr`.
- Scheme: `http`, Forward Hostname: `lgdweb-hub`, Forward Port: `3000`.
- Enable Websockets Support — the Tetris endpoint is `/ws/tetris`, and the room
  cannot open without it.
- Enable Force SSL and attach a TLS certificate for `hub.lgdweb.fr`.

Port `3000` is the fixed port the container listens on. No host port is published,
and NPM reaches the container by name on `reverse-proxy-nw`.

## DNS

The `lgdweb.fr` zone lives at Infomaniak. The showroom is addressed at
`hub.lgdweb.fr`:

- `hub` carries an `A` record pointing at the VPS.
- The apex `lgdweb.fr` and `www.lgdweb.fr` redirect to `hub.lgdweb.fr`.
- Leave `MX` and `SPF` alone: mail stays at Infomaniak.

## Verify the deployment

Run these against `https://hub.lgdweb.fr` after the stack is up:

- [ ] `/api/health` answers `200` with `{"status":"ok"}`.
- [ ] `/` answers `200` and shows the project list.
- [ ] `/projects/snake` answers `200` with the Snake feature.
- [ ] `/projects/chess/story/01-introduction/chapter/01-what-is-chess` answers
      `200` with the Chess project's document, not the apex page.
- [ ] `/thumbnails/snake.webp` answers `200` with an image.
- [ ] `/projects/does-not-exist` answers `200` with the SPA shell and its
      not-found state.
- [ ] In `/projects/tetris`, open a room, copy its link, open it in a second tab,
      and check that each player's board reaches the other through `/ws/tetris`.
- [ ] A shared project link unfurls with the project's title and, when it has one,
      its thumbnail.

## Update

1. Push to `main`. CI builds and publishes the new `sha-<hash>` image; `prod`
   and `latest` belong to the commit that is newest on `main`.
2. Wait for that commit's **Build and push image** run to finish successfully.
   Starting the redeploy while the run is still going pulls the previous image and
   keeps the previous commit serving.
3. In Arcane, open the stack and redeploy it **with the image re-pull** — Arcane's
   _Re-pull image and redeploy_. A plain redeploy reuses the `prod` image already
   on the host and keeps the previous commit serving.

A redeploy restarts the container, so every open Tetris room is lost. Nothing else
is stored, and there is no migration to run.

A manual workflow dispatch from a branch other than `main` publishes that branch's
and `sha-<hash>` tags as a preview alone; it never moves `prod` or `latest`.

You can pin a release by editing the `image:` line to the `sha-<hash>` tag from
the CI run that built it; that is also how you tell two builds apart.

## Roll back

Re-pin the previous `sha-<hash>` tag on the `image:` line in the stack and redeploy
with the image re-pull. The container starts on the previous code; open rooms are
gone with the old process either way.
