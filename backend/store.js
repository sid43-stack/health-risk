/**
 * In-memory user data store.
 * Holds historical daily entries for risk calculation.
 * NON-DIAGNOSTIC: data is used only for risk indicators and trends.
 */

// Single user's entries (array of daily inputs, newest last)
let entries = [];

/**
 * Expected shape of a daily input (for reference):
 * - sleepHours: number
 * - steps: number
 * - stressLevel: "Low" | "Medium" | "High"
 * - tirednessLevel: "Low" | "Medium" | "High"
 * - sleepQuality: "Good" | "Fair" | "Poor"
 */

/**
 * Add a daily input to the store.
 * @param {Object} input - Daily health input
 * @returns {Object} The saved entry with timestamp
 */
function addEntry(input) {
  const entry = {
    id: entries.length + 1,
    timestamp: new Date().toISOString(),
    ...normalizeInput(input),
  };
  entries.push(entry);
  return entry;
}

/**
 * Normalize and validate input fields for consistent rule evaluation.
 */
function normalizeInput(input) {
  return {
    sleepHours: Number(input.sleepHours) || 0,
    steps: Number(input.steps) || 0,
    stressLevel: String(input.stressLevel || "").trim() || "Medium",
    tirednessLevel: String(input.tirednessLevel || "").trim() || "Medium",
    sleepQuality: String(input.sleepQuality || "").trim() || "Fair",
  };
}

/**
 * Get all stored entries (for risk calculation).
 */
function getEntries() {
  return [...entries];
}

/**
 * Get the last N entries (for trend detection).
 */
function getLastN(n) {
  return entries.slice(-n);
}

/**
 * Clear all entries (useful for testing / reset).
 */
function clearEntries() {
  entries = [];
}

module.exports = {
  addEntry,
  getEntries,
  getLastN,
  clearEntries,
  normalizeInput,
};
