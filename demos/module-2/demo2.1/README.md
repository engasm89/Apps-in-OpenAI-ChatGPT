# Demo 2.1 - Todo MCP Quick Demo

This folder is a focused Module 2.1 demo bundle for a 5-8 minute recording.

It proves:
- Local app run (backend + frontend)
- MCP tool capability surface
- `window.openai` integration cue in widget UI
- One live request with structured output
- Inspector request/response evidence
- Module 3 handoff boundary

## Structure

```txt
demo2.1/
  backend/
    package.json
    server.js
  frontend/
    app.html
    widget.html
  scripts/
    start-demo.sh
    verify-demo.sh
  evidence/
    handoff.json
    tool-trace.json (generated)
    verification.json (generated)
  SPEAKER_SCRIPT.md
  INSPECTOR_STEPS.md
```

## Quick Start

From `demos/module-2/demo2.1`:

```bash
./scripts/start-demo.sh
```

Open:
- `http://localhost:8788/app.html`

Run verification:

```bash
./scripts/verify-demo.sh
```

## Backend tool surface

Minimum tools:
- `add_todo(title)`
- `list_todos(filter?)`
- `complete_todo(id)`
- `delete_todo(id)`

Local API tool route:
- `POST /api/tools/:name`

Health route:
- `GET /health`

## MCP note

The MCP server is implemented with the official SDK over stdio transport.
Inspector verification steps are documented in `INSPECTOR_STEPS.md`.

## Recording order

1. Run `start-demo.sh`
2. Show `frontend/app.html`
3. Make one live Todo request in widget
4. Run `verify-demo.sh`
5. Show `evidence/tool-trace.json` and `evidence/verification.json`
6. Run Inspector steps
7. End with `evidence/handoff.json` boundary statement

## Explicit boundary statement

Module 2.1 ends at build + test + verification readiness.
Submission/review lifecycle belongs to Module 3.
