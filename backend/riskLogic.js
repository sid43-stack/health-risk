/**
 * Rule-based risk classification (NO machine learning).
 * NON-DIAGNOSTIC: outputs risk levels and trends only.
 */

const RISK_LEVELS = Object.freeze(["Low", "Medium", "High"]);

// --- Sleep Risk (rule-based) ---
/**
 * Sleep Risk rules:
 * - < 6 hours for multiple entries → High
 * - 6–7 hours → Medium
 * - > 7 hours → Low
 */
function classifySleepRisk(entries) {
  if (!entries || entries.length === 0) {
    return { level: "Low", confidence: 0 };
  }
  const sleepHoursList = entries.map((e) => e.sleepHours).filter((h) => h > 0);
  if (sleepHoursList.length === 0) return { level: "Low", confidence: 0 };

  const avgSleep = sleepHoursList.reduce((a, b) => a + b, 0) / sleepHoursList.length;
  const underSixCount = sleepHoursList.filter((h) => h < 6).length;
  const multipleUnderSix = underSixCount >= 2;

  let level;
  if (multipleUnderSix) level = "High";
  else if (avgSleep >= 6 && avgSleep <= 7) level = "Medium";
  else if (avgSleep > 7) level = "Low";
  else level = "High"; // < 6 but not "multiple" yet → still elevated

  const confidence = computeConfidence(entries.length, sleepHoursList, level);
  return { level, confidence };
}

// --- Heart Risk (rule-based) ---
/**
 * Heart Risk rules:
 * - Steps < 3000 + High stress → High
 * - Steps 3000–6000 → Medium
 * - Steps > 6000 → Low
 */
function classifyHeartRisk(entries) {
  if (!entries || entries.length === 0) {
    return { level: "Low", confidence: 0 };
  }
  const recent = entries[entries.length - 1];
  const avgSteps =
    entries.reduce((s, e) => s + (e.steps || 0), 0) / entries.length;
  const hasHighStress = (recent.stressLevel || "").toLowerCase() === "high";
  const steps = recent.steps ?? avgSteps;

  let level;
  if (steps < 3000 && hasHighStress) level = "High";
  else if (steps >= 3000 && steps <= 6000) level = "Medium";
  else if (steps > 6000) level = "Low";
  else level = "Medium"; // < 3000 but not high stress

  const confidence = computeConfidence(entries.length, entries.map((e) => e.steps), level);
  return { level, confidence };
}

// --- Burnout Risk (rule-based) ---
/**
 * Burnout Risk rules:
 * - High stress + tiredness + poor sleep → High
 * - Medium stress → Medium
 */
function classifyBurnoutRisk(entries) {
  if (!entries || entries.length === 0) {
    return { level: "Low", confidence: 0 };
  }
  const recent = entries[entries.length - 1];
  const stress = (recent.stressLevel || "").toLowerCase();
  const tired = (recent.tirednessLevel || "").toLowerCase();
  const sleepQuality = (recent.sleepQuality || "").toLowerCase();

  const highStress = stress === "high";
  const highTiredness = tired === "high";
  const poorSleep = sleepQuality === "poor";

  let level;
  if (highStress && (highTiredness || poorSleep)) level = "High";
  else if (stress === "medium") level = "Medium";
  else level = "Low";

  const confidence = computeConfidence(entries.length, entries, level);
  return { level, confidence };
}

// --- Diabetes Risk (rule-based) ---
/**
 * Diabetes Risk rules:
 * - Low activity + poor sleep trend → Medium/High
 */
function classifyDiabetesRisk(entries) {
  if (!entries || entries.length === 0) {
    return { level: "Low", confidence: 0 };
  }
  const avgSteps =
    entries.reduce((s, e) => s + (e.steps || 0), 0) / Math.max(1, entries.length);
  const lowActivity = avgSteps < 4000;
  const poorSleepCount = entries.filter(
    (e) => (e.sleepQuality || "").toLowerCase() === "poor"
  ).length;
  const poorSleepTrend = poorSleepCount >= 2 || (entries.length >= 3 && poorSleepCount >= 1);

  let level;
  if (lowActivity && poorSleepTrend) level = "High";
  else if (lowActivity || poorSleepTrend) level = "Medium";
  else level = "Low";

  const confidence = computeConfidence(entries.length, entries, level);
  return { level, confidence };
}

/**
 * Confidence meter: based on number of data points and consistency.
 * Returns 0–100 percentage.
 */
