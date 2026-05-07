/**
 * API routes for Preventive Health Risk Indicator.
 * All responses are clean, structured JSON. NON-DIAGNOSTIC.
 */

const store = require("./store");
const riskLogic = require("./riskLogic");

// --- POST /api/input ---
// When ?demo=true: do NOT store; return same shape for frontend demo.
function postInput(req, res) {
  try {
    const body = req.body || {};
    const isDemo = req.query.demo === "true";

    if (isDemo) {
      const mockEntry = {
        id: 1,
        timestamp: new Date().toISOString(),
        sleepHours: Number(body.sleepHours) || 6.5,
        steps: Number(body.steps) || 5000,
        stressLevel: String(body.stressLevel || "Medium").trim() || "Medium",
        tirednessLevel: String(body.tirednessLevel || "Low").trim() || "Low",
        sleepQuality: String(body.sleepQuality || "Good").trim() || "Good",
      };
      return res.status(201).json({
        success: true,
        message: "Demo mode: input was NOT saved.",
        entry: mockEntry,
      });
    }

    const entry = store.addEntry({
      sleepHours: body.sleepHours,
      steps: body.steps,
      stressLevel: body.stressLevel,
      tirednessLevel: body.tirednessLevel,
      sleepQuality: body.sleepQuality,
    });
    res.status(201).json({
      success: true,
      message: "Daily input saved.",
      entry: {
        id: entry.id,
        timestamp: entry.timestamp,
        sleepHours: entry.sleepHours,
        steps: entry.steps,
        stressLevel: entry.stressLevel,
        tirednessLevel: entry.tirednessLevel,
        sleepQuality: entry.sleepQuality,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// --- GET /api/risk-summary ---
// Optional ?demo=true: return deterministic mock data; do not use stored data.
function getRiskSummary(req, res) {
  try {
    const isDemo = req.query.demo === "true";
    if (isDemo) {
      const mock = riskLogic.getDemoRiskSummary();
      return res.json(mock);
    }

    const entries = store.getEntries();
    const risks = riskLogic.computeAllRisks(entries);
    const trend = riskLogic.getTrend(entries, 5);
    const riskDrivers = riskLogic.getRiskDrivers(entries);
    const { hasContradictions, contradictionMessage } =
      riskLogic.detectContradictions(riskDrivers);
    const populationSignal = riskLogic.getPopulationSignal(entries);
    const recoverySpeed = riskLogic.getRecoverySpeed(entries);

    res.json({
      disclaimer: "Non-diagnostic. Risk indicators only, not medical advice.",
      heartRisk: risks.heartRisk,
      sleepRisk: risks.sleepRisk,
      burnoutRisk: risks.burnoutRisk,
      diabetesRisk: risks.diabetesRisk,
      overallTrend: trend,
      dataPoints: entries.length,
      riskDrivers,
      hasContradictions,
      contradictionMessage,
      populationSignal,
      recoverySpeed,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// --- GET /api/risk-trends ---
// Optional ?demo=true: return deterministic mock; no stored data used.
function getRiskTrends(req, res) {
  try {
    if (req.query.demo === "true") {
      return res.json(riskLogic.getDemoRiskTrends());
    }
    const entries = store.getEntries();
    const trendData = riskLogic.getTrendData(entries);
    res.json({
      disclaimer: "Non-diagnostic. For charts and trend visualization.",
      trend: trendData.trend,
      windowSize: trendData.windowSize,
      history: trendData.history,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// --- POST /api/simulate ---
// Hypothetical values only; does NOT save to store.
// Adds futureSnapshot (30-day trajectory estimate from last 5 entries).
function postSimulate(req, res) {
  try {
    const body = req.body || {};
    const normalized = store.normalizeInput({
      sleepHours: body.sleepHours,
      steps: body.steps,
      stressLevel: body.stressLevel,
      tirednessLevel: body.tirednessLevel,
      sleepQuality: body.sleepQuality,
    });
    const simulatedEntries = Array(5).fill(normalized);
    const risks = riskLogic.computeAllRisks(simulatedEntries);
    const futureSnapshot = riskLogic.getFutureSnapshot(simulatedEntries);

    res.json({
      disclaimer: "Simulation only. Data was NOT saved.",
      simulated: true,
      heartRisk: risks.heartRisk,
      sleepRisk: risks.sleepRisk,
      burnoutRisk: risks.burnoutRisk,
      diabetesRisk: risks.diabetesRisk,
      futureSnapshot,
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// --- GET /api/alerts ---
// If any risk is HIGH, return doctor recommendation message.
// Optional ?demo=true: return deterministic mock.
function getAlerts(req, res) {
  try {
    if (req.query.demo === "true") {
      return res.json(riskLogic.getDemoAlerts());
    }
    const entries = store.getEntries();
    const risks = riskLogic.computeAllRisks(entries);
    const levels = Object.values(risks).map((r) => r.level);
    const overallRiskLevel = levels.includes("High")
      ? "High"
      : levels.includes("Medium")
        ? "Medium"
        : "Low";

    const highRisks = [];
    if (risks.heartRisk.level === "High") highRisks.push("Heart/Cardiovascular");
    if (risks.sleepRisk.level === "High") highRisks.push("Sleep");
    if (risks.burnoutRisk.level === "High") highRisks.push("Burnout");
    if (risks.diabetesRisk.level === "High") highRisks.push("Diabetes/Metabolic");

    const hasHighRisk = highRisks.length > 0;
    const message = hasHighRisk
      ? "One or more risk indicators are elevated. This is not a diagnosis. Consider discussing your lifestyle and symptoms with a healthcare provider for personalized advice."
      : "No high risk indicators at this time. Continue monitoring your inputs for trends.";

    res.json({
      disclaimer: "Non-diagnostic. This is not medical advice.",
      hasHighRisk,
      overallRiskLevel,
      highRiskAreas: highRisks,
      recommendation: message,
      riskSummary: {
        heartRisk: risks.heartRisk,
        sleepRisk: risks.sleepRisk,
        burnoutRisk: risks.burnoutRisk,
        diabetesRisk: risks.diabetesRisk,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

// --- POST /api/clear-data ---
// Clears all in-memory user data (health entries).
// Returns success message for frontend confirmation.
function postClearData(req, res) {
  try {
    store.clearEntries();
    res.json({
      success: true,
      message: "All user data cleared. Fresh start enabled."
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
}

module.exports = {
  postInput,
  getRiskSummary,
  getRiskTrends,
  postSimulate,
  getAlerts,
  postClearData,
};
