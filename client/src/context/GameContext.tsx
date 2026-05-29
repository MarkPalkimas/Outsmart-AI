import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import { getMe } from '../api/endpoints';
import type { PlayerProfile } from '../api/endpoints';

interface GameContextValue {
  profile: PlayerProfile | null;
  setProfile: (p: PlayerProfile | null) => void;
  refreshStats: () => Promise<void>;
}

const GameContext = createContext<GameContextValue | null>(null);

export function GameProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<PlayerProfile | null>(null);

  const refreshStats = useCallback(async () => {
    try {
      const data = await getMe();
      setProfile(data);
    } catch { /* ignore */ }
  }, []);

  return (
    <GameContext.Provider value={{ profile, setProfile, refreshStats }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
