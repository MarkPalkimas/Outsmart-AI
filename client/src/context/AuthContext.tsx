import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';

interface AuthPlayer {
  id: number;
  username: string;
  isPremium: boolean;
}

interface AuthContextValue {
  player: AuthPlayer | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, player: AuthPlayer) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function decodeToken(token: string): AuthPlayer | null {
  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return { id: payload.sub, username: payload.username, isPremium: payload.isPremium };
  } catch { return null; }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('outsmart_token'));
  const [player, setPlayer] = useState<AuthPlayer | null>(() => {
    const t = localStorage.getItem('outsmart_token');
    return t ? decodeToken(t) : null;
  });

  const login = useCallback((newToken: string, newPlayer: AuthPlayer) => {
    localStorage.setItem('outsmart_token', newToken);
    setToken(newToken);
    setPlayer(newPlayer);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('outsmart_token');
    setToken(null);
    setPlayer(null);
  }, []);

  return (
    <AuthContext.Provider value={{ player, token, isAuthenticated: !!token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
