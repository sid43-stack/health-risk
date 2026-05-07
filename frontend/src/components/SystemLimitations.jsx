/**
 * System Limitations Component
 * Clearly states what the system does NOT do
 */
import { Shield, XCircle } from 'lucide-react';

export default function SystemLimitations({ className = '' }) {
    const limitations = [
        'Does not diagnose medical conditions',
        'Does not replace healthcare professionals',
        'Does not provide treatment or medication advice',
        'Does not use personal identifiers or location data'
    ];

    return (
        <div className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 ${className}`}>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-gray-100 rounded-lg">
                    <Shield className="h-6 w-6 text-gray-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">
                    What This System Does Not Do
                </h2>
            </div>

            <div className="space-y-4">
                {limitations.map((limitation, index) => (
                    <div key={index} className="flex items-start gap-3">
                        <XCircle className="h-5 w-5 text-gray-400 flex-shrink-0 mt-0.5" />
                        <p className="text-gray-700">{limitation}</p>
                    </div>
                ))}
            </div>

            <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <p className="text-sm text-green-800">
                    <strong>Our Commitment:</strong> This system is designed to promote awareness and support preventive health practices,
                    always in conjunction with professional medical guidance.
                </p>
            </div>
        </div>
    );
}
