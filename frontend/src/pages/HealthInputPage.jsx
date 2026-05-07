/**
 * Health Input Page
 * Connected to POST /api/input. Sends computed average sleepHours; backend expects
 * sleepHours, steps, stressLevel, tirednessLevel, sleepQuality.
 * Demo mode: backend responds but does not persist; UI still redirects on success.
 */
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, User, Moon, Activity, Brain, CheckCircle } from 'lucide-react';
import Button from '../components/Button';
import Card from '../components/Card';
import ErrorMessage from '../components/ErrorMessage';
import LoadingSpinner from '../components/LoadingSpinner';
import DemoModeToggle from '../components/DemoModeToggle';
import { useDemo } from '../context/DemoContext';
import { submitHealthInput } from '../services/api';

export default function HealthInputPage() {
    const navigate = useNavigate();
    const { isDemoMode, setIsDemoMode } = useDemo();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        age: '',
        minSleepHours: '',
        maxSleepHours: '',
        dailySteps: '',
        stressLevel: 'Low',
        symptoms: [],
    });

    const [errors, setErrors] = useState({});

    const symptomOptions = [
        'Frequent tiredness',
        'Headache',
        'Mood swings',
        'Poor focus',
    ];

    // Calculate average sleep hours
    const averageSleepHours = formData.minSleepHours && formData.maxSleepHours
        ? ((parseFloat(formData.minSleepHours) + parseFloat(formData.maxSleepHours)) / 2).toFixed(1)
        : '—';

    // Progress calculation (for visual indicator)
    const calculateProgress = () => {
        let filled = 0;
        const total = 4; // age, sleep, steps, stress (symptoms optional)

        if (formData.age) filled++;
        if (formData.minSleepHours && formData.maxSleepHours) filled++;
        if (formData.dailySteps) filled++;
        if (formData.stressLevel) filled++;

        return Math.round((filled / total) * 100);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: null }));
        }
    };

    const handleSymptomChange = (symptom) => {
        setFormData(prev => ({
            ...prev,
            symptoms: prev.symptoms.includes(symptom)
                ? prev.symptoms.filter(s => s !== symptom)
                : [...prev.symptoms, symptom]
        }));
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.age || formData.age < 1 || formData.age > 120) {
            newErrors.age = 'Please enter a valid age (1-120)';
        }

        if (!formData.minSleepHours || formData.minSleepHours < 0 || formData.minSleepHours > 24) {
            newErrors.minSleepHours = 'Please enter valid minimum sleep hours (0-24)';
        }

        if (!formData.maxSleepHours || formData.maxSleepHours < 0 || formData.maxSleepHours > 24) {
            newErrors.maxSleepHours = 'Please enter valid maximum sleep hours (0-24)';
        }

        if (formData.minSleepHours && formData.maxSleepHours &&
            parseFloat(formData.minSleepHours) > parseFloat(formData.maxSleepHours)) {
            newErrors.maxSleepHours = 'Maximum sleep hours must be greater than or equal to minimum';
        }

        if (!formData.dailySteps || formData.dailySteps < 0) {
            newErrors.dailySteps = 'Please enter valid daily steps (0 or more)';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validate()) {
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const avgSleep = (parseFloat(formData.minSleepHours) + parseFloat(formData.maxSleepHours)) / 2;
            const payload = {
                sleepHours: avgSleep,
                steps: parseInt(formData.dailySteps, 10) || 0,
                stressLevel: formData.stressLevel || 'Medium',
                tirednessLevel: 'Medium',
                sleepQuality: 'Good',
            };
            await submitHealthInput(payload, isDemoMode);
            navigate('/dashboard');
        } catch {
            setError('Could not submit data. Please check your connection or try again. You can still explore other features.');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="container mx-auto px-4 py-12 max-w-2xl">
                <LoadingSpinner message="Submitting your health data..." />
            </div>
        );
    }

    const progress = calculateProgress();

    return (
        <div className="container mx-auto px-4 py-12 max-w-2xl bg-gradient-to-br from-teal-50 via-cyan-50 to-transparent">
            {/* Header with Icon */}
            <div className="flex items-center gap-3 mb-2">
                <div className="p-2 bg-medical-blue/10 rounded-lg">
                    <ClipboardList className="h-6 w-6 text-medical-blue" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900">Health Check</h1>
            </div>
            <p className="text-gray-600 mb-6">Share your current health information to get insights</p>

            {/* Progress Indicator */}
            <div className="mb-8">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">Form Progress</span>
                    <span className="text-sm font-medium text-medical-blue">{progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                        className="bg-medical-blue h-2 rounded-full transition-all duration-300"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {error && (
                <ErrorMessage
                    message={error}
                    onRetry={() => setError(null)}
                />
            )}

            <Card>
                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Age */}
                    <div>
                        <label htmlFor="age" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <User className="h-4 w-4 text-gray-500" />
                            Age *
                        </label>
                        <input
                            type="number"
                            id="age"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent transition-all ${errors.age ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="Enter your age"
                        />
                        {errors.age && <p className="mt-1 text-sm text-red-600">{errors.age}</p>}
                    </div>

                    {/* Sleep Hours Range */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                            <Moon className="h-4 w-4 text-gray-500" />
                            Sleep Hours Range (per night) *
                        </label>

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="minSleepHours" className="text-xs text-gray-600 mb-1 block">
                                    Minimum
                                </label>
                                <input
                                    type="number"
                                    step="0.5"
                                    id="minSleepHours"
                                    name="minSleepHours"
                                    value={formData.minSleepHours}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent transition-all ${errors.minSleepHours ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="e.g., 6"
                                />
                                {errors.minSleepHours && <p className="mt-1 text-xs text-red-600">{errors.minSleepHours}</p>}
                            </div>

                            <div>
                                <label htmlFor="maxSleepHours" className="text-xs text-gray-600 mb-1 block">
                                    Maximum
                                </label>
                                <input
                                    type="number"
                                    step="0.5"
                                    id="maxSleepHours"
                                    name="maxSleepHours"
                                    value={formData.maxSleepHours}
                                    onChange={handleChange}
                                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent transition-all ${errors.maxSleepHours ? 'border-red-500' : 'border-gray-300'
                                        }`}
                                    placeholder="e.g., 7"
                                />
                                {errors.maxSleepHours && <p className="mt-1 text-xs text-red-600">{errors.maxSleepHours}</p>}
                            </div>
                        </div>

                        {/* Average Display */}
                        <div className="mt-2 p-3 bg-blue-50 rounded-lg">
                            <p className="text-sm text-blue-800">
                                <span className="font-medium">Average Sleep:</span> {averageSleepHours} hours
                            </p>
                        </div>
                    </div>

                    {/* Daily Steps */}
                    <div>
                        <label htmlFor="dailySteps" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <Activity className="h-4 w-4 text-gray-500" />
                            Daily Steps (average) *
                        </label>
                        <input
                            type="number"
                            id="dailySteps"
                            name="dailySteps"
                            value={formData.dailySteps}
                            onChange={handleChange}
                            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent transition-all ${errors.dailySteps ? 'border-red-500' : 'border-gray-300'
                                }`}
                            placeholder="e.g., 8000"
                        />
                        {errors.dailySteps && <p className="mt-1 text-sm text-red-600">{errors.dailySteps}</p>}
                    </div>

                    {/* Stress Level */}
                    <div>
                        <label htmlFor="stressLevel" className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
                            <Brain className="h-4 w-4 text-gray-500" />
                            Stress Level *
                        </label>
                        <select
                            id="stressLevel"
                            name="stressLevel"
                            value={formData.stressLevel}
                            onChange={handleChange}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-medical-blue focus:border-transparent transition-all"
                        >
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                        </select>
                    </div>

                    {/* Symptoms */}
                    <div>
                        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
                            <CheckCircle className="h-4 w-4 text-gray-500" />
                            Symptoms (select all that apply)
                        </label>
                        <div className="space-y-2">
                            {symptomOptions.map(symptom => (
                                <label key={symptom} className="flex items-center p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={formData.symptoms.includes(symptom)}
                                        onChange={() => handleSymptomChange(symptom)}
                                        className="h-4 w-4 text-medical-blue focus:ring-medical-blue border-gray-300 rounded"
                                    />
                                    <span className="ml-3 text-gray-700">{symptom}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Submit Button */}
                    <div className="flex gap-4 pt-4">
                        <Button type="submit" className="flex-1">
                            Submit Health Data
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            onClick={() => navigate('/')}
                        >
                            Cancel
                        </Button>
                    </div>
                </form>
            </Card>

            <DemoModeToggle
                isDemo={isDemoMode}
                onToggle={() => setIsDemoMode(!isDemoMode)}
            />
        </div>
    );
}
