/**
 * Why This Changed Component
 * Displays risk drivers explaining what factors changed
 */
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function WhyThisChanged({ riskDrivers = [] }) {
    // Fallback data if backend doesn't provide
    const defaultDrivers = [
        { factor: 'Sleep patterns', change: 'stable', description: 'Sleep remained within healthy range' },
        { factor: 'Physical activity', change: 'improved', description: 'Daily steps increased this week' },
        { factor: 'Stress levels', change: 'worsened', description: 'Stress remained high with low activity' }
    ];

    const drivers = riskDrivers.length > 0 ? riskDrivers : defaultDrivers;

    const getIcon = (change) => {
        switch (change) {
            case 'improved':
                return <TrendingDown className="h-4 w-4 text-green-600" />;
            case 'worsened':
                return <TrendingUp className="h-4 w-4 text-red-600" />;
            default:
                return <Minus className="h-4 w-4 text-gray-600" />;
        }
    };

    const getColorClass = (change) => {
        switch (change) {
            case 'improved':
                return 'text-green-700';
            case 'worsened':
                return 'text-red-700';
            default:
                return 'text-gray-700';
        }
    };

    return (
        <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Why Your Risk Changed</h2>

            <div className="space-y-3">
                {drivers.map((driver, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className="mt-0.5">
                            {getIcon(driver.change)}
                        </div>
                        <div className="flex-1">
                            <p className={`text-sm font-medium ${getColorClass(driver.change)}`}>
                                {driver.factor}
                            </p>
                            <p className="text-sm text-gray-600 mt-1">
                                {driver.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
