const express = require("express");
const cors = require("cors");
const fs = require("fs").promises;
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3102;

app.use(cors());
app.use(express.json());

const evidenceDir = path.resolve(__dirname, "../evidence");
const traceFile = path.join(evidenceDir, "tool-trace.json");

async function ensureEvidenceDir() {
  await fs.mkdir(evidenceDir, { recursive: true });
}

function generateBriefing({ location = "San Francisco", interests = [] }) {
  const now = new Date().toISOString();
  return {
    date: now.slice(0, 10),
    location,
    greeting: "Here is your practical daily briefing.",
    sections: {
      weather: {
        location,
        temperature: "71F",
        condition: "Partly Cloudy",
        humidity: "48%",
        wind: "9 mph"
      },
      news: [
        {
          title: "AI tooling standards improve reliability",
          category: "Technology",
          summary: "Teams are standardizing verification-first build pipelines."
        }
      ],
      calendar: [
        { time: "09:00 AM", title: "Demo prep", type: "work" },
        { time: "01:00 PM", title: "Module review", type: "review" }
      ],
      recommendations: interests.length
        ? [`Prioritize ${interests[0]} briefing details in today's demo.`]
        : ["Capture one request/response pair as proof output."]
    },
    generated_at: now,
    source: "Practical Module 2 Backend"
  };
}

async function appendTrace(entry) {
  await ensureEvidenceDir();
  let current = [];
  try {
    current = JSON.parse(await fs.readFile(traceFile, "utf8"));
  } catch (error) {
    current = [];
  }
  current.push(entry);
  await fs.writeFile(traceFile, JSON.stringify(current, null, 2));
}

app.get("/health", (req, res) => {
  res.json({ status: "healthy", service: "practical-module-2-backend" });
});

app.get("/tools", (req, res) => {
  res.json({
    tools: [
      {
        name: "generate_daily_briefing",
        description: "Generate practical daily briefing response",
        inputSchema: {
          type: "object",
          properties: {
            location: { type: "string" },
            interests: { type: "array", items: { type: "string" } }
          }
        }
      }
    ]
  });
});

app.post("/tools/generate_daily_briefing", async (req, res) => {
  const requestPayload = req.body || {};
  const responsePayload = generateBriefing(requestPayload);
  await appendTrace({
    timestamp: new Date().toISOString(),
    request: requestPayload,
    response: responsePayload
  });
  res.json(responsePayload);
});

app.listen(PORT, async () => {
  await ensureEvidenceDir();
  console.log(`Practical Module 2 backend running on http://localhost:${PORT}`);
});
