# Domain docs

How the engineering skills consume this repo's domain documentation.

**Layout: single-context.**

## Before exploring, read these

- **`GLOSSARY.md`** at the repo root — the product's vocabulary and language rule.
- **`docs/adr/`**: read the ADRs that touch the area you're about to work in.

If any of these files don't exist, **proceed silently**. Don't flag their absence; don't
suggest creating them upfront. `domain-modeling` creates them lazily when terms or decisions
actually get resolved.

## File structure

```text
/
├── GLOSSARY.md
├── docs/adr/
│   ├── 0001-…
│   └── 0002-…
└── src/
```

## Use the glossary's vocabulary

When your output names a domain concept (in an issue title, a refactor proposal, a hypothesis, a
test name), use the term as defined in `GLOSSARY.md`. Don't drift to synonyms the glossary
explicitly avoids.

If the concept you need isn't in the glossary yet, that's a signal: either you're inventing
language the project doesn't use (reconsider) or there's a real gap (note it for
`domain-modeling`).

## Flag ADR conflicts

If your output contradicts an existing ADR, surface it explicitly rather than silently
overriding it:

> _Contradicts ADR-0003 (two levels of visual identity), but worth reopening because…_
