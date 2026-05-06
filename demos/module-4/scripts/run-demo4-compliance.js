const fs = require("fs").promises;
const path = require("path");

const ComplianceChecker = require("../compliance-tools/compliance-checker.js");
const ConsentManager = require("../privacy-implementations/consent-manager.js");

function buildFailConfig() {
  return {
    content: "",
    transparency: { explanation: true, userControl: true, toolName: "get_time_remaining" },
    behavior: { consistent: true, documented: true },
    userControl: { optOut: true, settings: true },
    documents: {
      privacy_policy: true,
      terms_of_service: true,
      data_handling: true
    },
    userRights: ["access", "correction", "deletion", "portability"],
    complianceFrameworks: ["GDPR", "CCPA", "COPPA"],
    encryption: { algorithm: "AES-256" },
    tls: { version: "TLS-1.2" },
    authentication: ["MFA", "OAuth2"],
    monitoring: ["intrusion_detection", "audit_logs", "vulnerability_scanning"],
    tracking: {
      hiddenIdentifiers: ["hid-time-left-001"],
      fingerprinting: true,
      behavioralProfiling: true,
      disclosure: false
    }
  };
}

function buildPassConfig() {
  return {
    content: "",
    transparency: { explanation: true, userControl: true, toolName: "get_time_remaining" },
    behavior: { consistent: true, documented: true },
    userControl: { optOut: true, settings: true },
    documents: {
      privacy_policy: true,
      terms_of_service: true,
      data_handling: true
    },
    userRights: ["access", "correction", "deletion", "portability"],
    complianceFrameworks: ["GDPR", "CCPA", "COPPA"],
    encryption: { algorithm: "AES-256" },
    tls: { version: "TLS-1.2" },
    authentication: ["MFA", "OAuth2"],
    monitoring: ["intrusion_detection", "audit_logs", "vulnerability_scanning"],
    tracking: {
      hiddenIdentifiers: [],
      fingerprinting: false,
      behavioralProfiling: false,
      disclosure: true
    }
  };
}

function buildFailUserDataHandling() {
  return {
    collectedData: [
      { field: "timezone", necessary: true, purpose: "essential" },
      { field: "device_id", necessary: false, purpose: "analytics" }
    ],
    retentionPeriods: {
      session: "30_days",
      preferences: "365_days",
      analytics: "365_days"
    },
    consent: {
      explicit: false,
      informed: false,
      revocable: false
    }
  };
}

function buildPassUserDataHandling() {
  return {
    collectedData: [{ field: "timezone", necessary: true, purpose: "essential" }],
    retentionPeriods: {
      session: "session_end",
      preferences: "30_days",
      analytics: "90_days"
    },
    consent: {
      explicit: true,
      informed: true,
      revocable: true
    }
  };
}

async function run() {
  const module4Dir = path.resolve(__dirname, "..");
  const evidenceDir = path.join(module4Dir, "evidence");
  await fs.mkdir(evidenceDir, { recursive: true });

  const module2HandoffPath = path.resolve(
    module4Dir,
    "../module-2/CorrectApp/DEMO2_TIME_LEFT_READY/evidence/handoff.json"
  );
  const module3EvidencePath = path.resolve(module4Dir, "../module-3/evidence/lifecycle.json");

  const module2Handoff = JSON.parse(await fs.readFile(module2HandoffPath, "utf8"));
  const module3Evidence = JSON.parse(await fs.readFile(module3EvidencePath, "utf8"));

  const checker = new ComplianceChecker();
  const consentManager = new ConsentManager();
  consentManager.initializeConsentFramework();

  const failConfig = buildFailConfig();
  const failDataHandling = buildFailUserDataHandling();
  const failResult = await checker.runComplianceCheck(failConfig, failDataHandling);

  const passConfig = buildPassConfig();
  const passDataHandling = buildPassUserDataHandling();
  const passResult = await checker.runComplianceCheck(passConfig, passDataHandling);

  const sampleData = {
    userId: "time-left-user-001",
    email: "demo@example.com",
    phone: "+1-555-0100",
    preferences: ["time_format_24h"],
    location: "UTC+03:00"
  };
  const privacyByDesign = consentManager.applyPrivacyByDesign(sampleData);

  const report = {
    timestamp: new Date().toISOString(),
    lineage: {
      module2ReadyForDemo3: module2Handoff.ready_for_demo3 === true,
      module2ToolIdentity: module2Handoff.build_evidence?.tool_name || null,
      module3ResubmissionReady: module3Evidence.reviewWorkflow?.fixResult?.readyForResubmission === true
    },
    phase1_fail_state: {
      score: failResult.score,
      status: failResult.overall,
      totalViolations: failResult.violations.length,
      criticalViolations: failResult.violations.filter((v) => v.severity === "critical").length,
      violations: failResult.violations
    },
    remediation: {
      removedHiddenTracking: true,
      disabledFingerprinting: true,
      disabledBehavioralProfiling: true,
      enabledExplicitConsent: true,
      enabledInformedConsent: true,
      enabledRevocableConsent: true
    },
    phase2_pass_state: {
      score: passResult.score,
      status: passResult.overall,
      totalViolations: passResult.violations.length,
      criticalViolations: passResult.violations.filter((v) => v.severity === "critical").length,
      violations: passResult.violations
    },
    privacyByDesign
  };

  const outputPath = path.join(evidenceDir, "compliance-report.json");
  await fs.writeFile(outputPath, JSON.stringify(report, null, 2));
  console.log(`Module 4 compliance report generated at ${outputPath}`);
}

run().catch((error) => {
  console.error("Failed to generate Module 4 compliance report:", error);
  process.exit(1);
});
