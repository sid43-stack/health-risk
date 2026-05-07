/**
 * Risk Card Component
 * Enhanced with icons, animations, and interactive hover effects
 */
import { Heart, Moon, Brain, Activity } from 'lucide-react';
import RiskBadge from './RiskBadge';

// Icon mapping for different risk types
const RISK_ICONS = {
    'Heart Health Risk': Heart,
    'Sleep Health Risk': Moon,
    'Mental Burnout Risk': Brain,
    'Diabetes Risk': Activity,
};

export default function RiskCard({ title, level, confidence, explanation }) {
    const IconComponent = RISK_ICONS[title] || Heart;

    return (
        <div className="bg-white rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 border border-gray-100">
            {/* Header with Icon */}
            <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="p-2 bg-medical-blue/10 rounded-lg">
                            <IconComponent className="h-5 w-5 text-medical-blue" />
                        </div>
                        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
                    </div>
                </div>
            </div>

            {/* Risk Badge */}
            <div className="mb-4">
                <RiskBadge level={level} />
            </div>

            {/* Confidence Meter */}
            <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-gray-600">Confidence</span>
                    <span className="text-sm font-medium text-gray-800">{confidence}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                        className="bg-medical-blue h-2 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${confidence}%` }}
                    />
                </div>
            </div>

            {/* Explanation */}
            <p className="text-sm text-gray-600 leading-relaxed">{explanation}</p>
        </div>
    );
}
