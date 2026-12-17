import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { isMuted, onMuteChange, setMuted } from '../../utils/sound';

interface Settings { reduced: boolean; setReduced: (v: boolean) => void; muted: boolean; setMuted: (v: boolean) => void }
const Ctx = createContext<Settings>({ reduced: false, setReduced: () => {}, muted: false, setMuted: () => {} });
export const useSettings = () => useContext(Ctx);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [reduced, setReducedState] = useState(() => {
    const q = new URLSearchParams(location.search).get('motion');
    if (q === 'off') return true;
    if (q === 'on') return false;
    const saved = localStorage.getItem('aar-reduced');
    if (saved !== null) return saved === '1';
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });
  const [muted, setMutedState] = useState(isMuted());
  useEffect(() => onMuteChange(setMutedState), []);
  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reduced);
    localStorage.setItem('aar-reduced', reduced ? '1' : '0');
  }, [reduced]);
  return (
    <Ctx.Provider value={{ reduced, setReduced: setReducedState, muted, setMuted }}>
      {children}
    </Ctx.Provider>
  );
}
