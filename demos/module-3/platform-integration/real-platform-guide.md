# Real Platform Integration Guide (Module 3 / Time Left)

This guide is the live-platform companion for Module 3 and continues directly from Module 2 handoff.

## Live prerequisites

- Time Left app is already verified in Module 2.
- You have developer access enabled.
- You are presenting listing lifecycle, not re-implementing the app.

## Core flow (recording-safe)

1. Open developer dashboard.
2. Start/update Time Left listing draft.
3. Show readiness checks and submit.
4. Show one review feedback item and one fix.
5. Show one maintenance update shipped.

## Listing fields to highlight

- App name and short description stay aligned to Time Left.
- Tool expectation remains `get_time_remaining`.
- Privacy and permissions wording is explicit and minimal.
- Reliability statement maps to observed runtime behavior.

## Review feedback script

Use one concrete issue only, then close the loop:

- Issue: permission wording too broad
- Fix: narrow wording to explicit user-visible purpose
- Evidence: updated manifest text and resubmission readiness

## Maintenance script

- Plan one patch update.
- Deploy and show deployment result.
- Record update note for Module 4 compliance carryover.

## Guardrails

- Do not switch examples to a different app identity.
- Do not skip review state transition evidence.
- Keep the same ordering as `demos/module-3-4-transcript-sequence.md`.

## Execution verification

Use these commands before recording:

```bash
cd demos/module-3
node scripts/run-demo3-evidence.js
node scripts/validate-demo3-continuity.js
```

Recording readout artifact:

- `demos/module-3/evidence/lifecycle.json`
