/**
 * Risk Dashboard Page
 * Connected to GET /api/risk-summary and GET /api/alerts.
 * Demo mode: API called with ?demo=true; on failure uses fallback so UI stays stable.
 */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, BarChart3, Sliders } from 'lucide-react';
import RiskCard from '../components/RiskCard';
import LoadingSpinner from '../components/LoadingSpinner';
import DoctorModal from '../components/DoctorModal';
import HealthSnapshot from '../components/HealthSnapshot';
import WhyThisChanged from '../components/WhyThisChanged';
import ContradictionPanel from '../components/ContradictionPanel';
import PopulationSignal from '../components/PopulationSignal';
import RecoverySpeed from '../components/RecoverySpeed';
import DecisionSupportSummary from '../components/DecisionSupportSummary';
import DemoModeToggle from '../components/DemoModeToggle';
import Button from '../components/Button';
import { useDemo } from '../context/DemoContext';
import { fetchRiskSummary, fetchAlerts } from '../services/api';
import { normalizeRiskSummary } from '../utils/apiNormalizers';
import { generateDemoData } from '../utils/demoData';

/** Fallback dashboard data when API is unavailable */
function getFallbackRiskData() {
  const demo = generateDemoData().riskSummary;
  return {
    ...demo,
    overallRisk: demo.overallRisk ?? 'Medium',
    trend: demo.trend ?? 'Stable',
    dataPoints: demo.dataPoints ?? 0,
    risks: demo.risks ?? [],
    riskDrivers: demo.riskDrivers ?? [],
    hasContradictions: demo.hasContradictions ?? false,
    contradictionMessage: demo.contradictionMessage ?? '',
    populationSignal: demo.populationSignal ?? '',
    recoverySpeed: demo.recoverySpeed ?? 'Average',
  };
}

export default function RiskDashboardPage() {
  const navigate = useNavigate();
  const { isDemoMode, setIsDemoMode } = useDemo();
  const [loading, setLoading] = useState(true);
  const [riskData, setRiskData] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [showDoctorModal, setShowDoctorModal] = useState(false);

  useEffect(() => {
    loadRiskData();
  }, [isDemoMode]);

  const loadRiskData = async () => {
    setLoading(true);

    try {
      const data = await fetchRiskSummary(isDemoMode);
      const normalized = normalizeRiskSummary(data);
      setRiskData(normalized);
    } catch {
      setRiskData(getFallbackRiskData());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (riskData === null) return;

    let cancelled = false;
    async function loadAlerts() {
      try {
        const res = await fetchAlerts(isDemoMode);
        if (!cancelled) {
          setAlerts(res);
          if (res?.hasHighRisk === true) setShowDoctorModal(true);
        }
      } catch {
        if (!cancelled) setAlerts(null);
      }
    }
    loadAlerts();
    return () => { cancelled = true; };
  }, [riskData, isDemoMode]);

  const overallRisk =
    riskData?.overallRisk ??
    (() => {
      const risks = riskData?.risks ?? [];
      const high = risks.filter((r) => r.level === 'High').length;
      const medium = risks.filter((r) => r.level === 'Medium').length;
      if (high > 0) return 'High';
      if (medium > 0) return 'Medium';
      return 'Low';
    })();

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <LoadingSpinner message="Loading your risk assessment..." />
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl bg-gradient-to-br from-green-50 via-blue-50 to-transparent">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Your Risk Dashboard</h1>
        <p className="text-gray-600">Overview of your current health risk levels</p>
      </div>

      <div className="mb-6">
        <HealthSnapshot
          overallRisk={overallRisk}
          trend={riskData?.trend ?? 'Stable'}
          dataPoints={riskData?.dataPoints ?? 1}
        />
        {riskData?.recoverySpeed && (
          <div className="mt-4">
            <RecoverySpeed recoverySpeed={riskData.recoverySpeed} />
          </div>
        )}
      </div>

      {/* Decision Support Summary */}
      <div className="mb-6">
        <DecisionSupportSummary />
      </div>

      {riskData?.populationSignal && (
        <div className="mb-6">
          <PopulationSignal populationSignal={riskData.populationSignal} />
        </div>
      )}

      {riskData?.hasContradictions && (
        <div className="mb-6">
          <ContradictionPanel
            hasContradictions={riskData.hasContradictions}
            message={riskData.contradictionMessage}
          />
        </div>
      )}

      <div className="mb-8">
        <h2 className="text-xl font-semibold text-gray-800 mb-4">Risk Breakdown</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {riskData?.risks?.map((risk, index) => (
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

      {riskData?.riskDrivers && riskData.riskDrivers.length > 0 && (
        <div className="mb-8">
          <WhyThisChanged riskDrivers={riskData.riskDrivers} />
        </div>
      )}

      <div className="flex flex-wrap gap-4 justify-center">
        <Button onClick={() => navigate('/trends')} className="flex items-center gap-2">
          <TrendingUp className="h-4 w-4" />
          View Risk Trends
        </Button>
        <Button onClick={() => navigate('/simulate')} variant="secondary" className="flex items-center gap-2">
          <Sliders className="h-4 w-4" />
          Simulate Lifestyle Changes
        </Button>
        <Button onClick={() => navigate('/input')} variant="secondary" className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4" />
          Update Health Data
        </Button>
      </div>

      <DoctorModal
        isOpen={showDoctorModal}
        onClose={() => setShowDoctorModal(false)}
        recommendation={alerts?.recommendation}
      />

      <DemoModeToggle
        isDemo={isDemoMode}
        onToggle={() => setIsDemoMode(!isDemoMode)}
      />
    </div>
  );
}
