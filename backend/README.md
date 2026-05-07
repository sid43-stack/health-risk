# Preventive Health Risk Indicator – Backend

**NON-DIAGNOSTIC.** This API provides risk indicators and trends only. It does not diagnose. Rule-based logic, no machine learning.

## Tech stack

- **Node.js** + **Express**
- **CORS** enabled
- **In-memory** data (no database)

## Quick start

```bash
npm install
npm start
```

Server runs at **http://localhost:5000**.

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/input` | Submit daily health input (saved in memory) |
| GET | `/api/risk-summary` | Current risk levels + confidence meters |
| GET | `/api/risk-trends` | Trend data for charts (last 5 entries) |
| POST | `/api/simulate` | Simulate risk from hypothetical values (not saved) |
| GET | `/api/alerts` | Alerts + doctor recommendation if any risk is High |

## Risk rules (rule-based)

- **Sleep:** &lt;6 h (multiple entries) → High; 6–7 h → Medium; &gt;7 h → Low  
- **Heart:** Steps &lt;3000 + High stress → High; 3000–6000 → Medium; &gt;6000 → Low  
- **Burnout:** High stress + tiredness + poor sleep → High; Medium stress → Medium  
- **Diabetes:** Low activity + poor sleep trend → Medium/High  

Confidence is derived from number of data points and pattern consistency (percentage).

## Example requests

**POST /api/input**

```json
{
  "sleepHours": 6.5,
  "steps": 4500,
  "stressLevel": "Medium",
  "tirednessLevel": "Low",
  "sleepQuality": "Good"
}
```

**GET /api/risk-summary** (example response)

```json
{
  "heartRisk": { "level": "Medium", "confidence": 70 },
  "sleepRisk": { "level": "Medium", "confidence": 70 },
  "burnoutRisk": { "level": "Low", "confidence": 65 },
  "diabetesRisk": { "level": "Low", "confidence": 60 },
  "overallTrend": "Stable",
  "dataPoints": 5
}
```

## Project structure

- `index.js` – Express app, port 5000, CORS, JSON parsing, routes
- `store.js` – In-memory user entries (array)
- `riskLogic.js` – Rule-based risk classification, confidence, trends
- `routes.js` – Handlers for all API endpoints
