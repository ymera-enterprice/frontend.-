```typescript
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PerformanceProvider } from './context/PerformanceContext';
import LoginPage from './components/LoginPage'; // Assuming modularized
import Dashboard from './components/Dashboard'; // Assuming modularized
import CodeQualityCrystalVisualization from './components/code-quality-crystals';
import AgentTheater3D from './components/AgentTheater3D';
import ProjectHealthEcosystem from './components/project-ecosystem-viz';
import DataVisualization3D from './components/3d-data-visualization';
import FuturisticTransferButtons from './components/futuristic_transfer_buttons';
import FuturisticUIDemo from './components/futuristic-ui-system';
import ProjectDashboard from './components/ProjectDashboard';
import AgentControlPanel from './components/AgentControlPanel';
import FileManagement from './components/FileManagement';
import LearningInsights from './components/LearningInsights';
import SmartProjectWorkspace from './components/SmartProjectWorkspace';
import MultiAgentSystem from './components/MultiAgentSystem';

// Initialize query client
const queryClient = new QueryClient();

const App: React.FC = () => {
  return (
    <PerformanceProvider>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/" element={<Dashboard />} />
            <Route path="/code-quality" element={<CodeQualityCrystalVisualization />} />
            <Route path="/agent-theater" element={<AgentTheater3D />} />
            <Route path="/project-ecosystem" element={<ProjectHealthEcosystem />} />
            <Route path="/data-viz" element={<DataVisualization3D />} />
            <Route path="/transfer" element={<FuturisticTransferButtons />} />
            <Route path="/ui-demo" element={<FuturisticUIDemo />} />
            <Route path="/project-dashboard/:projectId" element={<ProjectDashboard />} />
            <Route path="/agent-control" element={<AgentControlPanel />} />
            <Route path="/file-management" element={<FileManagement />} />
            <Route path="/learning-insights" element={<LearningInsights />} />
            <Route path="/smart-workspace" element={<SmartProjectWorkspace />} />
            <Route path="/multi-agent" element={<MultiAgentSystem />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </PerformanceProvider>
  );
};

export default App;
```