function computeConfidence(numPoints, valuesOrEntries, level) {
  if (numPoints === 0) return 0;
  const baseFromPoints = Math.min(100, 40 + numPoints * 12);
  let consistency = 50;
  if (Array.isArray(valuesOrEntries) && valuesOrEntries.length > 1) {
    const nums = valuesOrEntries.map((v) => (typeof v === "number" ? v : 0));
    if (nums.some((n) => n > 0)) {
      const avg = nums.reduce((a, b) => a + b, 0) / nums.length;
      const variance =
        nums.reduce((s, n) => s + (n - avg) ** 2, 0) / nums.length;
      consistency = Math.max(30, 80 - Math.min(50, Math.sqrt(variance) / 10));
    }
  }
  return Math.round(Math.min(100, (baseFromPoints + consistency) / 2));
}

/**
 * Trend detection from last N entries: Improving | Stable | Worsening.
 * Uses simple heuristic: compare first half vs second half of window.
 */
function getTrend(entries, windowSize = 5) {
  const last = getLastN(entries, windowSize);
  if (last.length < 2) return "Stable";

  const mid = Math.floor(last.length / 2);
  const firstHalf = last.slice(0, mid);
  const secondHalf = last.slice(mid);

  const score = (list) => {
    let s = 0;
    list.forEach((e) => {
      s += (e.sleepHours || 0) / 8;
      s += Math.min(1, (e.steps || 0) / 8000);
      if ((e.stressLevel || "").toLowerCase() === "low") s += 1;
      if ((e.sleepQuality || "").toLowerCase() === "good") s += 0.5;
    });
    return s / Math.max(1, list.length);
  };

  const scoreFirst = score(firstHalf);
  const scoreSecond = score(secondHalf);
  const diff = scoreSecond - scoreFirst;

  if (diff > 0.15) return "Improving";
  if (diff < -0.15) return "Worsening";
  return "Stable";
}

function getLastN(entries, n) {
  if (!entries || entries.length <= n) return entries || [];
  return entries.slice(-n);
}

/**
 * Compute all risk levels and confidences for given entries.
 */
function computeAllRisks(entries) {
  return {
    sleepRisk: classifySleepRisk(entries),
    heartRisk: classifyHeartRisk(entries),
    burnoutRisk: classifyBurnoutRisk(entries),
    diabetesRisk: classifyDiabetesRisk(entries),
  };
}

/**
 * Get trend for charts (last 5 entries).
 */
function getTrendData(entries) {
  const last5 = getLastN(entries, 5);
  const trend = getTrend(entries, 5);
  const risksOverTime = last5.map((_, i) => {
    const slice = entries.slice(0, entries.length - last5.length + i + 1);
    return computeAllRisks(slice);
  });
  return {
    trend,
    windowSize: 5,
    history: risksOverTime.map((r, i) => ({
      index: i + 1,
      sleepRisk: r.sleepRisk,
      heartRisk: r.heartRisk,
      burnoutRisk: r.burnoutRisk,
      diabetesRisk: r.diabetesRisk,
    })),
  };
}

// =============================================================================
// WHY-THIS-CHANGED: compare last entry vs previous entries (risk drivers)
// =============================================================================
/**
 * Compares last entry to previous entries and returns human-readable drivers.
 * Used to explain what is pushing risk up or down. NON-DIAGNOSTIC.
 * @returns {Array<{ type: "positive"|"negative", message: string }>}
 */
