// src/App.tsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { YmeraLogo } from './components/YmeraLogo';
import HomeDashboard from './components/HomeDashboard';
import MultiAgentSystem from './components/MultiAgentSystem';
import SmartProjectWorkspace from './components/SmartProjectWorkspace';
import InteractiveDataExplorer from './components/InteractiveDataExplorer';
import YmeraVisualizationDashboard from './components/YmeraVisualizationDashboard';
import LoginPage from './components/LoginPage';
import SettingsPage from './components/SettingsPage';
import HelpPage from './components/HelpPage';
import Particles from 'react-particles';
import { loadFull } from '@tsparticles/engine';
import { PerformanceProvider } from './context/PerformanceContext';
import NotificationPanel from './components/NotificationPanel';
import SyncStatusBar from './components/SyncStatusBar';
import VoiceCommand from './components/VoiceCommand';
import { useSwipeable } from 'react-swipeable';
import { lazy, Suspense } from 'react';

// Lazy-load 3D-heavy components
const AgentTheater3D = lazy(() => import('./components/AgentTheater3D'));

// Theme Colors
const theme = {
  background: '#1a1a2e',
  primary: '#4ecdc4',
  secondary: '#ff6b6b',
  accent: '#9d4edd',
  text: '#e0e0e0',
  neonGlow: '#00ffff',
};

// Infinity Back Button
const InfinityBackButton: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <motion.svg
    width="40"
    height="20"
    viewBox="0 0 100 50"
    onClick={onClick}
    whileHover={{ scale: 1.1, rotate: 360 }}
    whileTap={{ scale: 0.95 }}
    className="cursor-pointer text-neon-purple sm:p-2 sm:w-50 sm:h-25"
  >
    <path d="M20 25 Q 40 10, 60 25 Q 40 40, 20 25" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    <animate attributeName="stroke" values="#4ecdc4;#ff6b6b;#4ecdc4" dur="2s" repeatCount="indefinite" />
  </motion.svg>
);

const App: React.FC = () => (
  <PerformanceProvider>
    <Router>
      <div style={{ background: theme.background, minHeight: '100vh', color: theme.text, paddingBottom: '60px' }}>
        <Particles
          options={{
            background: { color: { value: theme.background } },
            particles: { color: { value: [theme.primary, theme.secondary, theme.accent] }, shape: { type: 'circle' }, opacity: { value: 0.5 }, size: { value: 2 }, move: { enable: true, speed: 1 }, number: { density: { enable: true, value_area: 800 } } },
          }}
          init={loadFull}
        />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route
            path="/*"
            element={
              <ProtectedRoute>
                <AppShell />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>
    </Router>
  </PerformanceProvider>
);

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Placeholder authentication (replace with real logic)
  const token = localStorage.getItem('token');
  return token ? <>{children}</> : <Navigate to="/login" replace />;
};

const AppShell: React.FC = () => {
  const navigate = useNavigate();
  const { isHighPerformance, togglePerformance } = usePerformance();

  const handlers = useSwipeable({
    onSwipedLeft: () => navigate(1),
    onSwipedRight: () => navigate(-1),
    delta: 50,
  });

  return (
    <div className="p-4" {...handlers}>
      <header className="flex justify-between items-center mb-6">
        <YmeraLogo variant="cursiveGlow" size="medium" animated={isHighPerformance} />
        <div>
          <button onClick={togglePerformance} className="mr-4 text-sm text-neon-purple hover:text-neon-cyan">
            Mode: {isHighPerformance ? 'High' : 'Eco'}
          </button>
          <InfinityBackButton onClick={() => navigate(-1)} />
        </div>
      </header>
      <Routes>
        <Route path="/" element={<HomeDashboard logoVariant="cursiveGold" />} />
        <Route path="/agents" element={<MultiAgentSystem logoVariant="cursiveGlow" />} />
        <Route path="/projects" element={<SmartProjectWorkspace logoVariant="colorfulCursive" />} />
        <Route path="/data-explorer" element={<InteractiveDataExplorer logoVariant="infinityGold" />} />
        <Route path="/visualizations/:type" element={<YmeraVisualizationDashboard logoVariant="stripedInfinity" />} />
        <Route path="/settings" element={<SettingsPage logoVariant="cursiveGlow" />} />
        <Route path="/help" element={<HelpPage logoVariant="infinityGold" />} />
        <Route
          path="/agent-3d"
          element={
            <Suspense fallback={<div className="text-neon-cyan">Loading 3D Agents...</div>}>
              <AgentTheater3D />
            </Suspense>
          }
        />
      </Routes>
      <NotificationPanel />
      <SyncStatusBar />
      <VoiceCommand />
    </div>
  );
};

export default App;