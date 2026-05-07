/**
 * Global Footer Component
 * Privacy and subtle non-diagnostic information
 */
import Disclaimer from './Disclaimer';

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-gray-300 py-8 mt-auto">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="grid md:grid-cols-3 gap-6 text-sm mb-4">
                    <div>
                        <h3 className="font-semibold text-white mb-2">Privacy First</h3>
                        <p>Your health data is stored locally and never shared without your consent.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white mb-2">User Controlled</h3>
                        <p>You have full control over your data. Delete or export it anytime.</p>
                    </div>
                    <div>
                        <h3 className="font-semibold text-white mb-2">For Awareness</h3>
                        <p>This tool helps you understand lifestyle-related health risks for prevention.</p>
                    </div>
                </div>

                {/* Subtle disclaimer */}
                <div className="pt-4 border-t border-gray-700">
                    <Disclaimer subtle className="text-center" />
                </div>

                <div className="mt-4 text-center text-xs">
                    <p>&copy; 2026 Preventive Health Risk Indicator. For educational purposes only.</p>
                </div>
            </div>
        </footer>
    );
}
