/**
 * Normalizers: map backend API response shapes to existing UI component props.
 * Keeps UI components unchanged; single place for API → UI mapping.
 */

/** Risk titles used by RiskCard and dashboard */
const RISK_TITLES = {
  heartRisk: 'Heart Health Risk',
  sleepRisk: 'Sleep Health Risk',
  burnoutRisk: 'Mental Burnout Risk',
  diabetesRisk: 'Diabetes Risk',
};

/** Generic short explanation per risk (backend does not return explanation) */
function defaultExplanation(riskKey, level) {
  const titles = {
    heartRisk: 'Cardiovascular indicators based on activity and stress.',
    sleepRisk: 'Sleep pattern indicators from recent entries.',
    burnoutRisk: 'Stress and recovery indicators.',
    diabetesRisk: 'Activity and sleep quality indicators.',
  };
  return titles[riskKey] || 'Risk indicator from lifestyle data.';
}

/**
 * Map GET /api/risk-summary response to dashboard state shape.
 * Backend: heartRisk, sleepRisk, burnoutRisk, diabetesRisk (each { level, confidence }),
 * overallTrend, dataPoints, riskDrivers ([{ type, message }]), etc.
 */
export function normalizeRiskSummary(api) {
  if (!api) return null;
  const risks = [
    { key: 'heartRisk', title: RISK_TITLES.heartRisk },
    { key: 'sleepRisk', title: RISK_TITLES.sleepRisk },
    { key: 'burnoutRisk', title: RISK_TITLES.burnoutRisk },
    { key: 'diabetesRisk', title: RISK_TITLES.diabetesRisk },
  ].map(({ key, title }) => {
    const r = api[key];
    return {
      title,
      level: r?.level ?? 'Low',
      confidence: r?.confidence ?? 0,
      explanation: defaultExplanation(key, r?.level),
    };
  });

  const riskDrivers = (api.riskDrivers || []).map((d) => ({
    factor: 'Risk driver',
    change: d.type === 'positive' ? 'improved' : d.type === 'negative' ? 'worsened' : 'stable',
    description: d.message || '',
  }));

  const levels = risks.map((r) => r.level);
  const overallRisk = levels.includes('High') ? 'High' : levels.includes('Medium') ? 'Medium' : 'Low';

  return {
    ...api,
    overallRisk,
    trend: api.overallTrend ?? 'Stable',
    dataPoints: api.dataPoints ?? 0,
    risks,
    riskDrivers,
  };
}

/**
 * Map GET /api/risk-trends response to chart data.
 * Backend: trend, windowSize, history ([{ index, sleepRisk, heartRisk, ... }]).
 * UI chart expects: data = [{ date, riskScore }].
 */
export function normalizeRiskTrends(api) {
  if (!api) return null;
  const history = api.history || [];
  const data = history.map((h, i) => {
    const risks = [h.sleepRisk, h.heartRisk, h.burnoutRisk, h.diabetesRisk].filter(Boolean);
    const avgConfidence =
      risks.length > 0
        ? Math.round(
            risks.reduce((sum, r) => sum + (r.confidence ?? 0), 0) / risks.length
          )
        : 50;
    return {
      date: `Day ${h.index ?? i + 1}`,
      riskScore: avgConfidence,
    };
  });
  return {
    trend: api.trend ?? 'Stable',
    windowSize: api.windowSize ?? 5,
    data,
    history,
  };
}

/**
 * Map POST /api/simulate response to simulation results shape.
 * Backend: heartRisk, sleepRisk, burnoutRisk, diabetesRisk, futureSnapshot.
 * UI expects: { risks: [{ title, level, confidence, explanation }], futureSnapshot }
 */
export function normalizeSimulateResult(api) {
  if (!api) return null;
  const risks = [
    { key: 'heartRisk', title: RISK_TITLES.heartRisk },
    { key: 'sleepRisk', title: RISK_TITLES.sleepRisk },
    { key: 'burnoutRisk', title: RISK_TITLES.burnoutRisk },
    { key: 'diabetesRisk', title: RISK_TITLES.diabetesRisk },
  ].map(({ key, title }) => {
    const r = api[key];
    return {
      title,
      level: r?.level ?? 'Low',
      confidence: r?.confidence ?? 0,
      explanation: defaultExplanation(key, r?.level),
    };
  });
  return {
    risks,
    futureSnapshot: api.futureSnapshot ?? { trajectory: 'Stable', insights: [] },
  };
}
