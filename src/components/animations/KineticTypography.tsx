import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

/** Word-by-word headline reveal. Plays once on mount (or when `play` flips to true). */
export function KineticTypography({
  text, className = '', play = true, reduced = false, delay = 0, highlight = [],
}: { text: string; className?: string; play?: boolean; reduced?: boolean; delay?: number; highlight?: string[] }) {
  const ref = useRef<HTMLHeadingElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = el.querySelectorAll('.kw');
    if (!play) { gsap.set(words, { autoAlpha: 0 }); return; }
    if (reduced) { gsap.set(words, { autoAlpha: 1, y: 0, filter: 'none' }); return; }
    const tw = gsap.fromTo(words,
      { autoAlpha: 0, y: 28, filter: 'blur(10px)' },
      { autoAlpha: 1, y: 0, filter: 'blur(0px)', duration: 0.7, stagger: 0.045, ease: 'power3.out', delay });
    return () => { tw.kill(); };
  }, [play, reduced, delay, text]);
  return (
    <h1 ref={ref} className={className}>
      {text.split(' ').map((w, i) => {
        const hl = highlight.some((h) => w.replace(/[?!।,.]/g, '').includes(h));
        return (
          <span key={i} className={`kw inline-block ${hl ? 'grad-text' : ''}`} style={{ opacity: 0 }}>
            {w}{'\u00A0'}
          </span>
        );
      })}
    </h1>
  );
}
