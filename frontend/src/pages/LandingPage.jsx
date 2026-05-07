/**
 * Landing Page
 * Clean introduction with subtle disclaimer, no yellow banners
 */
import { useNavigate } from 'react-router-dom';
import { Heart, TrendingUp, Sliders, Shield, ArrowRight } from 'lucide-react';
import Button from '../components/Button';
import Disclaimer from '../components/Disclaimer';
import SystemLimitations from '../components/SystemLimitations';
import FAQ from '../components/FAQ';
import MotivationalQuotes from '../components/MotivationalQuotes';

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-teal-50 to-white">
            <div className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
                {/* Hero Section */}
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-6">
                        <div className="p-4 bg-medical-blue/10 rounded-2xl">
                            <Heart className="h-12 w-12 text-medical-blue" />
                        </div>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Preventive Health Risk Indicator
                    </h1>
                    <p className="text-xl text-gray-600 mb-4">
                        Early Warning for Lifestyle-Related Health Risks
                    </p>
                    <p className="text-sm text-gray-500 max-w-2xl mx-auto">
                        Understand potential health risks based on your lifestyle. This tool provides preventive risk awareness, not medical diagnosis.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="bg-white/80 backdrop-blur-sm rounded-xl shadow-lg p-8 mb-8">
                    <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
                        How It Helps You
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                        <div className="flex items-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="p-2 bg-green-100 rounded-lg mr-4">
                                <Heart className="h-6 w-6 text-green-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 mb-1">Risk Awareness</h3>
                                <p className="text-sm text-gray-600">Understand your health risk levels across multiple dimensions</p>
                            </div>
                        </div>

                        <div className="flex items-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="p-2 bg-blue-100 rounded-lg mr-4">
                                <TrendingUp className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 mb-1">Trend Tracking</h3>
                                <p className="text-sm text-gray-600">Monitor how your risks change over time with visual charts</p>
                            </div>
                        </div>

                        <div className="flex items-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="p-2 bg-purple-100 rounded-lg mr-4">
                                <Sliders className="h-6 w-6 text-purple-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 mb-1">Lifestyle Simulation</h3>
                                <p className="text-sm text-gray-600">See how changes in sleep, activity, and stress affect your risks</p>
                            </div>
                        </div>

                        <div className="flex items-start p-4 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="p-2 bg-indigo-100 rounded-lg mr-4">
                                <Shield className="h-6 w-6 text-indigo-600" />
                            </div>
                            <div>
                                <h3 className="font-semibold text-gray-800 mb-1">Privacy First</h3>
                                <p className="text-sm text-gray-600">Your data stays under your control, stored locally</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* What This System Does Not Do */}
                <SystemLimitations className="mb-8" />

                {/* FAQ Section */}
                <FAQ className="mb-8" />

                {/* Motivational Quotes */}
                <MotivationalQuotes className="mb-8" />

                {/* Subtle Disclaimer */}
                <Disclaimer className="mb-8" />

                {/* CTA */}
                <div className="text-center">
                    <Button
                        onClick={() => navigate('/input')}
                        className="text-lg px-8 py-4 inline-flex items-center gap-2"
                    >
                        Start Health Check
                        <ArrowRight className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </div>
    );
}
