# Frontend

The surface profile for the showroom's visible work: what is always true of the look and of
screens. A ticket touching a visible surface carries this profile's checks as acceptance
criteria (see `WORKFLOW.md` §2).

## When look is decided

- Journey, wording, who does what: decided in the grill, before any code.
- Layout, density, variants you have to _see_: a prototype first, the verdict folded into the
  ticket.
- Implementation does not invent a look, a theme, or a new screen structure.

## Two levels of visual identity

The **Shell** — layout, list page, cards, `BackToList` — carries the Hub's own identity: zinc
surfaces with a single amber accent. Each old project re-implements the look of its era as an
**Era identity**. The two levels never mix: the shell's tokens do not enter a feature, and a
feature reads only its own tokens in its own scope, beyond the global `globals.css` reset
(reasoning: `docs/adr/0003`).

## Per-feature palette

A modernized project's look is recorded in `src/features/<slug>/palette.md`: each original
colour, the archived file it was read from (e.g.
`~/archived/webdev/oldProjects/snakeJs/public/css/app.css`), and the nearest Tailwind default
palette entry it maps to.
Canvas, SVG and inline styles carry that entry's hex, tagged `// Tailwind <name>`.
`home` is the shell's own page, so it is the one feature whose palette is the shell's.

## Colour

A feature's palette anchors on the Tailwind defaults: the nearest default entry to the original,
so every colour written in a class names one (a bespoke value in a class string is a lint
error).
Black is `neutral-900` and white is `neutral-50`, or the nearest non-pure neighbour.

## Copy

Visible UI strings are French; identifiers and comments stay English. The full rule lives in
`GLOSSARY.md` (`## Language`).

## Accessibility and contrast

Shell text holds WCAG AA for normal text and AAA for primary text on the shell background — the
contrast table in the archived `brainstorm-visual-identity.md`.
A feature's interior is exempt, preserving its era's choices.
