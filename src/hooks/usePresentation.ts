import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SlideDef } from '../slides/types';
import { maxStep, nextPosition, prevPosition, type NavState } from '../utils/slideNavigation';
import { play } from '../utils/sound';

type SyncMsg =
  | { type: 'nav'; nav: NavState }
  | { type: 'blackout'; value: boolean }
  | { type: 'hello' };

const CHANNEL = 'aar-presentation-sync';

function readSaved(count: number): NavState {
  const q = new URLSearchParams(location.search);
  if (q.has('slide')) {
    const sl = Math.max(0, Math.min(count - 1, Number(q.get('slide')) - 1));
    return { slide: sl, step: Number(q.get('step') ?? 0) };
  }
  try {
    const raw = localStorage.getItem('aar-nav');
    if (raw) {
      const n = JSON.parse(raw) as NavState;
      if (n.slide >= 0 && n.slide < count) return n;
    }
  } catch { /* ignore */ }
  return { slide: 0, step: 0 };
}

export type AutoMode = 'off' | 'slide' | 'demo';

export function usePresentation(slides: SlideDef[], lastLinear: number) {
  const [nav, setNavState] = useState<NavState>(() => readSaved(slides.length));
  const [dir, setDir] = useState<1 | -1>(1);
  const [blackout, setBlackoutState] = useState(false);
  const [auto, setAuto] = useState<AutoMode>('off');
  const navRef = useRef(nav);
  navRef.current = nav;
  const chan = useRef<BroadcastChannel | null>(null);

  const commit = useCallback((n: NavState, broadcast = true) => {
    const cur = navRef.current;
    if (n.slide === cur.slide && n.step === cur.step) return;
    setDir(n.slide > cur.slide || (n.slide === cur.slide && n.step >= cur.step) ? 1 : -1);
    if (n.slide !== cur.slide && slides[n.slide]?.chapter !== slides[cur.slide]?.chapter) play('chapter');
    else if (n.slide === cur.slide && n.step > cur.step) play('reveal');
    navRef.current = n;
    setNavState(n);
    localStorage.setItem('aar-nav', JSON.stringify(n));
    if (broadcast) chan.current?.postMessage({ type: 'nav', nav: n } satisfies SyncMsg);
  }, [slides]);

  const setBlackout = useCallback((v: boolean | ((b: boolean) => boolean), broadcast = true) => {
    setBlackoutState((b) => {
      const value = typeof v === 'function' ? v(b) : v;
      if (broadcast) chan.current?.postMessage({ type: 'blackout', value } satisfies SyncMsg);
      return value;
    });
  }, []);

  useEffect(() => {
    if (typeof BroadcastChannel === 'undefined') return;
    const c = new BroadcastChannel(CHANNEL);
    chan.current = c;
    c.onmessage = (e: MessageEvent<SyncMsg>) => {
      const m = e.data;
      if (m.type === 'nav') commit(m.nav, false);
      else if (m.type === 'blackout') setBlackout(m.value, false);
      else if (m.type === 'hello') c.postMessage({ type: 'nav', nav: navRef.current } satisfies SyncMsg);
    };
    c.postMessage({ type: 'hello' } satisfies SyncMsg);
    return () => { c.close(); chan.current = null; };
  }, [commit, setBlackout]);

  const next = useCallback(() => commit(nextPosition(slides, navRef.current, lastLinear)), [commit, slides, lastLinear]);
  const prev = useCallback(() => commit(prevPosition(slides, navRef.current)), [commit, slides]);
  const goto = useCallback((slide: number, step = 0) => {
    const s = Math.max(0, Math.min(slides.length - 1, slide));
    commit({ slide: s, step: Math.max(0, Math.min(step, maxStep(slides[s]))) });
  }, [commit, slides]);
  const restartSlide = useCallback(() => {
    const cur = navRef.current;
    // force a re-mount by toggling through step 0
    commit({ slide: cur.slide, step: 0 });
    setReplayKey((k) => k + 1);
  }, [commit]);
  const [replayKey, setReplayKey] = useState(0);
  const nextSlide = useCallback(() => goto(Math.min(navRef.current.slide + 1, lastLinear)), [goto, lastLinear]);
  const prevSlide = useCallback(() => goto(navRef.current.slide - 1), [goto]);

  // Auto-play: "slide" plays the remaining steps of this slide; "demo" runs the whole deck.
  useEffect(() => {
    if (auto === 'off') return;
    const t = window.setInterval(() => {
      const cur = navRef.current;
      const atEnd = cur.step >= maxStep(slides[cur.slide]);
      if (auto === 'slide' && atEnd) { setAuto('off'); return; }
      if (auto === 'demo' && atEnd && cur.slide >= lastLinear) { setAuto('off'); return; }
      commit(nextPosition(slides, cur, lastLinear));
    }, auto === 'demo' ? 2600 : 1700);
    return () => window.clearInterval(t);
  }, [auto, commit, slides, lastLinear]);

  return useMemo(() => ({
    nav, dir, blackout, auto, replayKey,
    slide: slides[nav.slide],
    next, prev, goto, restartSlide, nextSlide, prevSlide,
    setBlackout, setAuto,
  }), [nav, dir, blackout, auto, replayKey, slides, next, prev, goto, restartSlide, nextSlide, prevSlide, setBlackout]);
}

export type Presentation = ReturnType<typeof usePresentation>;
