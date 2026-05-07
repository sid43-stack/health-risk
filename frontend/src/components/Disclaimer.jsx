/**
 * Simple Disclaimer Component (Subtle, Non-Intrusive)
 * Used only in landing page and footer
 */
export default function Disclaimer({ className = '', subtle = false }) {
    if (subtle) {
        // Minimal text-only version for footer
        return (
            <p className={`text-xs text-gray-500 ${className}`}>
                This system provides risk awareness only, not medical diagnosis. Consult a healthcare professional for medical advice.
            </p>
        );
    }

    // Soft version for landing page (no yellow background)
    return (
        <div className={`bg-blue-50 border-l-4 border-blue-300 p-4 rounded ${className}`}>
            <div className="flex items-start">
                <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                </div>
                <div className="ml-3">
                    <p className="text-sm text-blue-800">
                        This system provides preventive risk awareness and does not diagnose medical conditions.
                        Please consult a healthcare professional for personalized medical advice.
                    </p>
                </div>
            </div>
        </div>
    );
}
