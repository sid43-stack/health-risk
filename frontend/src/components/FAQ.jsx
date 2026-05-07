/**
 * FAQ Component
 * Frequently Asked Questions with accordion functionality
 */
import { HelpCircle, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ({ className = '' }) {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: 'Is this a medical diagnosis?',
            answer: 'No. This system provides preventive awareness and risk trends only. It is not a substitute for professional medical diagnosis or treatment.'
        },
        {
            question: 'How accurate are the results?',
            answer: 'The system focuses on directional patterns and trends, not precise predictions. Results are based on lifestyle factors and should be interpreted as general guidance.'
        },
        {
            question: 'Is my data safe?',
            answer: 'Yes. Your data remains under your control and is stored locally. We do not share, sell, or use personal identifiers or location data.'
        }
    ];

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className={`bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 ${className}`}>
            <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-indigo-100 rounded-lg">
                    <HelpCircle className="h-6 w-6 text-indigo-600" />
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">
                    Frequently Asked Questions
                </h2>
            </div>

            <div className="space-y-3">
                {faqs.map((faq, index) => (
                    <div
                        key={index}
                        className="border border-gray-200 rounded-lg overflow-hidden transition-all"
                    >
                        <button
                            onClick={() => toggleFAQ(index)}
                            className="w-full px-6 py-4 flex items-center justify-between bg-white hover:bg-gray-50 transition-colors text-left"
                        >
                            <span className="font-medium text-gray-900">{faq.question}</span>
                            <ChevronDown
                                className={`h-5 w-5 text-gray-500 transition-transform ${openIndex === index ? 'transform rotate-180' : ''
                                    }`}
                            />
                        </button>
                        {openIndex === index && (
                            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                                <p className="text-gray-700">{faq.answer}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
