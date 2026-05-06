const fs = require("fs");
const path = require("path");

function fail(message) {
  console.error(`Demo 3 continuity check failed: ${message}`);
  process.exit(1);
}

function run() {
  const module3Dir = path.resolve(__dirname, "..");
  const handoffPath = path.resolve(
    module3Dir,
    "../module-2/CorrectApp/DEMO2_TIME_LEFT_READY/evidence/handoff.json"
  );
  const manifestPath = path.join(module3Dir, "app-submission/manifest.json");
  const evidencePath = path.join(module3Dir, "evidence/lifecycle.json");

  if (!fs.existsSync(handoffPath)) fail("Module 2 handoff.json is missing.");
  if (!fs.existsSync(manifestPath)) fail("Module 3 manifest.json is missing.");
  if (!fs.existsSync(evidencePath)) fail("Module 3 evidence/lifecycle.json is missing. Run the evidence script first.");

  const handoff = JSON.parse(fs.readFileSync(handoffPath, "utf8"));
  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const lifecycle = JSON.parse(fs.readFileSync(evidencePath, "utf8"));

  if (handoff.ready_for_demo3 !== true) fail("Module 2 handoff ready_for_demo3 must be true.");

  const module2Tool = handoff.build_evidence?.tool_name;
  const module3Tool = manifest.chatgpt_integration?.tools?.[0];
  if (module2Tool !== "get_time_remaining") fail(`Module 2 tool must be get_time_remaining, found: ${module2Tool}`);
  if (module3Tool !== "get_time_remaining") fail(`Module 3 manifest tool must be get_time_remaining, found: ${module3Tool}`);

  if (manifest.name !== "Time Left") fail(`Module 3 manifest name must be Time Left, found: ${manifest.name}`);

  if (lifecycle.consumedHandoff?.ready_for_demo3 !== true) fail("Lifecycle evidence did not preserve handoff readiness.");
  if (lifecycle.reviewWorkflow?.fixResult?.readyForResubmission !== true) fail("Review workflow does not show readyForResubmission=true.");
  if (lifecycle.maintenanceWorkflow?.deployed?.success !== true) fail("Maintenance workflow deployed.success must be true.");

  console.log("Demo 3 continuity check passed.");
}

run();
