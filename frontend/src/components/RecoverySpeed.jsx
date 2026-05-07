/**
 * Recovery Speed Component
 * Shows habit recovery speed indicator
 */
import { Gauge } from 'lucide-react';

export default function RecoverySpeed({ recoverySpeed }) {
    // Fallback
    const speed = recoverySpeed || 'Moderate';

    const getSpeedColor = () => {
        switch (speed) {
            case 'Faster than average':
                return 'text-green-700 bg-green-50';
            case 'Slower than average':
                return 'text-amber-700 bg-amber-50';
            default:
                return 'text-gray-700 bg-gray-50';
        }
    };

    return (
        <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${getSpeedColor()}`}>
            <Gauge className="h-4 w-4" />
            <span className="text-sm font-medium">
                Recovery speed: {speed}
            </span>
        </div>
    );
}
