/**
 * Health Snapshot Component
 * Displays overall health risk summary at the top of the dashboard
 */
import { TrendingUp, TrendingDown, Minus, Database } from 'lucide-react';

export default function HealthSnapshot({ overallRisk, trend, dataPoints = 0 }) {
    // Determine colors and styles based on risk level
    const riskStyles = {
        Low: {
            bg: 'bg-green-50',
            border: 'border-green-200',
            badge: 'bg-green-100 text-green-800',
            icon: 'text-green-600',
        },
        Medium: {
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            badge: 'bg-amber-100 text-amber-800',
            icon: 'text-amber-600',
        },
        High: {
            bg: 'bg-red-50',
            border: 'border-red-200',
            badge: 'bg-red-100 text-red-700',
            icon: 'text-red-600',
        },
    };

    const trendIcons = {
        Improving: <TrendingUp className="h-5 w-5 text-green-600" />,
        Worsening: <TrendingDown className="h-5 w-5 text-red-600" />,
        Stable: <Minus className="h-5 w-5 text-gray-600" />,
    };

    const currentStyle = riskStyles[overallRisk] || riskStyles.Medium;
    const trendIcon = trendIcons[trend] || trendIcons.Stable;

    return (
        <div className={`${currentStyle.bg} border ${currentStyle.border} rounded-xl p-6 transition-all duration-300 hover:shadow-lg`}>
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Health Snapshot</h2>

            <div className="grid md:grid-cols-3 gap-6">
                {/* Overall Risk Level */}
                <div className="flex items-start">
                    <div className={`p-2 rounded-lg ${currentStyle.badge} mr-3`}>
                        <svg className={`h-6 w-6 ${currentStyle.icon}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Overall Risk</p>
                        <p className={`text-xl font-bold ${currentStyle.icon}`}>{overallRisk || 'Medium'}</p>
                    </div>
                </div>

                {/* Trend */}
                <div className="flex items-start">
                    <div className="p-2 rounded-lg bg-gray-100 mr-3">
                        {trendIcon}
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Trend</p>
                        <p className="text-xl font-bold text-gray-800">{trend || 'Stable'}</p>
                    </div>
                </div>

                {/* Data Points */}
                <div className="flex items-start">
                    <div className="p-2 rounded-lg bg-blue-100 mr-3">
                        <Database className="h-5 w-5 text-blue-600" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-600">Data Points</p>
                        <p className="text-xl font-bold text-gray-800">{dataPoints}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
