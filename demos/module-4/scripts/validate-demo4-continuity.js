const fs = require("fs");
const path = require("path");

function fail(message) {
  console.error(`Demo 4 continuity check failed: ${message}`);
  process.exit(1);
}

function run() {
  const module4Dir = path.resolve(__dirname, "..");
  const module2HandoffPath = path.resolve(
    module4Dir,
    "../module-2/CorrectApp/DEMO2_TIME_LEFT_READY/evidence/handoff.json"
  );
  const module3EvidencePath = path.resolve(module4Dir, "../module-3/evidence/lifecycle.json");
  const reportPath = path.join(module4Dir, "evidence/compliance-report.json");

  if (!fs.existsSync(module2HandoffPath)) fail("Module 2 handoff.json is missing.");
  if (!fs.existsSync(module3EvidencePath)) fail("Module 3 lifecycle evidence is missing.");
  if (!fs.existsSync(reportPath)) fail("Module 4 compliance report is missing. Run the compliance script first.");

  const module2Handoff = JSON.parse(fs.readFileSync(module2HandoffPath, "utf8"));
  const module3Evidence = JSON.parse(fs.readFileSync(module3EvidencePath, "utf8"));
  const report = JSON.parse(fs.readFileSync(reportPath, "utf8"));

  if (module2Handoff.ready_for_demo3 !== true) fail("Module 2 handoff ready_for_demo3 must be true.");
  if (module2Handoff.build_evidence?.tool_name !== "get_time_remaining") {
    fail(`Module 2 tool identity must be get_time_remaining, found: ${module2Handoff.build_evidence?.tool_name}`);
  }

  if (module3Evidence.reviewWorkflow?.fixResult?.readyForResubmission !== true) {
    fail("Module 3 evidence does not show readyForResubmission=true.");
  }

  if (!report.phase1_fail_state || !report.phase2_pass_state) {
    fail("Compliance report must contain phase1_fail_state and phase2_pass_state.");
  }

  if (report.phase1_fail_state.criticalViolations <= 0) {
    fail("Phase 1 must include at least one critical violation.");
  }

  if (report.phase1_fail_state.totalViolations <= 0) {
    fail("Phase 1 must include at least one violation.");
  }

  if (report.phase2_pass_state.criticalViolations !== 0) {
    fail("Phase 2 must have zero critical violations.");
  }

  if (report.phase2_pass_state.totalViolations !== 0) {
    fail("Phase 2 must have zero total violations.");
  }

  console.log("Demo 4 continuity check passed.");
}

run();
