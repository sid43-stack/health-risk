/**
 * Preventive Health Risk Indicator - Backend
 * Node.js + Express, NON-DIAGNOSTIC, rule-based (no ML).
 * Port: 5000 | CORS enabled | In-memory data.
 */

const express = require("express");
const cors = require("cors");
const routes = require("./routes");

const app = express();
const PORT = process.env.PORT || 5001;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// --- API Routes ---
app.post("/api/input", routes.postInput);
app.get("/api/risk-summary", routes.getRiskSummary);
app.get("/api/risk-trends", routes.getRiskTrends);
app.post("/api/simulate", routes.postSimulate);
app.get("/api/alerts", routes.getAlerts);
app.post("/api/clear-data", routes.postClearData);

// --- Health check (optional, for judges) ---
app.get("/", (req, res) => {
  res.json({
    name: "Preventive Health Risk Indicator API",
    version: "1.0.0",
    nonDiagnostic: true,
    endpoints: [
      "POST /api/input",
      "GET /api/risk-summary",
      "GET /api/risk-trends",
      "POST /api/simulate",
      "GET /api/alerts",
      "POST /api/clear-data",
    ],
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
