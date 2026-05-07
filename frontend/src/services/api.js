/**
 * API Service Layer — Preventive Health Risk Indicator
 * Handles all communication with the backend at http://localhost:5000
 * - Appends ?demo=true when demo mode is ON
 * - Graceful network error handling (callers use fallback data)
 * - No duplicated API logic; single source for all endpoints
 */

const API_BASE_URL = 'http://localhost:5001';

/**
 * Builds query string; appends ?demo=true when demo is true
 */
function buildUrl(endpoint, demo = false) {
  const url = `${API_BASE_URL}${endpoint}`;
  if (demo) {
    const separator = endpoint.includes('?') ? '&' : '?';
    return `${url}${separator}demo=true`;
  }
  return url;
}

/**
 * Generic fetch wrapper: returns JSON or throws on network/HTTP error.
 * Callers should catch and use fallback data to keep UI stable.
 */
async function apiFetch(endpoint, options = {}, demo = false) {
  const url = buildUrl(endpoint, demo);
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    // Re-throw so callers can show fallback; avoid console.error in production if desired
    throw error;
  }
}

/**
 * Submit health input data
 * POST /api/input — when demo=true backend does not persist
 */
export async function submitHealthInput(data, demo = false) {
  return apiFetch(
    '/api/input',
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
    demo
  );
}

/**
 * Get risk summary for dashboard
 * GET /api/risk-summary — Health Snapshot, Risk Cards, riskDrivers, etc.
 */
export async function fetchRiskSummary(demo = false) {
  return apiFetch('/api/risk-summary', {}, demo);
}

/**
 * Get risk trends for charts
 * GET /api/risk-trends — line charts, trend labels
 */
export async function fetchRiskTrends(demo = false) {
  return apiFetch('/api/risk-trends', {}, demo);
}

/**
 * Simulate lifestyle changes (does not save)
 * POST /api/simulate — returns updated risk cards + futureSnapshot
 */
export async function simulateLifestyle(data, demo = false) {
  return apiFetch(
    '/api/simulate',
    {
      method: 'POST',
      body: JSON.stringify(data),
    },
    demo
  );
}

/**
 * Get alerts — doctor recommendation when hasHighRisk
 * GET /api/alerts — show recommendation only if hasHighRisk === true
 */
export async function fetchAlerts(demo = false) {
  return apiFetch('/api/alerts', {}, demo);
}
