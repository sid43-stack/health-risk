/**
 * Population Signal Component
 * Shows anonymous population-level risk trends
 */
import { Users } from 'lucide-react';

export default function PopulationSignal({ populationSignal }) {
    // Fallback data
    const defaultSignal = "In similar age and lifestyle groups, sleep risk is rising this week.";

    const signal = populationSignal || defaultSignal;

    return (
        <div className="bg-indigo-50 border border-indigo-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                    <Users className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-indigo-900 mb-1">
                        Population Risk Signal (Anonymous)
                    </h3>
                    <p className="text-sm text-indigo-800">
                        {signal}
                    </p>
                    <p className="text-xs text-indigo-600 mt-2">
                        Aggregated from anonymous, non-identifiable data
                    </p>
                </div>
            </div>
        </div>
    );
}
