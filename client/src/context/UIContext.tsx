import { createContext, useContext, useState, useCallback, useRef, type ReactNode } from 'react';

export interface Toast {
  id: string;
  type: 'xp' | 'achievement' | 'info' | 'error';
  message: string;
  amount?: number;
}

interface UIContextValue {
  toasts: Toast[];
  addToast: (toast: Omit<Toast, 'id'>) => void;
  removeToast: (id: string) => void;
  confettiTrigger: number;
  triggerConfetti: () => void;
  activeModal: string | null;
  openModal: (name: string) => void;
  closeModal: () => void;
}

const UIContext = createContext<UIContextValue | null>(null);

export function UIProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const toastIdRef = useRef(0);

  const addToast = useCallback((toast: Omit<Toast, 'id'>) => {
    const id = String(++toastIdRef.current);
    setToasts(prev => [...prev, { ...toast, id }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), toast.type === 'achievement' ? 3000 : 1500);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const triggerConfetti = useCallback(() => {
    setConfettiTrigger(n => n + 1);
  }, []);

  return (
    <UIContext.Provider value={{ toasts, addToast, removeToast, confettiTrigger, triggerConfetti, activeModal, openModal: setActiveModal, closeModal: () => setActiveModal(null) }}>
      {children}
    </UIContext.Provider>
  );
}

export function useUI() {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error('useUI must be used within UIProvider');
  return ctx;
}
