#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

echo "Running Module 1 practical evidence generator..."
node "$ROOT_DIR/module-1/run.js"

echo "Installing Module 2 backend dependencies..."
cd "$ROOT_DIR/module-2/backend"
npm install

echo "Starting Module 2 backend..."
node server.js &
M2_PID=$!
sleep 2

echo "Running Module 2 verifier..."
node verify.js

echo "Stopping Module 2 backend..."
kill "$M2_PID" || true

echo "Running Module 3 lifecycle flow..."
node "$ROOT_DIR/module-3/backend/run-lifecycle.js"

echo "Running Module 4 compliance flow..."
node "$ROOT_DIR/module-4/backend/run-compliance.js"

echo "Practical run complete."
