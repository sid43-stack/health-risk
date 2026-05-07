/**
 * Profile Dropdown Component
 * Navigation menu for user profile and actions
 */
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserCircle, User, Trash2 } from 'lucide-react';
import { useDemo } from '../context/DemoContext';
import ConfirmationModal from './ConfirmationModal';

export default function ProfileDropdown() {
    const [isOpen, setIsOpen] = useState(false);
    const [showClearModal, setShowClearModal] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();
    const { setIsDemoMode } = useDemo();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const handleClearData = () => {
        // Close dropdown
        setIsOpen(false);
        // Show confirmation modal
        setShowClearModal(true);
    };

    const confirmClearData = async () => {
        try {
            // Call backend to clear in-memory data
            const response = await fetch('http://localhost:5001/api/clear-data', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' }
            });

            const result = await response.json();

            // Turn off demo mode
            setIsDemoMode(false);

            // Clear all frontend storage
            localStorage.clear();
            sessionStorage.clear();

            // Navigate to landing page
            navigate('/');

            // Log success message
            if (result.success) {
                console.log('✅', result.message);
            }

        } catch (error) {
            console.error('Error clearing data:', error);
            // Even if backend fails, still clear frontend
            setIsDemoMode(false);
            localStorage.clear();
            sessionStorage.clear();
            navigate('/');
        }
    };

    return (
        <>
            <div className="relative" ref={dropdownRef}>
                {/* Avatar Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200 border-2 border-gray-300 flex items-center justify-center transition-colors"
                    aria-label="Profile menu"
                    title="Profile"
                >
                    <UserCircle className="h-6 w-6 text-gray-600" />
                </button>

                {/* Dropdown Menu */}
                {isOpen && (
                    <div className="absolute right-0 top-12 w-48 bg-white shadow-lg border border-gray-200 rounded-lg z-50 overflow-hidden animate-fade-in">
                        {/* Profile Item */}
                        <button
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 flex items-start gap-3"
                            onClick={() => setIsOpen(false)}
                            title="Profile features coming soon"
                        >
                            <User className="h-5 w-5 text-gray-500 flex-shrink-0 mt-0.5" />
                            <div>
                                <div className="text-sm font-medium text-gray-700">Profile</div>
                                <div className="text-xs text-gray-500 mt-0.5">Coming soon</div>
                            </div>
                        </button>

                        {/* Clear Data Item */}
                        <button
                            className="w-full px-4 py-3 text-left hover:bg-red-50 transition-colors flex items-center gap-3"
                            onClick={handleClearData}
                        >
                            <Trash2 className="h-5 w-5 text-red-600 flex-shrink-0" />
                            <span className="text-sm font-medium text-red-600">Clear Data</span>
                        </button>
                    </div>
                )}
            </div>

            {/* Clear Data Confirmation Modal */}
            <ConfirmationModal
                isOpen={showClearModal}
                onClose={() => setShowClearModal(false)}
                onConfirm={confirmClearData}
                title="Clear All Data?"
                message="This will clear all your health data and reset your dashboard. This action cannot be undone."
                confirmText="Clear Data"
                confirmVariant="danger"
            />
        </>
    );
}
