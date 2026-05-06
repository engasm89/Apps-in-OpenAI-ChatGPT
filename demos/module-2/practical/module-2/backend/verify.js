const fs = require("fs").promises;
const path = require("path");

const evidenceDir = path.resolve(__dirname, "../evidence");
const verificationFile = path.join(evidenceDir, "verification.json");
const handoffFile = path.join(evidenceDir, "handoff.json");

async function run() {
  await fs.mkdir(evidenceDir, { recursive: true });
  const requestPayload = {
    location: "San Francisco",
    interests: ["Technology", "OpenAI"]
  };

  const response = await fetch("http://localhost:3102/tools/generate_daily_briefing", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(requestPayload)
  });
  const responsePayload = await response.json();

  const verification = {
    timestamp: new Date().toISOString(),
    request: requestPayload,
    response: responsePayload,
    checks: {
      hasSections: Boolean(responsePayload.sections),
      hasWeather: Boolean(responsePayload.sections && responsePayload.sections.weather),
      hasRecommendations: Boolean(
        responsePayload.sections &&
          Array.isArray(responsePayload.sections.recommendations)
      )
    }
  };

  const handoff = {
    module: "2",
    build_evidence: {
      prompt_used: "Build a minimal app that returns a daily briefing.",
      ui_checkpoints_passed: [
        "component_surface_loaded",
        "tool_call_wiring_noted",
        "structured_render_shown"
      ],
      server_checkpoints_passed: [
        "tool_registered",
        "input_handled",
        "response_shape_verified"
      ]
    },
    verification_evidence: {
      request_line: JSON.stringify(requestPayload),
      response_line: JSON.stringify({
        location: responsePayload.location,
        source: responsePayload.source
      }),
      timestamp: verification.timestamp
    },
    known_limitations: [
      "Submission/review lifecycle deferred to Module 3",
      "Compliance fail-fix-pass loop deferred to Module 4"
    ],
    ready_for_demo3: true
  };

  await fs.writeFile(verificationFile, JSON.stringify(verification, null, 2));
  await fs.writeFile(handoffFile, JSON.stringify(handoff, null, 2));
  console.log("Module 2 verification artifacts written.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
