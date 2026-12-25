# lgdweb-hub

The showroom of the author's old learning projects, served at `hub.lgdweb.fr`, and the first
piece of the Hub — the skills section and the navigation toward the blog and the journal come
later, in their own design.

## Language

All agent-authored text — commit subjects and bodies, PR titles, descriptions and bodies, issue
titles and comments, review replies, code identifiers — is English, using `GLOSSARY.md`
vocabulary; French is reserved for visible UI strings and conversation. The `_Avoid_` lists
constrain identifiers and agent-authored English only — they do not govern visible UI strings,
where a French word listed as `_Avoid_` may still be the correct copy.

## The showroom

**Hub**:
The whole `lgdweb.fr` ecosystem — hub + journal + blog — which together are the author's
portfolio. The **Showroom** is its first concrete piece.
_Avoid_: site, portfolio, ecosystem

**Showroom**:
The landing page served at `hub.lgdweb.fr`, listing the old and recent projects and letting a
visitor enter each one; the apex `lgdweb.fr` and `www` redirect to it.
_Avoid_: gallery, index, catalogue, list page

**Old project**:
A project from the learning years, modernized in place and served at `/projects/<slug>` inside
this codebase, its source of truth for colour and behaviour being the archived **Source
project**.
_Avoid_: legacy project, archive project, project

**Recent project**:
A project of the Road to Six initiative, displayed as an external link card that lives on its
own deployment; the **Showroom** only signals its existence and it has no **Feature**.
_Avoid_: new project, side project, project

**Source project**:
The original code of an **Old project**, kept read-only in the archive or on GitHub and linked
from its card; **Modernization** reads it and never executes it.
_Avoid_: original repo, legacy code, upstream

**Modernization**:
Rewriting an **Old project** in the current canonical stack while preserving its visual look,
gameplay and content — the code is replaced, the identity is not.
_Avoid_: port, migration, rewrite, refactor

**Thumbnail**:
The captured screenshot an **Old project**'s card and social preview carry; a project without
one renders without an image rather than with a substitute, and a **Recent project** never
carries one.

**Slug**:
The short stable identifier a project is addressed by — in its URL, its **Project manifest**
entry, its **Feature** folder and its **Feature registry** key. The same slug names the same
project in all four, and resolves an **Old project** to its one **Feature**.

## The codebase

**Project manifest**:
The single list of projects — each one an **Old project** or a **Recent project** — that belongs
to neither the client nor the server side and describes reality for both. Every other surface
derives from it: the cards, the routes, the emitted documents.
_Avoid_: registry, catalogue, projects file

**Shell**:
The layout, the project list, the cards and the back-to-list control: the Hub's own visual
identity at the top level of the app. It stays ignorant of what any **Feature** contains,
including its routes.
_Avoid_: app, chrome, framework, layout

**Feature**:
All the code for one **Old project** — components, hooks, logic, types — self-contained in its
own folder and exposed through one public entry file. Another feature imports only that entry.
_Avoid_: page, view, module, mini-app, project

**Home**:
The **Shell**'s own page, sitting in a feature folder like the others; it is the one **Feature**
whose palette is the shell's, because it is the shell's page rather than a guest inside it.

**Placeholder**:
What the **Showroom** renders for a **Project manifest** entry whose **Feature** has not landed
yet — the project's title and a notice that it is coming; it is the designed outcome of the two
lists disagreeing in that direction, not an error.

**Feature registry**:
The map from **Slug** to the lazily-loaded **Feature** that renders it — the one line an author
adds when a project lands, and the seam the **Project manifest** is checked against. It holds
no project facts, only the wiring.

**Route map**:
The central declaration of which URLs the app answers and what each renders; it stays minimal
and feature-agnostic, a project's internal paths belonging to the **Feature** mounted at its
prefix.

**Project route**:
The URL branch that mounts a project's **Feature** and matches by prefix, so any path under it
reaches that project; the remainder past the prefix belongs to the feature and addresses its
own sub-routes.

## Visual identity

**Shell identity**:
The one look the **Shell** wears — its surfaces and its single accent — carried by the shell
and by no **Feature** interior; its contrast minimums apply here.

**Era identity**:
The look a modernized **Feature** re-implements from its **Source project**, since
**Modernization** replaces the code and not the identity. A feature reads only its own colours,
and its interior is exempt from the shell's contrast minimums.

**Palette record**:
The per-feature file listing each original colour, the archived file it was read from, and the
current colour it maps to — the evidence an **Era identity** was reproduced rather than
invented.

## Realtime

The vocabulary of the one feature that carries a server-held session; it is unrelated to the
showroom's own vocabulary and appears only where a project's gameplay spans two browsers.

**Room**:
A code and a fixed, small number of **Seats**, held in server memory and nowhere else. A room
holds no game rules and decides nothing; a server restart loses every room.

**Seat**:
A player's place in a **Room**, scoped to one identity rather than one connection. It is
released when its occupant leaves and held briefly after a connection drops so a refresh or a
quick reconnect reclaims it; a room with no **Seats** left is gone.

**Seat token**:
A **Seat**'s proof of ownership, known to its holder alone; a claim without the matching proof
is refused, which is what lets a reconnect after a reload work without letting anyone take over
an occupied seat.

**Peer**:
The other player in a **Room**, as seen from one **Seat**. What one player sends is their own
board as they compute it; the other draws that, and neither derives a game from the other's
board.

**Snapshot**:
One player's board relayed as it stands, already complete as the **Peer** will draw it; the
sender computes it, the server only carries it, and it is never authoritative game state.

**Peer status**:
What a player reports their own game as doing — reported, never inferred; the other **Seat**
learns it only because it was sent.

**Refusal**:
A structured rejection of a request the **Room** will not serve, carrying a code naming why;
it is an answer, never a dropped connection or a thrown error.

**Recovery action**:
What a refused player can do about it — ask for a fresh **Room**, or play alone — told with the
refusal code rather than beside it.
