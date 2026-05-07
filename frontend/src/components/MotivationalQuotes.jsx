/**
 * Motivational Quotes Component
 * Inspirational health wisdom section
 */
import { Heart, TrendingUp, Sparkles } from 'lucide-react';

export default function MotivationalQuotes({ className = '' }) {
    const quotes = [
        {
            text: 'Awareness is the first step toward prevention.',
            icon: Sparkles,
            color: 'text-purple-600',
            bg: 'bg-purple-50'
        },
        {
            text: 'Small daily choices shape long-term health.',
            icon: TrendingUp,
            color: 'text-blue-600',
            bg: 'bg-blue-50'
        },
        {
            text: 'Health is not about perfection, but consistency.',
            icon: Heart,
            color: 'text-rose-600',
            bg: 'bg-rose-50'
        }
    ];

    return (
        <div className={`bg-gradient-to-r from-teal-50 to-blue-50 rounded-xl p-8 ${className}`}>
            <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                Small Habits, Big Impact
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
                {quotes.map((quote, index) => {
                    const IconComponent = quote.icon;
                    return (
                        <div
                            key={index}
                            className="bg-white/80 backdrop-blur-sm rounded-lg p-6 text-center shadow-md hover:shadow-lg transition-shadow"
                        >
                            <div className={`inline-flex p-3 ${quote.bg} rounded-full mb-4`}>
                                <IconComponent className={`h-6 w-6 ${quote.color}`} />
                            </div>
                            <p className="text-gray-700 italic leading-relaxed">
                                "{quote.text}"
                            </p>
                        </div>
                    );
                })}
            </div>

            <p className="text-center text-sm text-gray-600 mt-6">
                Your journey to better health starts with awareness and small, consistent steps.
            </p>
        </div>
    );
}
