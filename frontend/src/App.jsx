/**
 * Main App Component
 * Clean routing and layout without repetitive disclaimers
 * Demo mode is global via DemoProvider so all API calls can use ?demo=true when ON
 */
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { DemoProvider } from './context/DemoContext';
import LandingPage from './pages/LandingPage';
import HealthInputPage from './pages/HealthInputPage';
import RiskDashboardPage from './pages/RiskDashboardPage';
import RiskTrendsPage from './pages/RiskTrendsPage';
import RiskSimulationPage from './pages/RiskSimulationPage';
import ProfileDropdown from './components/ProfileDropdown';
import Footer from './components/Footer';

function Navigation() {
  const location = useLocation();
  const isLanding = location.pathname === '/';

  if (isLanding) return null;

  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-10">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <Link to="/" className="flex items-center gap-2 text-xl font-bold text-medical-blue hover:text-blue-700 transition-colors">
            <Heart className="h-6 w-6" />
            <span className="hidden sm:inline">Health Risk Indicator</span>
            <span className="sm:hidden">HRI</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex gap-2 flex-wrap">
              <Link
                to="/input"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location.pathname === '/input'
                  ? 'bg-medical-blue text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                Input
              </Link>
              <Link
                to="/dashboard"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location.pathname === '/dashboard'
                  ? 'bg-medical-blue text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                Dashboard
              </Link>
              <Link
                to="/trends"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location.pathname === '/trends'
                  ? 'bg-medical-blue text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                Trends
              </Link>
              <Link
                to="/simulate"
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${location.pathname === '/simulate'
                  ? 'bg-medical-blue text-white shadow-md'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                Simulate
              </Link>
            </div>

            {/* Profile Dropdown */}
            <ProfileDropdown />
          </div>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <DemoProvider>
      <Router>
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-teal-50 to-purple-50">
          <Navigation />

          <main className="flex-1">
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/input" element={<HealthInputPage />} />
              <Route path="/dashboard" element={<RiskDashboardPage />} />
              <Route path="/trends" element={<RiskTrendsPage />} />
              <Route path="/simulate" element={<RiskSimulationPage />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </DemoProvider>
  );
}

export default App;
