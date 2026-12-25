# Agent workflow

How agents size, grill, implement, review, and push work in this repository. These rules
override skill defaults where the two conflict — including the
`implement → commit → code-review` order of `/implement` and `/implement-spec`.

Mission, verify commands, and definition of done: `AGENTS.md`.
Git and GitHub conventions: `docs/vcs.md`.

## 1. Size first

Size is uncertainty and blast radius, not how impressive the feature sounds.

| Size | When | Process |
|------|------|---------|
| **S** | local, low uncertainty, obvious touch surface | implement directly, light review |
| **M** | bounded feature, one or two seams, edges mostly known | short grill, at most three tickets |
| **L** | uncertainty on the request: several surfaces, unclear success, interacting behaviours | full grill in two passes, then a spec and tracer-bullet tickets |
| **XL** | L, or a codebase too dense to hold in one pass | as L, after an explore pass, in thinner slices |

### Raise the size on evidence

- touches a surface declared in this project's surface profile → at least **M**, and §2
  applies;
- touches three or more modules or packages, or a domain boundary named in `AGENTS.md` →
  at least **L**;
- more than one app in a monorepo → at least **L**, unless the change is one file;
- after a short explore the seams and the acceptance checks still cannot be named → at
  least **L**.

Do not run `to-spec` → `to-tickets` on **S**, nor on most **M**. More than three tickets
on work sized **S** or **M** means the size was wrong: re-size, and check whether the
grill went technical too early.

### XL

- A foggy XL, whose destination is not visible yet: `wayfinder` maps the decision
  tickets first. A dense but clearly specified XL goes `to-spec` → `to-tickets` after the
  explore pass.
- Slices stay end-to-end outcomes, narrow enough to finish cold in one session.
- Non-regression is explicit per ticket: name the behaviours or tests that must stay
  green.
- A fresh context per ticket, with the issue and the previous commit as pointers.

## 2. Declared surfaces

The surface profile is `docs/frontend.md`, listing what is always true of visible work:
viewports, ergonomics, copy, accessibility.

A ticket that touches a declared surface lists the profile's checks as **acceptance
criteria**, with the evidence that proves them: a browser check at the named viewports, a
test through the real seam. A ticket that touches no declared surface has no surface step.

A declared rule that is not an acceptance criterion is a rule nobody checks.

## 3. Grill depth

- **S** — no grill, or two or three questions.
- **M** — usage and observable outcomes first; technical edges second.
- **L** — two passes: product, surfaces and success criteria, then mechanisms,
  invariants and non-regression.
- **XL** — the two passes of **L**, after the explore pass.

## 4. Implement order

1. Implement, with `tdd` at the agreed seams.
2. Verify: the commands in `AGENTS.md`.
3. `code-review` (Standards + Spec) on the work, before it is pushed.
4. Fix the findings.
5. Push, then open or update the pull request (`docs/vcs.md`).

An agent does not treat the first push as the moment the work becomes reviewable. The
first serious review happens locally. The merge stays human.

## 5. Review comments

This section applies when a human asks for review comments to be worked, not on the
agent's own initiative.

- A real defect → fix it, with a test that fails first.
- An undocumented preference — style, naming, structure the project standards do not
  cover → decline in one line, citing the standard, and do not argue.
- Something lint, format or types already enforce → decline in one line.
- No fix of a fix of a fix without a new failing test.

"The reviewer has nothing left to say" is never a definition of done. Done is in
`AGENTS.md`.

## 6. Tickets and scope

- One ticket is one verifiable end-to-end outcome, not a horizontal layer.
- Prefer vertical tracer bullets.
- One pull request carries one subject.
- A question missing from the grill, found mid-implement: stop, record it, update the
  ticket or open a follow-up. No silent scope expansion in the same pull request.

## 7. Relation to other project docs

| Concern | Where |
|---------|--------|
| mission, stack, verify, definition of done | `AGENTS.md` |
| branches, commits, pull requests, labels, milestones | `docs/vcs.md` |
| coding standards | `CODING_STANDARDS.md` |
| visible surface | `docs/frontend.md` |
| vocabulary and language | `GLOSSARY.md` |
| this file | sizing, grill depth, implement order, review triage |

Where a skill's default sequence conflicts with this file, this file wins.

## 8. Instruments

The skills this project uses, and the artifacts they write:

| Step | Instrument | Artifact |
|------|------------|----------|
| Frame | `ce-ideate`, `ce-brainstorm` | `docs/ideation/` from `ce-ideate` |
| Research | `research` | `docs/research/` |
| Frame an XL effort | `wayfinder` | a short map issue |
| Shape | `grill-with-docs` (`grilling` when absent) | `GLOSSARY.md`, `docs/adr/` |
| Specify | `to-spec` | a GitHub issue |
| Split | `to-tickets` | GitHub issues |
| Build | `implement` | the diff |
| Review | `code-review` (`ce-code-review` when absent) | findings |
| Bank | `ce-compound` | `docs/solutions/` |
| Ship | `gh pr merge` plus the deployment runbook | the merged pull request |

`to-spec` and `to-tickets` write no file; `code-review` leaves no artifact.
`ce-ideate` and `ce-compound` are kept for when a stuck session needs them, not as the default.
