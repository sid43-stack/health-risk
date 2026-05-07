/**
 * Contradiction Panel Component
 * Shows when conflicting signals are detected
 */
import { AlertCircle } from 'lucide-react';

export default function ContradictionPanel({ hasContradictions, message }) {
    // Don't render if no contradictions
    if (!hasContradictions) return null;

    const defaultMessage = "Sleep improved, but stress and inactivity worsened. Overall risk remains stable.";

    return (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
            <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                    <AlertCircle className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                    <h3 className="text-sm font-semibold text-blue-900 mb-1">
                        Contradicting Signals Detected
                    </h3>
                    <p className="text-sm text-blue-800">
                        {message || defaultMessage}
                    </p>
                </div>
            </div>
        </div>
    );
}
