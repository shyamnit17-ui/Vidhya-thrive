import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';

const STORAGE_KEY = 'vidhya-thrive-track';
const DEFAULT_TRACK = 'jee';
const VALID_TRACKS = new Set(['jee', 'neet']);

const AppContext = createContext(null);

function normalizeTrack(value) {
  return VALID_TRACKS.has(value) ? value : DEFAULT_TRACK;
}

function getTrackFromPathname(pathname) {
  if (/^\/subjects\/biology(?:\/|$)/.test(pathname)) return 'neet';
  if (/^\/subjects\/maths(?:\/|$)/.test(pathname)) return 'jee';
  return null;
}

function readStoredTrack() {
  try {
    return normalizeTrack(window.localStorage.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_TRACK;
  }
}

function persistTrack(track) {
  try {
    window.localStorage.setItem(STORAGE_KEY, track);
  } catch {
    // Ignore storage quota/privacy-mode errors.
  }
}

/**
 * Provides lightweight app-level UI state (e.g., active exam track preview).
 * Designed to expand cleanly when backend data and session services are added.
 */
export function AppProvider({ children }) {
  const { pathname } = useLocation();
  const [selectedTrack, setSelectedTrackState] = useState(
    () => getTrackFromPathname(pathname) || readStoredTrack()
  );

  const setSelectedTrack = useCallback((nextTrack) => {
    const validTrack = normalizeTrack(nextTrack);
    setSelectedTrackState(validTrack);
    persistTrack(validTrack);
  }, []);

  useEffect(() => {
    const urlTrack = getTrackFromPathname(pathname);
    if (urlTrack) {
      setSelectedTrack(urlTrack);
    }
  }, [pathname, setSelectedTrack]);

  const value = useMemo(
    () => ({
      selectedTrack,
      setSelectedTrack,
    }),
    [selectedTrack, setSelectedTrack]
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
