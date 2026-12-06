"use client";

import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface PreloaderContextValue {
  preloaderRevealed: boolean;
  preloaderDone: boolean;
  markRevealed: () => void;
  markDone: () => void;
}

const PreloaderContext = createContext<PreloaderContextValue>({
  preloaderRevealed: false,
  preloaderDone: false,
  markRevealed: () => {},
  markDone: () => {},
});

export function usePreloader() {
  return useContext(PreloaderContext);
}

export function PreloaderProvider({ children }: { children: ReactNode }) {
  const [preloaderRevealed, setPreloaderRevealed] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);

  const markRevealed = useCallback(() => {
    setPreloaderRevealed(true);
  }, []);

  const markDone = useCallback(() => {
    setPreloaderRevealed(true);
    setPreloaderDone(true);
  }, []);

  return (
    <PreloaderContext.Provider
      value={{ preloaderRevealed, preloaderDone, markRevealed, markDone }}
    >
      {children}
    </PreloaderContext.Provider>
  );
}
