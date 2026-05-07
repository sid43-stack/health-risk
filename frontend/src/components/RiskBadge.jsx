/**
 * Risk Badge Component
 * Displays color-coded risk levels: Low (green), Medium (amber), High (muted red)
 */
export default function RiskBadge({ level }) {
    const styles = {
        Low: 'bg-green-100 text-green-800 border-green-300',
        Medium: 'bg-amber-100 text-amber-800 border-amber-300',
        High: 'bg-red-100 text-red-700 border-red-300',
    };

    return (
        <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold border ${styles[level] || styles.Low}`}>
            {level} Risk
        </span>
    );
}
