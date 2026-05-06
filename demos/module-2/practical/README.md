# Practical Demo Workspace (Modules 1-4)

This workspace provides runnable implementations for demo delivery with real artifacts, not static proof text.

## Structure

- `module-1/` discovery and interaction practical flow
- `module-2/` real build + backend/frontend verify flow
- `module-3/` submission/review/maintenance practical flow
- `module-4/` compliance fail/fix/pass practical flow
- `scripts/` helper scripts to run and verify all modules

## End-to-End Run

From this directory:

1. Execute all practical flows and generate artifacts:
   - `bash scripts/run-all.sh`
2. Verify artifacts and required pass conditions:
   - `bash scripts/verify-all.sh`

## Frontend Views (for live demo screen share)

Serve this folder:

- `python3 -m http.server 8088`

Open these pages:

- Module 1 interaction UI: `http://localhost:8088/module-1/frontend/index.html`
- Module 2 real backend-calling UI: `http://localhost:8088/module-2/frontend/index.html`
- Module 3 lifecycle dashboard: `http://localhost:8088/module-3/frontend/index.html`
- Module 4 compliance dashboard: `http://localhost:8088/module-4/frontend/index.html`

Note:
- Module 2 frontend expects backend at `http://localhost:3102`.
- Start backend via `bash scripts/run-all.sh` (it starts/stops for verification) or run `node module-2/backend/server.js` manually for interactive usage.

## Evidence Artifacts (machine-readable)

- `module-1/evidence/module1-events.json`
- `module-2/evidence/tool-trace.json`
- `module-2/evidence/verification.json`
- `module-2/evidence/handoff.json`
- `module-3/evidence/lifecycle.json`
- `module-4/evidence/compliance-report.json`

These artifacts are the proof outputs for the practical demos.
