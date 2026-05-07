# Preventive Health Risk Indicator

A full-stack application designed to provide non-diagnostic health risk indicators and trends based on daily lifestyle inputs. 

## 🩺 Project Overview

This tool helps individuals monitor their health patterns by logging daily metrics like sleep, activity (steps), and stress levels. It uses a rule-based engine to identify potential risk indicators for cardiovascular health, sleep quality, burnout, and metabolic balance.

**Note:** This is a **non-diagnostic** tool. It provides risk indicators and trends for informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.

## 🚀 Features

- **Daily Logging:** Log sleep hours, step counts, stress levels, tiredness, and sleep quality.
- **Risk Dashboard:** View real-time risk levels (Low, Medium, High) with confidence indicators.
- **Trend Analysis:** Visualize health patterns over time with interactive charts.
- **Simulation Mode:** Test how lifestyle changes (e.g., increasing steps or improving sleep) might impact your future risk profile.
- **Medical Alerts:** Automated reminders to consult a healthcare provider if risk indicators remain consistently high.

## 🛠️ Tech Stack

### Frontend
- **React 19**
- **Vite**
- **Tailwind CSS** (Modern styling)
- **Recharts** (Data visualization)
- **Lucide React** (Iconography)
- **React Router** (Navigation)

### Backend
- **Node.js**
- **Express**
- **CORS**
- **In-memory Storage** (Lightweight and fast, no DB setup required)

## 📁 Project Structure

```text
health-risk/
├── frontend/       # React + Vite application
├── backend/        # Node.js + Express API
└── README.md       # Project documentation
```

## 🏁 Getting Started

### Prerequisites
- Node.js (v18+)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/sid43-stack/health-risk.git
   cd health-risk
   ```

2. **Setup Backend:**
   ```bash
   cd backend
   npm install
   npm start
   ```
   *The server will run at http://localhost:5001*

3. **Setup Frontend:**
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
   *The application will be available at http://localhost:5173*

## 📜 License

This project is licensed under the MIT License.
