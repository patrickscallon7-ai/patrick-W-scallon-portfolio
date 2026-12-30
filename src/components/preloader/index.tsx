"use client";

import { createContext, useContext, useMemo, type ReactNode } from "react";

/**
 * Loading state shared with the 3D keyboard. The editorial site has no intro
 * animation, so loading is reported as complete from the start; the keyboard
 * still waits for its own scene to become ready.
 */
type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};

const INITIAL: PreloaderContextType = {
  isLoading: false,
  loadingPercent: 100,
  bypassLoading: () => {},
};

export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

export const usePreloader = () => useContext(preloaderContext);

export default function Preloader({ children }: { children: ReactNode }) {
  const value = useMemo(() => INITIAL, []);
  return <preloaderContext.Provider value={value}>{children}</preloaderContext.Provider>;
}
