/**
 * Future Snapshot Component
 * Shows 30-day lifestyle projection
 */
import { Calendar, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function FutureSnapshot({ futureSnapshot }) {
    // Fallback data
    const defaultSnapshot = {
        trajectory: 'Stable',
        insights: [
            'Burnout risk likely to remain moderate',
            'Sleep stability may improve with current patterns',
            'Recovery speed expected to be moderate'
        ]
    };

    const snapshot = futureSnapshot || defaultSnapshot;

    const getTrendIcon = () => {
        switch (snapshot.trajectory) {
            case 'Improving':
                return <TrendingDown className="h-5 w-5 text-green-600" />;
            case 'Worsening':
                return <TrendingUp className="h-5 w-5 text-red-600" />;
            default:
                return <Minus className="h-5 w-5 text-gray-600" />;
        }
    };

    const getTrendColor = () => {
        switch (snapshot.trajectory) {
            case 'Improving':
                return 'bg-green-50 border-green-200';
            case 'Worsening':
                return 'bg-red-50 border-red-200';
            default:
                return 'bg-gray-50 border-gray-200';
        }
    };

    return (
        <div className={`${getTrendColor()} border rounded-xl p-6 transition-all duration-300`}>
            <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Calendar className="h-5 w-5 text-medical-blue" />
                </div>
                <div>
                    <h2 className="text-lg font-semibold text-gray-800">If This Lifestyle Continues (30 Days)</h2>
                    <p className="text-sm text-gray-600">Projected risk trajectory</p>
                </div>
            </div>

            <div className="flex items-center gap-2 mb-4 p-3 bg-white rounded-lg">
                {getTrendIcon()}
                <span className="font-semibold text-gray-800">
                    Trajectory: {snapshot.trajectory}
                </span>
            </div>

            <div className="space-y-2">
                {snapshot.insights?.map((insight, index) => (
                    <div key={index} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="text-medical-blue mt-1">•</span>
                        <span>{insight}</span>
                    </div>
                ))}
            </div>

            <p className="text-xs text-gray-500 mt-4 italic">
                These are projections based on current patterns, not medical predictions.
            </p>
        </div>
    );
}
