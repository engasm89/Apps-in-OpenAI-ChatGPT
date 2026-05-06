# ChatGPT App Submission Guide (Time Left Continuation)

This guide is scoped to Module 3 and assumes Module 2 verification is complete.

## Preconditions

- Module 2 handoff is available:
  - `demos/module-2/CorrectApp/DEMO2_TIME_LEFT_READY/evidence/handoff.json`
- Tool identity is unchanged:
  - `get_time_remaining`
- App identity is unchanged:
  - Time Left

## 3-step investigation plan

1. Verify continuity evidence from Module 2 handoff.
2. Complete submission-readiness checks for listing quality.
3. Execute review fix and maintenance evidence loop.

## Step 1 - Continuity verification

Confirm these values before any listing action:

- `ready_for_demo3: true`
- known limitation says submission starts in Module 3
- inspector proof references still valid from Module 2

## Step 2 - Submission readiness checks

### Listing metadata

- Name clearly identifies Time Left.
- Description explains day/week/month/year time-remaining value.
- Category and tags are consistent with utility/productivity framing.

### Technical quality

- Endpoint stability and error handling documented.
- Performance claim is explicit and realistic.
- Permissions are minimal and clearly explained.

### Visual package

- Icon and screenshots match Time Left interface.
- Screenshots show live tool output, not static mock text.

## Step 3 - Review and maintenance loop

### Review fix pattern

1. Capture one review issue.
2. Apply one direct fix in listing or manifest text.
3. Record evidence proving issue closure.

### Maintenance pattern

1. Plan one patch update.
2. Deploy and record deployment result.
3. Add release note entry for Module 4 compliance carryover.

## Evidence artifacts used by this module

- `demos/module-2/practical/module-3/evidence/lifecycle.json`
- `demos/module-3/app-submission/manifest.json`
- `demos/module-3/review-workflow/feedback-handler.js`
- `demos/module-3/maintenance-tools/update-manager.js`

## Execution-ready commands

From `demos/module-3`:

```bash
node scripts/run-demo3-evidence.js
node scripts/validate-demo3-continuity.js
```

Expected output artifact:

- `demos/module-3/evidence/lifecycle.json`
- Live recording script: `demos/module-3/RECORDING_GUIDE_DEMO3.html`
