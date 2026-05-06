# Run and Verify Guide (Module 2)

This guide verifies local runtime, MCP tool availability, widget rendering path, and Inspector proof.

## 1) Start server

From `../time-left-chatgpt-app-master`:

```bash
uv sync
uv run python server/main.py
```

If `uv` is unavailable:

```bash
python3 -m pip install -r server/requirements.txt
python3 server/main.py
```

Expected:
- Uvicorn starts on `http://localhost:8000`
- MCP endpoint available at `http://localhost:8000/mcp`

If it fails:
- ensure `uv` is installed
- ensure port 8000 is free

## 2) Health and endpoint sanity

In another terminal:

```bash
curl -i http://localhost:8000/
```

Expected:
- HTTP response (status code and body) showing server is reachable

## 3) Local widget preview

Open:
- `../time-left-chatgpt-app-master/web/preview.html`

Expected:
- progress bars render for day/week/month/year
- theme toggle updates widget appearance
- JSON preview is visible

## 4) MCP Inspector verification

Run:

```bash
npx @modelcontextprotocol/inspector@latest --server-url http://localhost:8000/mcp --transport http
```

If npm prints deprecation warnings during Inspector startup, continue unless the process exits with an error.

In Inspector:
1. List tools
2. Confirm `get_time_remaining`
3. Call tool `get_time_remaining` with empty input

Expected:
- one request line visible for `get_time_remaining`
- one response line with time payload fields (day/week/month/year)

## 5) Objective proof checklist

- [ ] MCP tool list includes `get_time_remaining`
- [ ] Handler returns `structuredContent`
- [ ] Widget reads `window.openai.toolOutput`
- [ ] Local preview renders data
- [ ] Inspector call returns valid payload

## 6) Boundary close

Use this close line:

Module 2 ends at build and verification readiness. Module 3 begins submission and review lifecycle.
