```typescript
import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { apiAdapter } from '../services/adapters/enhanced_api_adapter';

interface PerformanceMetrics {
  cpu: number;
  memory: number;
  disk: number;
  network: number;
  timestamp: Date;
}

interface PerformanceContextType {
  metrics: PerformanceMetrics[];
  isLoading: boolean;
  error: string | null;
  fetchMetrics: () => Promise<void>;
}

const PerformanceContext = createContext<PerformanceContextType | undefined>(undefined);

export const PerformanceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [metrics, setMetrics] = useState<PerformanceMetrics[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchMetrics = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await apiAdapter.apiCallWithCache('/metrics');
      const newMetrics: PerformanceMetrics[] = response.data.map((m: any) => ({
        cpu: m.cpu,
        memory: m.memory,
        disk: m.disk,
        network: m.network,
        timestamp: new Date(m.timestamp),
      }));
      setMetrics(newMetrics);
    } catch (err) {
      setError('Failed to fetch performance metrics');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 30000); // Refresh every 30 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <PerformanceContext.Provider value={{ metrics, isLoading, error, fetchMetrics }}>
      {children}
    </PerformanceContext.Provider>
  );
};

export const usePerformance = () => {
  const context = useContext(PerformanceContext);
  if (!context) {
    throw new Error('usePerformance must be used within a PerformanceProvider');
  }
  return context;
};
```