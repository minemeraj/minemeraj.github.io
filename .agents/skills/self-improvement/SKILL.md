---
name: self-improvement
description: Capture failures, corrections, and validated wins as bounded redacted learnings, then promote only proven behavior changes into one durable project owner. Use after a failed command, user correction, repeated workflow issue, or explicit self-improvement request.
---

# Self-Improvement

Turn evidence from completed work into a small, auditable behavior change. The
default outcome is a candidate or no change, not an automatic rewrite of skills
or repository rules.

## When to Use

- A command, build, test, or integration failed in a way that may recur.
- The user corrected an assumption, requirement, or workflow.
- The same workaround or issue appeared more than once.
- A focused check proved a reusable improvement.
- The user asks to review or consolidate learnings.

Do not use this for routine session summaries, raw transcript storage,
speculation without evidence, or facts that belong directly in project docs.

## Storage

Project-local logs live in `.learnings/`:

| File | Use |
| --- | --- |
| `.learnings/ERRORS.md` | Failed commands, build errors, integration failures |
| `.learnings/LEARNINGS.md` | Corrections, knowledge gaps, best practices |
| `.learnings/FEATURE_REQUESTS.md` | Missing capabilities proven by actual work |

Initialize a missing file with its heading before appending. Use IDs like
`ERR-YYYYMMDD-001`, `LRN-YYYYMMDD-001`, or `FEAT-YYYYMMDD-001`.

Keep each entry short and redacted:

```markdown
## [LRN-YYYYMMDD-001] Short title

- **Status**: candidate
- **Category**: correction | insight | knowledge_gap | best_practice
- **Area**: config | build | frontend | backend | infra | docs | tests
- **Pattern-Key**: area.symptom
- **First-Seen**: YYYY-MM-DD
- **Last-Seen**: YYYY-MM-DD
- **Recurrence-Count**: 1
- **Summary**: Future behavior or reusable lesson in one or two sentences.
- **Evidence**: Redacted observation, command, or failure.
- **Owner**: Candidate durable file or `unknown`.
- **Proof**: Smallest check that should pass after the change, or `unknown`.
```

Never store credentials, tokens, private keys, full transcripts, customer data,
or unredacted environment values. Prefer short summaries over raw command output.

## Loop

1. **Capture** the signal immediately after the event. Logging is not proof.
2. **Triage** reusability: is there future behavior, a narrow owner, and a
   realistic check? If not, record `no-delta` or `rejected` in the entry.
3. **Check recurrence** first with `Pattern-Key` or keyword search. Increment
   `Recurrence-Count` only for a new occurrence of the same scoped claim.
4. **Validate** with the smallest representative proof: a focused test,
   `pnpm check`, `pnpm build`, a local HTTP check, or a live curl check.
   Record the exact command/result and date. An unrun proof remains `candidate`.
5. **Decide** one state: `candidate`, `validated`, `applied`, `rejected`,
   `superseded`, `no-delta`, or `open-question`.
6. **Apply only when authorized and proven.** Change one named durable owner and
   record the file plus commit/change reference. Do not silently rewrite skills,
   repository rules, or external systems as a side effect of capture.
7. **Prove the loop** by rerunning the representative task after applying. If
   behavior did not improve, revert or reject the entry.

## Promotion Targets

| Lesson kind | Durable owner |
| --- | --- |
| Repeatable failure that can be enforced | Script, test, schema, or CI check |
| Reusable agent judgment or workflow | One owning skill file |
| Project-wide operating rule | `AGENTS.md` or project docs |
| Stable project fact | `README.md` or relevant docs |
| Volatile version/API/runtime fact | Do not memorize; record the check command and current source |

For this project, common proofs are:

```bash
pnpm check
pnpm build
SITE_URL=https://minemeraj.github.io SITE_BASE_PATH=/ pnpm build
```

Never commit or deploy automatically from this skill without explicit user
authorization for that action.

## Reuse and Maintenance

Before relying on an old learning, read only entries relevant to the current
task. Revalidate by cause, not age alone:

- `reality`: inspect the current source or environment.
- `decision`: find a superseding decision with the same scope.
- `dependency`: check the current version/config and run a representative check.
- `relevance`: confirm the lesson still applies to the task.

When a source, decision, dependency, or task changes, record a dated review note.
Keep history; do not delete old entries just because they are old.

## Daemon / Hook Status

No daemon, timer, hook, or auto-commit loop is enabled. A future daemon should:

1. Read unresolved entries and due revalidations from `.learnings/`.
2. Run only the named proof command in a bounded environment without secrets.
3. Create a candidate or draft change for review; never push, deploy, or edit
   skill files autonomously without explicit approval.

Until that exists, capture and promotion remain manual or session-driven.

## Attribution

Adapted from the standalone capture/validation ideas in
`pskoett/self-improving-agent` (ClawHub) and `zhaono1/agent-playbook`
self-improving-agent, with project-local storage and no external CLI dependency.
