# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues in `TituxMetal/lgdweb-hub`. Use the `gh`
CLI for all operations.

## Conventions

- **Create an issue**: `gh issue create --title "..." --body "..." --label "<work type>" --assignee @me`. Use a heredoc for multi-line bodies.
- **Read an issue**: `gh issue view <number> --comments`, filtering comments by `jq` and also fetching labels.
- **List issues**: `gh issue list --state open --json number,title,body,labels,comments --jq '[.[] | {number, title, body, labels: [.labels[].name], comments: [.comments[].body]}]'` with appropriate `--label` and `--state` filters.
- **Comment on an issue**: `gh issue comment <number> --body "..."`
- **Apply / remove labels**: `gh issue edit <number> --add-label "..."` / `--remove-label "..."`
- **Assign**: `gh issue create` and `gh pr create` always pass `--assignee @me`; nothing is left unassigned.
- **Close**: `gh issue close <number> --comment "..."`

Infer the repo from `git remote -v`; `gh` does this automatically when run inside a clone.

## Labels

Three families, created in the repository:

- **Category**: `bug`, `enhancement`. Applied by the triage skill.
- **Work type**: `feature`, `bug`, `refactor`, `docs`, `chore`, `deploy`. Apply exactly one at issue creation.
- **State**: the five roles in `triage-labels.md`.

Create them with:

```sh
gh label create "enhancement" --description "New feature or improvement"
gh label create "bug" --description "Something broken"
gh label create "feature" --description "New behaviour"
gh label create "refactor" --description "Same behaviour, better shape"
gh label create "docs" --description "Documentation"
gh label create "chore" --description "Maintenance, dependencies"
gh label create "deploy" --description "Delivery, CI, infrastructure"

gh label create "needs-triage" --description "Maintainer needs to evaluate"
gh label create "needs-info" --description "Waiting on the reporter"
gh label create "ready-for-agent" --description "Fully specified, ready for an agent"
gh label create "ready-for-human" --description "Needs a human"
gh label create "wontfix" --description "Will not be actioned"
```

The labels exist before the first issue is created; `gh issue create --label` fails on an
unknown label.

## Milestones

A GitHub milestone carries the workflow unit's slug and groups its issues and pull requests.
It replaces `docs/agents/workflow/<slug>.md`. Create it once per unit, in the GitHub UI under
**Issues → Milestones**, or with:

```sh
gh api repos/:owner/:repo/milestones -f title="<slug>"
```

Assign an issue to it with `gh issue edit <number> --milestone "<slug>"`.

## Pull requests as a triage surface

**PRs as a request surface: yes.**

In this repo a PR carries a ticket's implementation, and the ticket branch's PR is where the
work is judged before the human rebase-merges it — so a PR is in the triage queue and gets the
same labels and states as an issue. Use the `gh pr` equivalents:

- **Read a PR**: `gh pr view <number> --comments` and `gh pr diff <number>` for the diff.
- **List external PRs for triage**: `gh pr list --state open --json number,title,body,labels,author,authorAssociation,comments` then keep only `authorAssociation` of `CONTRIBUTOR`, `FIRST_TIME_CONTRIBUTOR`, or `NONE` (drop `OWNER`/`MEMBER`/`COLLABORATOR`).
- **Comment / label / close**: `gh pr comment`, `gh pr edit --add-label`/`--remove-label`, `gh pr close`.

GitHub shares one number space across issues and PRs, so a bare `#42` may be either: resolve with `gh pr view 42` and fall back to `gh issue view 42`.

## When a skill says "publish to the issue tracker"

Create a GitHub issue.

## When a skill says "fetch the relevant ticket"

Run `gh issue view <number> --comments`.

## Wayfinding operations

Used by `/wayfinder`. The **map** is a single issue with **child** issues as tickets.

- **Map**: a single issue labelled `wayfinder:map`, holding the Notes / Decisions-so-far / Fog body. `gh issue create --label wayfinder:map`.
- **Child ticket**: an issue linked to the map as a GitHub sub-issue (`gh api` on the sub-issues endpoint). Where sub-issues aren't enabled, add the child to a task list in the map body and put `Part of #<map>` at the top of the child body. Labels: `wayfinder:<type>` (`research`/`prototype`/`grilling`/`task`). Once claimed, the ticket is assigned to the driving dev.
- **Blocking**: GitHub's **native issue dependencies**, the canonical, UI-visible representation. Add an edge with `gh api --method POST repos/<owner>/<repo>/issues/<child>/dependencies/blocked_by -F issue_id=<blocker-db-id>`, where `<blocker-db-id>` is the blocker's numeric **database id** (`gh api repos/<owner>/<repo>/issues/<n> --jq .id`, _not_ the `#number` or `node_id`). GitHub reports `issue_dependencies_summary.blocked_by` (open blockers only, the live gate). Where dependencies aren't available, fall back to a `Blocked by: #<n>, #<n>` line at the top of the child body. A ticket is unblocked when every blocker is closed.
