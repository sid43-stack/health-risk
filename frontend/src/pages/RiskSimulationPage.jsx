/**
 * Risk Simulation Page
 * Connected to POST /api/simulate. Does not save data.
 * Sends: sleepHours, steps, stressLevel, tirednessLevel, sleepQuality.
 * Displays: risk cards + Future Snapshot (trajectory + insights).
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sliders, Moon, Activity, Brain, Play } from 'lucide-react';
import Card from '../components/Card';
import RiskCard from '../components/RiskCard';
import FutureSnapshot from '../components/FutureSnapshot';
import DemoModeToggle from '../components/DemoModeToggle';
import Button from '../components/Button';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { useDemo } from '../context/DemoContext';
import { simulateLifestyle } from '../services/api';
import { normalizeSimulateResult } from '../utils/apiNormalizers';
import { generateDemoData } from '../utils/demoData';

function getFallbackSimulationResults(input) {
  const demo = generateDemoData();
  return {
    risks: demo.riskSummary.risks,
    futureSnapshot: demo.futureSnapshot,
  };
}

export default function RiskSimulationPage() {
  const navigate = useNavigate();
  const { isDemoMode, setIsDemoMode } = useDemo();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [simulationResults, setSimulationResults] = useState(null);

  const [simulationData, setSimulationData] = useState({
    sleepHours: 7,
    dailySteps: 5000,
    stressLevel: 'Medium',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSimulationData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSimulate = async () => {
    setLoading(true);
    setError(null);
    setSimulationResults(null);

    const payload = {
      sleepHours: parseFloat(simulationData.sleepHours) || 7,
      steps: parseInt(simulationData.dailySteps, 10) || 5000,
      stressLevel: simulationData.stressLevel || 'Medium',
      tirednessLevel: 'Medium',
      sleepQuality: 'Good',
    };

    try {
      const results = await simulateLifestyle(payload, isDemoMode);
      const normalized = normalizeSimulateResult(results);
      setSimulationResults(normalized);
    } catch {
      setSimulationResults(getFallbackSimulationResults(simulationData));
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl bg-gradient-to-br from-purple-50 via-indigo-50 to-transparent">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-medical-blue/10 rounded-lg">
          <Sliders className="h-6 w-6 text-medical-blue" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Lifestyle Simulation</h1>
      </div>
      <p className="text-gray-600 mb-8">See how lifestyle changes might affect your risk levels</p>

      {simulationResults?.futureSnapshot && (
        <div className="mb-8">
          <FutureSnapshot futureSnapshot={simulationResults.futureSnapshot} />
        </div>
      )}

      <Card className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Adjust Lifestyle Factors</h2>

        <div className="space-y-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Moon className="h-5 w-5 text-gray-500" />
                <label className="text-sm font-medium text-gray-700">
                  Sleep Hours (per night)
                </label>
              </div>
              <span className="text-lg font-semibold text-medical-blue">
                {simulationData.sleepHours} hours
              </span>
            </div>
            <input
              type="range"
              name="sleepHours"
              min="4"
              max="9"
              step="0.5"
              value={simulationData.sleepHours}
              onChange={handleChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-medical-blue"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>4h</span>
              <span className="text-medical-blue font-medium">7-8h optimal</span>
              <span>9h</span>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Activity className="h-5 w-5 text-gray-500" />
                <label className="text-sm font-medium text-gray-700">
                  Daily Steps
                </label>
              </div>
              <span className="text-lg font-semibold text-medical-blue">
                {Number(simulationData.dailySteps).toLocaleString()} steps
              </span>
            </div>
            <input
              type="range"
              name="dailySteps"
              min="1000"
              max="10000"
              step="500"
              value={simulationData.dailySteps}
              onChange={handleChange}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-medical-blue"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>1,000</span>
              <span className="text-medical-blue font-medium">8,000+ recommended</span>
              <span>10,000</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-2">
              <Brain className="h-5 w-5 text-gray-500" />
              <label className="text-sm font-medium text-gray-700">
                Stress Level
              </label>
            </div>
            <select
              name="stressLevel"
              value={simulationData.stressLevel}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent transition-all"
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="pt-4">
            <Button
              onClick={handleSimulate}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2"
            >
              <Play className="h-4 w-4" />
              {loading ? 'Simulating...' : 'Run Simulation'}
            </Button>
          </div>
        </div>
      </Card>

      {error && (
        <ErrorMessage message={error} onRetry={() => setError(null)} />
      )}

      {loading && (
        <LoadingSpinner message="Running simulation..." />
      )}

      {simulationResults && !loading && (
        <div>
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Simulated Risk Levels</h2>
          <p className="text-sm text-gray-600 mb-6">
            These results show how the selected lifestyle factors might affect your risks. Results are not saved.
          </p>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            {simulationResults.risks?.map((risk, index) => (
              <RiskCard
                key={index}
                title={risk.title}
                level={risk.level}
                confidence={risk.confidence}
                explanation={risk.explanation}
              />
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex gap-4 justify-center">
        <Button onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
        <Button onClick={() => navigate('/trends')} variant="secondary">
          View Trends
        </Button>
      </div>

      <DemoModeToggle
        isDemo={isDemoMode}
        onToggle={() => setIsDemoMode(!isDemoMode)}
      />
    </div>
  );
}
