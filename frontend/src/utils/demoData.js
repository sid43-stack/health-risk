/**
 * Demo Data Utility
 * Generates mock lifestyle data for demo mode
 */

export function generateDemoData() {
    return {
        // Dashboard data
        riskSummary: {
            overallRisk: 'Medium',
            trend: 'Worsening',
            dataPoints: 5,
            risks: [
                {
                    title: 'Heart Health Risk',
                    level: 'Medium',
                    confidence: 72,
                    explanation: 'Activity levels dropped in recent days. Cardiovascular stress indicators rising.'
                },
                {
                    title: 'Diabetes Risk',
                    level: 'Medium',
                    confidence: 68,
                    explanation: 'Low activity combined with irregular patterns may affect glucose regulation.'
                },
                {
                    title: 'Mental Burnout Risk',
                    level: 'High',
                    confidence: 85,
                    explanation: 'High stress levels with insufficient recovery time detected over 3 days.'
                },
                {
                    title: 'Sleep Health Risk',
                    level: 'Low',
                    confidence: 78,
                    explanation: 'Sleep patterns improved after initial unhealthy period. Recovery signs visible.'
                }
            ],
            riskDrivers: [
                {
                    factor: 'Sleep patterns',
                    change: 'improved',
                    description: 'Sleep improved from 5 hours to 7.5 hours over 2 recovery days'
                },
                {
                    factor: 'Physical activity',
                    change: 'worsened',
                    description: 'Daily steps dropped below 3,000 for 3 consecutive days'
                },
                {
                    factor: 'Stress levels',
                    change: 'worsened',
                    description: 'Stress remained high with low activity during unhealthy period'
                }
            ],
            hasContradictions: true,
            contradictionMessage: 'Sleep improved significantly, but stress and inactivity worsened. Overall risk remains elevated.',
            populationSignal: 'In similar age groups (25-35), mental burnout risk is rising 15% this week due to seasonal work pressure.',
            recoverySpeed: 'Slower than average'
        },

        // Trends data
        riskTrends: {
            trend: 'Worsening',
            data: [
                { date: 'Day 1', riskScore: 35 },
                { date: 'Day 2', riskScore: 52 },
                { date: 'Day 3', riskScore: 68 },
                { date: 'Day 4', riskScore: 58 },
                { date: 'Day 5', riskScore: 45 }
            ]
        },

        // Simulation future snapshot
        futureSnapshot: {
            trajectory: 'Worsening',
            insights: [
                'Burnout risk likely to increase without stress management',
                'Sleep stability may decline if current patterns continue',
                'Recovery speed expected to remain slower than average',
                'Activity deficit may compound cardiovascular concerns'
            ]
        }
    };
}

// Story: 3 days unhealthy → 2 days recovery
export function getDemoStory() {
    return {
        day1: { sleep: 5, steps: 2500, stress: 'High', mood: 'Poor' },
        day2: { sleep: 4.5, steps: 2000, stress: 'High', mood: 'Poor' },
        day3: { sleep: 5.5, steps: 3000, stress: 'High', mood: 'Poor' },
        day4: { sleep: 7, steps: 6000, stress: 'Medium', mood: 'Better' },
        day5: { sleep: 7.5, steps: 7500, stress: 'Low', mood: 'Good' }
    };
}
