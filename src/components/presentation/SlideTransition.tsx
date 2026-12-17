import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import gsap from 'gsap';

/**
 * Plays an exit animation for the outgoing slide, swaps, then an entrance for the incoming slide.
 * Chapter changes use a controlled zoom; slide changes within a chapter slide horizontally.
 */
export function SlideTransition({
  index, step, dir, chapterOf, reduced, render, replayKey,
}: {
  index: number; step: number; dir: 1 | -1; chapterOf: (i: number) => number; reduced: boolean; replayKey: number;
  render: (index: number, step: number) => ReactNode;
}) {
  const [shown, setShown] = useState({ index, step });
  const box = useRef<HTMLDivElement>(null);
  const prevShown = useRef(index);
  const leaving = useRef(false);

  useLayoutEffect(() => {
    if (index === shown.index) {
      if (step !== shown.step) setShown({ index, step });
      return;
    }
    const el = box.current;
    if (!el || reduced) { setShown({ index, step }); return; }
    const chapter = chapterOf(index) !== chapterOf(shown.index);
    gsap.killTweensOf(el);
    leaving.current = true;
    gsap.to(el, {
      ...(chapter ? { autoAlpha: 0, scale: 0.96 } : { autoAlpha: 0, x: -70 * dir }),
      duration: chapter ? 0.3 : 0.22, ease: 'power2.in',
      onComplete: () => { leaving.current = false; setShown({ index, step }); },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, step]);

  useLayoutEffect(() => {
    const el = box.current;
    const from = prevShown.current;
    prevShown.current = shown.index;
    if (!el) return;
    if (reduced || from === shown.index) { gsap.set(el, { autoAlpha: 1, x: 0, scale: 1 }); return; }
    const chapter = chapterOf(from) !== chapterOf(shown.index);
    gsap.fromTo(el, chapter ? { autoAlpha: 0, scale: 1.04, x: 0 } : { autoAlpha: 0, x: 90 * dir, scale: 1 },
      { autoAlpha: 1, x: 0, scale: 1, duration: chapter ? 0.7 : 0.5, ease: 'power3.out' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown.index]);

  return (
    <div ref={box} className="absolute inset-0" key={`${shown.index}-${replayKey}`}>
      {render(shown.index, shown.index === index ? step : shown.step)}
    </div>
  );
}
