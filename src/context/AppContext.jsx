import { createContext, useContext, useMemo, useState } from 'react';

const AppContext = createContext(null);

/**
 * Provides lightweight app-level UI state (e.g., active exam track preview).
 * Designed to expand cleanly when backend data and session services are added.
 */
export function AppProvider({ children }) {
  const [selectedTrack, setSelectedTrack] = useState('jee');

  const value = useMemo(
    () => ({
      selectedTrack,
      setSelectedTrack,
    }),
    [selectedTrack]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
