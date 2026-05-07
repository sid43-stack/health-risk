/**
 * Loading Spinner Component
 */
export default function LoadingSpinner({ message = 'Loading...' }) {
    return (
        <div className="flex flex-col items-center justify-center min-h-[200px]">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-medical-blue"></div>
            <p className="mt-4 text-gray-600">{message}</p>
        </div>
    );
}
