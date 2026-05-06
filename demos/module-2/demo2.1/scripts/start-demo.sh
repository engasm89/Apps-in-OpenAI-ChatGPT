#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BACKEND_DIR="$ROOT_DIR/backend"
FRONTEND_DIR="$ROOT_DIR/frontend"
BACKEND_PORT="${BACKEND_PORT:-8787}"
FRONTEND_PORT="${FRONTEND_PORT:-8788}"

BACKEND_PID_FILE="/tmp/demo21_todo_backend.pid"
FRONTEND_PID_FILE="/tmp/demo21_todo_frontend.pid"

echo "[demo2.1] root: $ROOT_DIR"

if [[ ! -d "$BACKEND_DIR" || ! -d "$FRONTEND_DIR" ]]; then
  echo "[demo2.1] expected backend/frontend folders are missing"
  exit 1
fi

if [[ -f "$BACKEND_PID_FILE" ]] && kill -0 "$(cat "$BACKEND_PID_FILE")" 2>/dev/null; then
  echo "[demo2.1] stopping existing backend pid $(cat "$BACKEND_PID_FILE")"
  kill "$(cat "$BACKEND_PID_FILE")" || true
fi

if [[ -f "$FRONTEND_PID_FILE" ]] && kill -0 "$(cat "$FRONTEND_PID_FILE")" 2>/dev/null; then
  echo "[demo2.1] stopping existing frontend pid $(cat "$FRONTEND_PID_FILE")"
  kill "$(cat "$FRONTEND_PID_FILE")" || true
fi

echo "[demo2.1] installing backend dependencies..."
cd "$BACKEND_DIR"
npm install

echo "[demo2.1] starting backend on port $BACKEND_PORT..."
PORT="$BACKEND_PORT" nohup npm start > /tmp/demo21_todo_backend.log 2>&1 &
echo $! > "$BACKEND_PID_FILE"

echo "[demo2.1] starting frontend static server on port $FRONTEND_PORT..."
cd "$FRONTEND_DIR"
nohup python3 -m http.server "$FRONTEND_PORT" > /tmp/demo21_todo_frontend.log 2>&1 &
echo $! > "$FRONTEND_PID_FILE"

sleep 2

echo "[demo2.1] backend health:"
curl -s "http://localhost:${BACKEND_PORT}/health" || true
echo
echo "[demo2.1] ready."
echo "  - Backend:  http://localhost:${BACKEND_PORT}"
echo "  - Frontend: http://localhost:${FRONTEND_PORT}/app.html"
echo "  - Widget:   http://localhost:${FRONTEND_PORT}/widget.html?backend=http://localhost:${BACKEND_PORT}"
echo
echo "[demo2.1] logs:"
echo "  tail -f /tmp/demo21_todo_backend.log"
echo "  tail -f /tmp/demo21_todo_frontend.log"
echo
echo "[demo2.1] stop:"
echo "  kill \$(cat $BACKEND_PID_FILE) \$(cat $FRONTEND_PID_FILE)"
