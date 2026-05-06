# CorrectApp Module 2 Objective Inventory

This inventory maps Module 2 proof requirements to concrete files in `CorrectApp/time-left-chatgpt-app-master`.

## Objective coverage map

1. **Web component / iframe UI proof**
   - `web/widget.html`
   - `web/preview.html`
   - Why this proves it: `widget.html` is the iframe-rendered component and `preview.html` shows local embedding and rendering flow.

2. **MCP server capabilities and request handling**
   - `server/main.py`
   - Why this proves it: tool/resource registration and handler functions exist for `get_time_remaining`, including response construction.

3. **`window.openai` integration path**
   - `web/widget.html`
   - `web/preview.html`
   - Why this proves it: `widget.html` reads runtime globals (`toolOutput`, `theme`) and `preview.html` mocks ChatGPT runtime for local test visibility.

4. **Local run/debug and Inspector verification**
   - `README.md`
   - `server/main.py`
   - Why this proves it: run commands and Inspector command are documented in `README.md`; server exposes `/mcp` transport via the FastMCP app in `server/main.py`.

## Key demo narrative file anchors

- App overview and run instructions: `README.md`
- MCP implementation: `server/main.py`
- UI and runtime bridge: `web/widget.html`
- Local widget fallback: `web/preview.html`

## Notes for speaker assets

- Keep Module 2 boundary explicit: build + test + verify only.
- End with handoff statement that submission/review lifecycle is Module 3.
