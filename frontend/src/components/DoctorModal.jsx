/**
 * Doctor Recommendation Modal
 * Shown only when GET /api/alerts returns hasHighRisk === true.
 * Displays backend recommendation when provided; calm, informational tone.
 */
export default function DoctorModal({ isOpen, onClose, recommendation }) {
    if (!isOpen) return null;

    const message = recommendation || 'Your assessment shows elevated risk levels in one or more areas. Consider discussing your lifestyle and symptoms with a healthcare provider for personalized advice.';

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
                <div className="flex items-start mb-4">
                    <div className="flex-shrink-0">
                        <svg className="h-8 w-8 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                        </svg>
                    </div>
                    <div className="ml-3 flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                            Preventive Guidance Recommended
                        </h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            {message}
                        </p>
                    </div>
                </div>

                <div className="bg-blue-50 border-l-4 border-blue-400 p-3 mb-4 rounded">
                    <p className="text-xs text-blue-800">
                        <strong>Remember:</strong> This is not a diagnosis. Early consultation can help
                        you take preventive measures to maintain your health.
                    </p>
                </div>

                <div className="flex justify-end gap-3">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors"
                    >
                        Understood
                    </button>
                </div>
            </div>
        </div>
    );
}