function getRiskDrivers(entries) {
  const drivers = [];
  if (!entries || entries.length < 2) {
    return drivers;
  }
  const last = entries[entries.length - 1];
  const previous = entries.slice(0, -1);
  const avgSleep =
    previous.reduce((s, e) => s + (e.sleepHours || 0), 0) / previous.length;
  const avgSteps =
    previous.reduce((s, e) => s + (e.steps || 0), 0) / previous.length;
  const lastSleep = last.sleepHours || 0;
  const lastSteps = last.steps || 0;
  const lastStress = (last.stressLevel || "").toLowerCase();
  const prevHighStressCount = previous.filter(
    (e) => (e.stressLevel || "").toLowerCase() === "high"
  ).length;

  // Sleep: decline or improvement vs previous
  if (lastSleep > 0) {
    if (lastSleep < 6 && lastSleep < avgSleep) {
      drivers.push({
        type: "negative",
        message: "Sleep dropped below healthy range",
      });
    } else if (lastSleep >= 7 && lastSleep > avgSleep && avgSleep > 0) {
      drivers.push({
        type: "positive",
        message: "Sleep improved toward healthy range",
      });
    }
  }

  // Stress: persistence of high stress
  if (lastStress === "high" && prevHighStressCount >= 1) {
    drivers.push({
      type: "negative",
      message: "Stress remained high",
    });
  } else if (lastStress === "low" && prevHighStressCount >= 1) {
    drivers.push({
      type: "positive",
      message: "Stress improved recently",
    });
  }

  // Activity: step change vs previous average
  if (avgSteps > 0 && lastSteps > 0) {
    const stepDiff = (lastSteps - avgSteps) / avgSteps;
    if (stepDiff > 0.15) {
      drivers.push({
        type: "positive",
        message: "Activity improved slightly",
      });
    } else if (stepDiff < -0.15) {
      drivers.push({
        type: "negative",
        message: "Activity declined compared to recent average",
      });
    }
  }

  return drivers;
}

// =============================================================================
// CONTRADICTION DETECTION: one factor improves while another worsens
// =============================================================================
/**
 * Detects mixed signals (some drivers positive, some negative).
 * Does not diagnose; only flags that patterns are mixed.
 */
function detectContradictions(riskDrivers) {
  const hasPositive = riskDrivers.some((d) => d.type === "positive");
  const hasNegative = riskDrivers.some((d) => d.type === "negative");
  const hasContradictions = hasPositive && hasNegative;
  const contradictionMessage = hasContradictions
    ? "Some indicators improved while others worsened; patterns can be mixed. This is not a diagnosis."
    : "";
  return { hasContradictions, contradictionMessage };
}

// =============================================================================
// FUTURE SNAPSHOT: 30-day trajectory estimate from last 5 entries
// =============================================================================
/**
 * Estimates trajectory (Improving / Stable / Worsening) and short insights.
 * Based on last 5 entries only. NON-DIAGNOSTIC; for awareness only.
 */
function getFutureSnapshot(entries) {
  const trajectory = getTrend(entries, 5);
  const risks = computeAllRisks(entries || []);
  const insights = [];

  if (trajectory === "Worsening") {
    if (risks.burnoutRisk.level !== "Low") {
      insights.push("Burnout risk may increase if pattern continues");
    }
    if (risks.sleepRisk.level !== "Low") {
      insights.push("Sleep stability may decline");
    }
  }
  if (trajectory === "Improving") {
    insights.push("Continued tracking may support sustained improvement");
  }
  if (trajectory === "Stable" && (risks.sleepRisk.level === "Medium" || risks.heartRisk.level === "Medium")) {
    insights.push("Small lifestyle adjustments may help shift indicators over time");
  }
  if (insights.length === 0) {
    insights.push("Keep monitoring for trends");
  }

  return {
    trajectory,
    insights,
  };
}

// =============================================================================
// ANONYMOUS POPULATION SIGNAL (MOCK): static but realistic message
// =============================================================================
/**
 * Returns a mock population-style message based on current trend.
 * Not real data; for demo/context only. Ethical, non-alarming language.
 */
function getPopulationSignal(entries) {
  const trend = getTrend(entries || [], 5);
  const risks = computeAllRisks(entries || []);
  const hasElevated = Object.values(risks).some((r) => r.level === "High" || r.level === "Medium");

  if (trend === "Worsening" && hasElevated) {
    return "In similar lifestyle groups, sleep and stress indicators are often elevated during similar patterns.";
  }
  if (trend === "Improving") {
    return "In similar lifestyle groups, improvements in activity and sleep are commonly seen with consistent tracking.";
  }
  if (trend === "Stable") {
    return "In similar lifestyle groups, risk levels tend to remain stable when patterns are consistent.";
  }
  return "In similar lifestyle groups, sleep risk is rising this week when patterns show less rest.";
}

// =============================================================================
// HABIT RECOVERY SPEED: how quickly risks reduce after improvement
// =============================================================================
/**
 * Heuristic: Fast if trend improved quickly; Slow if high risk persists; else Average.
 * NON-DIAGNOSTIC. Based on last 5 entries only.
 */
