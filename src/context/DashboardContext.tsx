'use client';

import React, { createContext, useContext, ReactNode } from 'react';
import { useBreakEven } from '../hooks/useBreakEven';

type DashboardContextType = ReturnType<typeof useBreakEven>;

const DashboardContext = createContext<DashboardContextType | undefined>(undefined);

export const DashboardProvider = ({ children }: { children: ReactNode }) => {
  const customHook = useBreakEven();

  return (
    <DashboardContext.Provider value={customHook}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboardContext = () => {
  const context = useContext(DashboardContext);
  if (context === undefined) {
    throw new Error('useDashboardContext must be used within a DashboardProvider');
  }
  return context;
};
