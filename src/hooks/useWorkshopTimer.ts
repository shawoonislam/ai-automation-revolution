import { useCallback, useEffect, useState } from 'react';

interface TimerState { startedAt: number | null; accumulated: number }
const KEY = 'aar-timer';
const read = (): TimerState => {
  try { return JSON.parse(localStorage.getItem(KEY) || '') as TimerState; } catch { return { startedAt: null, accumulated: 0 }; }
};

/** Workshop clock shared across windows through localStorage. */
export function useWorkshopTimer() {
  const [st, setSt] = useState<TimerState>(read);
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    const onStorage = (e: StorageEvent) => { if (e.key === KEY) setSt(read()); };
    window.addEventListener('storage', onStorage);
    return () => { window.clearInterval(t); window.removeEventListener('storage', onStorage); };
  }, []);
  const save = (s: TimerState) => { localStorage.setItem(KEY, JSON.stringify(s)); setSt(s); };
  const running = st.startedAt !== null;
  const elapsed = st.accumulated + (running ? now - (st.startedAt as number) : 0);
  const start = useCallback(() => { const s = read(); if (s.startedAt === null) save({ ...s, startedAt: Date.now() }); }, []);
  const pause = useCallback(() => { const s = read(); if (s.startedAt !== null) save({ startedAt: null, accumulated: s.accumulated + Date.now() - s.startedAt }); }, []);
  const reset = useCallback(() => save({ startedAt: null, accumulated: 0 }), []);
  return { elapsed, running, start, pause, reset };
}

export const fmtTime = (ms: number) => {
  const s = Math.floor(Math.max(0, ms) / 1000);
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
};
