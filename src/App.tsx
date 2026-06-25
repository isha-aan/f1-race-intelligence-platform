import { motion } from 'framer-motion';
import { Sidebar } from './components/ui/Sidebar';
import { OverviewPage } from './pages/OverviewPage';
import { DriverAnalyticsPage } from './pages/DriverAnalyticsPage';
import { TeamAnalyticsPage } from './pages/TeamAnalyticsPage';
import { CircuitAnalyticsPage } from './pages/CircuitAnalyticsPage';
import { StrategyCenterPage } from './pages/StrategyCenterPage';
import { QualifyingImpactPage } from './pages/QualifyingImpactPage';
import { InsightsPage } from './pages/InsightsPage';
import { PageNotFound } from './pages/PageNotFound';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-surface text-textPrimary">
        <div className="mx-auto flex min-h-screen max-w-[1700px] gap-6 px-4 py-6 xl:px-10">
          <Sidebar />
          <motion.main
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="flex-1"
          >
            <Routes>
              <Route path="/" element={<Navigate to="/overview" />} />
              <Route path="/overview" element={<OverviewPage />} />
              <Route path="/drivers" element={<DriverAnalyticsPage />} />
              <Route path="/teams" element={<TeamAnalyticsPage />} />
              <Route path="/circuits" element={<CircuitAnalyticsPage />} />
              <Route path="/strategy" element={<StrategyCenterPage />} />
              <Route path="/qualifying" element={<QualifyingImpactPage />} />
              <Route path="/insights" element={<InsightsPage />} />
              <Route path="*" element={<PageNotFound />} />
            </Routes>
          </motion.main>
        </div>
      </div>
    </Router>
  );
}

export default App;
