# Module 3 Demo - Time Left Listing Lifecycle

Module 3 starts where Module 2 ended: the Time Left app is already built, testable, and protocol-verified.
This module proves listing lifecycle execution, not core implementation.

## Terminal objective

Publish, review, and maintain the Time Left app listing with objective evidence.

## Continuity contract from Module 2

- Carry forward `ready_for_demo3` and proof anchors from:
  - `demos/module-2/CorrectApp/DEMO2_TIME_LEFT_READY/evidence/handoff.json`
- Keep the same app/tool lineage:
  - App: Time Left
  - Tool: `get_time_remaining`
- Preserve boundary statement:
  - Module 2 = build + verify readiness
  - Module 3 = submission + review + maintenance lifecycle

## Module 3 proof loop

1. **Submission readiness**
   - Listing metadata, visuals, reliability notes complete.
2. **Review workflow**
   - One realistic review issue, one fix, explicit status transition.
3. **Maintenance workflow**
   - One shipped update with version/change evidence.

## Transcript-derived sequence used here

Derived and normalized from `demos/transcript.json` / `demos/transcript.txt`:

1. Confirm server/tool/resource continuity.
2. Validate live and inspector-level behavior already exists.
3. Move to listing setup and review workflow.
4. Iterate with a maintenance update and logged outcome.

Canonical mapping doc:
- `demos/module-3-4-transcript-sequence.md`

## Active files that drive this module

- `FINAL.html` - recording-facing objective and pass criteria
- `app-submission/manifest.json` - listing identity and metadata
- `app-submission/server.js` - validation/review/update evidence endpoints
- `review-workflow/feedback-handler.js` - review triage and fix flow
- `maintenance-tools/update-manager.js` - update planning and deployment flow
- `setup/submission-guide.md` - concise runbook
- `platform-integration/real-platform-guide.md` - live platform walk-through

## Quick run

```bash
cd demos/module-3/app-submission
npm install
npm start
```

## Pass criteria

- No identity drift (no conflicting app narrative).
- Review fix evidence is explicit and reproducible.
- Maintenance update shows planned -> deployed with version output.
