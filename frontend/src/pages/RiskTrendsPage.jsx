/**
 * Risk Trends Page
 * Connected to GET /api/risk-trends. Demo mode uses ?demo=true.
 * Fallback: demo/sample chart data if API unavailable.
 */
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingUp, TrendingDown, Minus, BarChart3 } from 'lucide-react';
import Card from '../components/Card';
import LoadingSpinner from '../components/LoadingSpinner';
import DemoModeToggle from '../components/DemoModeToggle';
import Button from '../components/Button';
import { useDemo } from '../context/DemoContext';
import { fetchRiskTrends } from '../services/api';
import { normalizeRiskTrends } from '../utils/apiNormalizers';
import { generateDemoData } from '../utils/demoData';

function getFallbackTrendsData() {
  const demo = generateDemoData().riskTrends;
  return {
    trend: demo?.trend ?? 'Stable',
    data: demo?.data ?? [
      { date: 'Day 1', riskScore: 45 },
      { date: 'Day 2', riskScore: 42 },
      { date: 'Day 3', riskScore: 48 },
      { date: 'Day 4', riskScore: 44 },
      { date: 'Day 5', riskScore: 46 },
    ],
  };
}

export default function RiskTrendsPage() {
  const navigate = useNavigate();
  const { isDemoMode, setIsDemoMode } = useDemo();
  const [loading, setLoading] = useState(true);
  const [trendsData, setTrendsData] = useState(null);

  useEffect(() => {
    loadTrendsData();
  }, [isDemoMode]);

  const loadTrendsData = async () => {
    setLoading(true);
    try {
      const data = await fetchRiskTrends(isDemoMode);
      const normalized = normalizeRiskTrends(data);
      setTrendsData(normalized);
    } catch {
      setTrendsData(getFallbackTrendsData());
    } finally {
      setLoading(false);
    }
  };

  const getTrendLabel = (trend) => {
    if (!trend) return 'Stable';
    const t = String(trend).toLowerCase();
    if (t.includes('improv')) return 'Improving';
    if (t.includes('wors')) return 'Worsening';
    return 'Stable';
  };

  const getTrendColor = (trendLabel) => {
    switch (trendLabel) {
      case 'Improving':
        return 'text-green-600 bg-green-50 border-green-200';
      case 'Worsening':
        return 'text-red-600 bg-red-50 border-red-200';
      default:
        return 'text-gray-600 bg-gray-50 border-gray-200';
    }
  };

  const getTrendIcon = (trendLabel) => {
    switch (trendLabel) {
      case 'Improving':
        return <TrendingUp className="h-5 w-5" />;
      case 'Worsening':
        return <TrendingDown className="h-5 w-5" />;
      default:
        return <Minus className="h-5 w-5" />;
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <LoadingSpinner message="Loading trend data..." />
      </div>
    );
  }

  const trendLabel = getTrendLabel(trendsData?.trend);
  const trendColorClass = getTrendColor(trendLabel);
  const trendIcon = getTrendIcon(trendLabel);
  const chartData = trendsData?.data ?? [];

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl bg-gradient-to-br from-blue-50 via-indigo-50 to-transparent">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-2 bg-medical-blue/10 rounded-lg">
          <BarChart3 className="h-6 w-6 text-medical-blue" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Risk Trends</h1>
      </div>
      <p className="text-gray-600 mb-8">Track how your health risks change over time</p>

      <Card className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl font-semibold text-gray-800 mb-1">Overall Trend</h2>
            <p className="text-gray-600">Based on your recent health data</p>
          </div>
          <div className={`px-4 py-2 rounded-lg font-semibold border flex items-center gap-2 ${trendColorClass}`}>
            {trendIcon}
            {trendLabel}
          </div>
        </div>
      </Card>

      <Card>
        <h2 className="text-xl font-semibold text-gray-800 mb-6">Risk Score Over Time</h2>

        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
                label={{ value: 'Risk Score', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '12px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="riskScore"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 5 }}
                activeDot={{ r: 7 }}
                name="Risk Score"
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <div className="text-center py-12 text-gray-500">
            <p>No trend data available yet. Submit more health data to see trends.</p>
          </div>
        )}
      </Card>

      <div className="mt-8 flex gap-4 justify-center">
        <Button onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </Button>
        <Button onClick={() => navigate('/simulate')} variant="secondary">
          Simulate Changes
        </Button>
      </div>

      <DemoModeToggle
        isDemo={isDemoMode}
        onToggle={() => setIsDemoMode(!isDemoMode)}
      />
    </div>
  );
}
