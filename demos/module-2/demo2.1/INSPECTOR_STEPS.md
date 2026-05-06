# Demo 2.1 MCP Inspector Steps

Use these steps to provide explicit MCP proof after the live UI request.

## 1) Open Inspector
From `demos/module-2/demo2.1/backend`:

```bash
npx @modelcontextprotocol/inspector@latest
```

In Inspector UI:
- Transport: `stdio`
- Command: `node`
- Args: `server.js`
- Working directory: `demos/module-2/demo2.1/backend`

## 2) List tools
Use Inspector **List Tools** action.
Expected:
- `add_todo`
- `list_todos`
- `complete_todo`
- `delete_todo`

## 3) Call one tool
Run:
- Tool: `add_todo`
- Arguments:
```json
{ "title": "Inspector proof todo" }
```

Then run:
- Tool: `list_todos`
- Arguments:
```json
{ "filter": "all" }
```

## 4) Read evidence aloud
Read one request line and one response line from Inspector, for example:
- request line: `name: "add_todo"`
- response line: `"ok": true`

This satisfies the explicit verifier requirement for one request/response evidence pair.
