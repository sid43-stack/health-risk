/**
 * Demo Mode Toggle Component
 * Allows toggling demo data for presentation
 */
import { GraduationCap } from 'lucide-react';

export default function DemoModeToggle({ isDemo, onToggle }) {
    return (
        <div className="fixed bottom-6 right-6 z-50">
            <button
                onClick={onToggle}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium shadow-lg transition-all duration-200 ${isDemo
                        ? 'bg-purple-600 text-white hover:bg-purple-700'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
            >
                <GraduationCap className="h-5 w-5" />
                <span>Demo Mode {isDemo ? 'ON' : 'OFF'}</span>
            </button>

            {isDemo && (
                <div className="mt-2 bg-purple-100 border border-purple-300 rounded-lg p-3 text-xs text-purple-900">
                    <p className="font-semibold mb-1">Demo Mode Active</p>
                    <p>Showing mock lifestyle data with simulated trends</p>
                </div>
            )}
        </div>
    );
}
