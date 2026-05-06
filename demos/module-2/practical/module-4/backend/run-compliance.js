const fs = require("fs").promises;
const path = require("path");
const ConsentManager = require("../../../../module-4/privacy-implementations/consent-manager.js");

function runAudit(config) {
  const violations = [];

  if (!config.policy.transparency || !config.policy.userControl) {
    violations.push({
      id: "policy_transparency",
      severity: "high",
      message: "Policy transparency and user control must be enabled."
    });
  }

  if (config.tracking.hiddenIdentifiers.length > 0) {
    violations.push({
      id: "hidden_tracking",
      severity: "critical",
      message: "Hidden tracking identifiers detected."
    });
  }

  if (!config.privacy.explicitConsent) {
    violations.push({
      id: "missing_explicit_consent",
      severity: "critical",
      message: "Explicit consent is required for data usage."
    });
  }

  return {
    score: Math.max(0, 100 - violations.length * 30),
    status: violations.length ? "fail" : "pass",
    violations
  };
}

async function run() {
  const evidenceDir = path.resolve(__dirname, "../evidence");
  await fs.mkdir(evidenceDir, { recursive: true });

  const consentManager = new ConsentManager();
  consentManager.initializeConsentFramework();

  const initialConfig = {
    policy: { transparency: true, userControl: true },
    tracking: { hiddenIdentifiers: ["hid-abc-001"] },
    privacy: { explicitConsent: false }
  };

  const failAudit = runAudit(initialConfig);

  const fixedConfig = {
    policy: { transparency: true, userControl: true },
    tracking: { hiddenIdentifiers: [] },
    privacy: { explicitConsent: true }
  };

  const sampleData = {
    userId: "user-001",
    email: "demo@example.com",
    phone: "+1-555-0100",
    preferences: ["Technology"],
    interests: ["OpenAI"],
    location: "San Francisco"
  };
  const privacyByDesign = consentManager.applyPrivacyByDesign(sampleData);
  const passAudit = runAudit(fixedConfig);

  const report = {
    timestamp: new Date().toISOString(),
    phase1_fail_state: failAudit,
    remediation: {
      removedHiddenTracking: true,
      enabledExplicitConsent: true
    },
    phase2_pass_state: passAudit,
    privacyByDesign
  };

  await fs.writeFile(
    path.join(evidenceDir, "compliance-report.json"),
    JSON.stringify(report, null, 2)
  );
  console.log("Module 4 compliance report generated.");
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
