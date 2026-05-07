/**
 * Reusable Card Component
 */
export default function Card({ children, className = '' }) {
    return (
        <div className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-6 ${className}`}>
            {children}
        </div>
    );
}