function getRecoverySpeed(entries) {
  if (!entries || entries.length < 3) {
    return "Average";
  }
  const trend = getTrend(entries, 5);
  const last5 = getLastN(entries, 5);
  const risksNow = computeAllRisks(entries);
  const risksFirst = computeAllRisks(entries.slice(0, entries.length - last5.length));

  const highCountNow = Object.values(risksNow).filter((r) => r.level === "High").length;
  const highCountBefore = Object.values(risksFirst).filter((r) => r.level === "High").length;

  if (trend === "Improving" && highCountNow < highCountBefore && last5.length >= 2) {
    return "Fast";
  }
  if (trend === "Worsening" || highCountNow >= 2) {
    return "Slow";
  }
  return "Average";
}

// =============================================================================
// DEMO MODE: deterministic mock data (no real storage)
// =============================================================================
/**
 * Returns a fixed risk-summary–shaped object for ?demo=true.
 * All existing fields preserved; new fields included. Ethical language.
 */
function getDemoRiskSummary() {
  return {
    disclaimer: "Non-diagnostic. Risk indicators only, not medical advice. Demo data.",
    heartRisk: { level: "Medium", confidence: 72 },
    sleepRisk: { level: "Medium", confidence: 68 },
    burnoutRisk: { level: "Low", confidence: 65 },
    diabetesRisk: { level: "Low", confidence: 60 },
    overallTrend: "Stable",
    dataPoints: 5,
    riskDrivers: [
      { type: "negative", message: "Sleep dropped below healthy range" },
      { type: "positive", message: "Activity improved slightly" },
    ],
    hasContradictions: true,
    contradictionMessage:
      "Some indicators improved while others worsened; patterns can be mixed. This is not a diagnosis.",
    populationSignal:
      "In similar lifestyle groups, risk levels tend to remain stable when patterns are consistent.",
    recoverySpeed: "Average",
  };
}

/** Deterministic mock for GET /api/risk-trends when ?demo=true. */
function getDemoRiskTrends() {
  return {
    disclaimer: "Non-diagnostic. For charts and trend visualization. Demo data.",
    trend: "Stable",
    windowSize: 5,
    history: [
      { index: 1, sleepRisk: { level: "Medium", confidence: 60 }, heartRisk: { level: "Medium", confidence: 62 }, burnoutRisk: { level: "Low", confidence: 58 }, diabetesRisk: { level: "Low", confidence: 55 } },
      { index: 2, sleepRisk: { level: "Medium", confidence: 64 }, heartRisk: { level: "Medium", confidence: 65 }, burnoutRisk: { level: "Low", confidence: 60 }, diabetesRisk: { level: "Low", confidence: 56 } },
      { index: 3, sleepRisk: { level: "Medium", confidence: 66 }, heartRisk: { level: "Medium", confidence: 68 }, burnoutRisk: { level: "Low", confidence: 62 }, diabetesRisk: { level: "Low", confidence: 58 } },
      { index: 4, sleepRisk: { level: "Medium", confidence: 68 }, heartRisk: { level: "Medium", confidence: 70 }, burnoutRisk: { level: "Low", confidence: 64 }, diabetesRisk: { level: "Low", confidence: 59 } },
      { index: 5, sleepRisk: { level: "Medium", confidence: 70 }, heartRisk: { level: "Medium", confidence: 72 }, burnoutRisk: { level: "Low", confidence: 65 }, diabetesRisk: { level: "Low", confidence: 60 } },
    ],
  };
}

/** Deterministic mock for GET /api/alerts when ?demo=true. */
function getDemoAlerts() {
  return {
    disclaimer: "Non-diagnostic. This is not medical advice. Demo data.",
    hasHighRisk: false,
    overallRiskLevel: "Medium",
    highRiskAreas: [],
    recommendation:
      "No high risk indicators at this time. Continue monitoring your inputs for trends.",
    riskSummary: {
      heartRisk: { level: "Medium", confidence: 72 },
      sleepRisk: { level: "Medium", confidence: 68 },
      burnoutRisk: { level: "Low", confidence: 65 },
      diabetesRisk: { level: "Low", confidence: 60 },
    },
  };
}

module.exports = {
  RISK_LEVELS,
  classifySleepRisk,
  classifyHeartRisk,
  classifyBurnoutRisk,
  classifyDiabetesRisk,
  computeConfidence,
  getTrend,
  getTrendData,
  computeAllRisks,
  getRiskDrivers,
  detectContradictions,
  getFutureSnapshot,
  getPopulationSignal,
  getRecoverySpeed,
  getDemoRiskSummary,
  getDemoRiskTrends,
  getDemoAlerts,
};
