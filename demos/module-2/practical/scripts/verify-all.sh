#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "$0")/.." && pwd)"

required_files=(
  "$ROOT_DIR/module-1/evidence/module1-events.json"
  "$ROOT_DIR/module-2/evidence/verification.json"
  "$ROOT_DIR/module-2/evidence/handoff.json"
  "$ROOT_DIR/module-3/evidence/lifecycle.json"
  "$ROOT_DIR/module-4/evidence/compliance-report.json"
)

for file in "${required_files[@]}"; do
  if [[ ! -f "$file" ]]; then
    echo "Missing evidence file: $file"
    exit 1
  fi
done

node -e "const fs=require('fs'); const p=process.argv[1]; const d=JSON.parse(fs.readFileSync(p,'utf8')); if(!d.ready_for_demo3){throw new Error('handoff missing ready_for_demo3=true')} console.log('handoff ok');" "$ROOT_DIR/module-2/evidence/handoff.json"
node -e "const fs=require('fs'); const p=process.argv[1]; const d=JSON.parse(fs.readFileSync(p,'utf8')); if(!d.reviewWorkflow||!d.maintenanceWorkflow){throw new Error('module3 lifecycle incomplete')} console.log('module3 lifecycle ok');" "$ROOT_DIR/module-3/evidence/lifecycle.json"
node -e "const fs=require('fs'); const p=process.argv[1]; const d=JSON.parse(fs.readFileSync(p,'utf8')); if(d.phase1_fail_state.status!=='fail'||d.phase2_pass_state.status!=='pass'){throw new Error('module4 fail/pass sequence invalid')} console.log('module4 compliance ok');" "$ROOT_DIR/module-4/evidence/compliance-report.json"

echo "All evidence files verified."
