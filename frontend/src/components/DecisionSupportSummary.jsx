/**
 * Decision Support Summary Component
 * Informational card explaining the system's role in decision support
 */
import { Info } from 'lucide-react';

export default function DecisionSupportSummary() {
    return (
        <div className="bg-blue-50/50 border-l-4 border-blue-400 rounded-lg p-6">
            <div className="flex items-start gap-3">
                <div className="p-2 bg-blue-100 rounded-lg flex-shrink-0">
                    <Info className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Decision Support Summary
                    </h3>
                    <p className="text-gray-700 leading-relaxed">
                        Based on recent lifestyle patterns, this summary highlights areas that may benefit from attention.
                        It is intended to support informed discussions and awareness, not medical decision-making.
                    </p>
                </div>
            </div>
        </div>
    );
}
