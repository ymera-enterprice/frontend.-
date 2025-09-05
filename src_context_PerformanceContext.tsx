// src/context/PerformanceContext.tsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { isMobile } from 'react-device-detect';

interface PerformanceContextType {
  isHighPerformance: boolean;
  togglePerformance: () => void;
}

const PerformanceContext = createContext<PerformanceContextType | undefined>(undefined);

export const PerformanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isHighPerformance, setIsHighPerformance] = useState(false);

  useEffect(() => {
    const isLowPerformance = isMobile || window.performance.memory?.jsHeapSizeLimit < 100000000;
    setIsHighPerformance(!isLowPerformance);
  }, []);

  const togglePerformance = () => setIsHighPerformance((prev) => !prev);

  return (
    <PerformanceContext.Provider value={{ isHighPerformance, togglePerformance }}>
      {children}
    </PerformanceContext.Provider>
  );
};

export const usePerformance = () => {
  const context = useContext(PerformanceContext);
  if (!context) throw new Error('usePerformance must be used within a PerformanceProvider');
  return context;
};