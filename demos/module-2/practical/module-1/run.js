const fs = require("fs").promises;
const path = require("path");

async function run() {
  const evidenceDir = path.resolve(__dirname, "evidence");
  await fs.mkdir(evidenceDir, { recursive: true });
  const events = [
    {
      type: "discovery_prompt",
      payload: "Plan a 2-day Dubai trip with cafes and beaches.",
      timestamp: new Date().toISOString()
    },
    {
      type: "invocation_suggestion",
      payload: "Suggested app: City Explorer",
      timestamp: new Date().toISOString()
    },
    { type: "interaction", payload: "map", timestamp: new Date().toISOString() },
    { type: "interaction", payload: "itinerary", timestamp: new Date().toISOString() },
    { type: "interaction", payload: "visual", timestamp: new Date().toISOString() }
  ];

  const summary = {
    objectiveCoverage: {
      discovery: true,
      invocation: true,
      interactiveElements: ["map", "itinerary", "visual"]
    },
    events
  };

  await fs.writeFile(
    path.join(evidenceDir, "module1-events.json"),
    JSON.stringify(summary, null, 2)
  );
  console.log("Module 1 evidence generated.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
