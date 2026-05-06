# Module 4 Demo - Time Left Compliance in Practice

Module 4 is a strict continuation of Module 3 output.
It proves compliance with a visible fail -> fix -> pass loop on the Time Left listing context.

## Terminal objective

Ensure safety, privacy, and compliance evidence for the Time Left app before sustained publication.

## Continuity contract from Module 3

- Carry forward review and maintenance outputs from Module 3.
- Re-check that listing identity and tool identity remain unchanged.
- Treat unresolved risks as mandatory audit targets.

## Required proof sequence

1. **Detect**
   - Run policy/privacy/tracking checks.
   - Show explicit fail state with critical violations.
2. **Remediate**
   - Remove prohibited tracking behavior.
   - Enable explicit consent and clear disclosure.
3. **Verify**
   - Re-run checks.
   - Show pass state with critical violations removed.

## Active files that drive this module

- `FINAL.html` - objective evidence script
- `compliance-tools/compliance-checker.js` - audit scoring and fail/pass output
- `privacy-implementations/consent-manager.js` - consent controls and audit trail
- `security-examples/security-implementations.js` - security posture checks
- `templates/privacy-policy-generator.js` - privacy policy content generation
- `templates/terms-generator.js` - terms generation

## Execution-ready commands

From `demos/module-4`:

```bash
node scripts/run-demo4-compliance.js
node scripts/validate-demo4-continuity.js
```

Expected output artifact:

- `demos/module-4/evidence/compliance-report.json`

## Guardrails

- Skipping fail-state evidence invalidates the compliance claim.
- Compliance examples must stay in Time Left context.
- Module 4 should not re-argue Module 3 listing lifecycle basics.

## Pass criteria

- Fail-state evidence is visible.
- Remediation action is explicit.
- Pass-state evidence is shown on the same workflow.
