#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
EVIDENCE_DIR="$ROOT_DIR/evidence"
BACKEND_PORT="${BACKEND_PORT:-8787}"
BASE_URL="http://localhost:${BACKEND_PORT}"

mkdir -p "$EVIDENCE_DIR"

python3 - <<PY
import json
import urllib.request
from pathlib import Path

base = "${BASE_URL}"
evidence_path = Path("${EVIDENCE_DIR}") / "verification.json"

def fetch_json(url, method="GET", payload=None):
    data = None
    headers = {}
    if payload is not None:
        data = json.dumps(payload).encode()
        headers["Content-Type"] = "application/json"
    req = urllib.request.Request(url, data=data, method=method, headers=headers)
    with urllib.request.urlopen(req, timeout=10) as res:
        return json.loads(res.read().decode())

def call_tool(name, args):
    return fetch_json(f"{base}/api/tools/{name}", method="POST", payload={"arguments": args})

health = fetch_json(f"{base}/health")
add_result = call_tool("add_todo", {"title": "Record demo2.1 proof request"})
list_result = call_tool("list_todos", {"filter": "all"})
first_id = list_result["structuredContent"]["data"]["todos"][0]["id"]
complete_result = call_tool("complete_todo", {"id": first_id})

checks = {
    "health_ok": health.get("status") == "healthy",
    "add_ok": bool(add_result.get("structuredContent", {}).get("ok")),
    "list_has_todos": len(list_result.get("structuredContent", {}).get("data", {}).get("todos", [])) >= 1,
    "complete_ok": bool(complete_result.get("structuredContent", {}).get("ok")),
}

verification = {
    "timestamp": __import__("datetime").datetime.utcnow().isoformat() + "Z",
    "base_url": base,
    "checks": checks,
    "sample": {
      "health": health,
      "add_todo": add_result.get("structuredContent"),
      "list_todos": list_result.get("structuredContent"),
      "complete_todo": complete_result.get("structuredContent")
    }
}

evidence_path.write_text(json.dumps(verification, indent=2))
print(json.dumps(verification, indent=2))

if not all(checks.values()):
    raise SystemExit("verification checks failed")
PY

echo "[demo2.1] verification complete: ${EVIDENCE_DIR}/verification.json"
