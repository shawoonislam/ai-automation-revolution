import { useEffect, useLayoutEffect, useRef, type RefObject } from 'react';
import gsap from 'gsap';

/**
 * Declarative, reversible step reveals.
 *
 * Any element inside `ref` with `data-step="n"` becomes visible once the slide step >= n
 * (and, if `data-until="m"` is set, hides again once step > m).
 * `data-anim` picks the motion: up | down | left | right | scale | pop | fade | blur | draw | zoom.
 * `data-delay` adds a delay (seconds). Going backwards reverses the latest reveal.
 */
const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 40 },
  down: { y: -40 },
  left: { x: -60 },
  right: { x: 60 },
  scale: { scale: 0.85 },
  pop: { scale: 0.4 },
  zoom: { scale: 1.25 },
  fade: {},
  blur: { filter: 'blur(14px)', y: 10 },
};
const TO_RESET: gsap.TweenVars = { x: 0, y: 0, scale: 1 };

export function useStepReveal(ref: RefObject<HTMLElement | SVGElement>, step: number, reduced: boolean) {
  const prev = useRef<number | null>(null);

  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-step]'));
    const first = prev.current === null;
    const forward = !first && step > (prev.current as number);
    let entering = 0;

    els.forEach((el) => {
      const s = Number(el.dataset.step ?? 0);
      const until = el.dataset.until !== undefined ? Number(el.dataset.until) : Infinity;
      const visible = step >= s && step <= until;
      const was = el.dataset.vis === '1';
      if (visible === was && !first) return;
      el.dataset.vis = visible ? '1' : '0';
      const anim = el.dataset.anim ?? 'up';
      gsap.killTweensOf(el);

      if (visible) {
        const shouldAnimate = !reduced && (first ? s === step : forward || s === step);
        const isDraw = anim === 'draw' && el instanceof SVGGeometryElement;
        if (isDraw) {
          const len = (el as unknown as SVGGeometryElement).getTotalLength();
          gsap.set(el, { autoAlpha: 1, strokeDasharray: len, strokeDashoffset: shouldAnimate ? len : 0 });
          if (shouldAnimate) gsap.to(el, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut', delay: Number(el.dataset.delay ?? 0) });
          return;
        }
        if (!shouldAnimate) {
          gsap.set(el, { autoAlpha: 1, ...TO_RESET, filter: 'none' });
          return;
        }
        const delay = Number(el.dataset.delay ?? 0) + Math.min(entering, 8) * 0.07;
        entering++;
        gsap.fromTo(
          el,
          { autoAlpha: 0, ...(FROM[anim] ?? FROM.up) },
          {
            autoAlpha: 1, ...TO_RESET, filter: 'blur(0px)',
            duration: anim === 'pop' ? 0.55 : 0.7,
            ease: anim === 'pop' ? 'back.out(1.6)' : 'power3.out',
            delay: first ? delay + 0.15 : delay,
            ...(anim === 'blur' ? { clearProps: 'filter' } : {}),
          },
        );
      } else {
        if (reduced || first) gsap.set(el, { autoAlpha: 0 });
        else gsap.to(el, { autoAlpha: 0, duration: forward ? 0.45 : 0.25, ease: 'power2.out' });
      }
    });
    prev.current = step;
  }, [step, reduced, ref]);

  // Elements mounted later (conditional UI) get their correct state immediately.
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root || prev.current === null) return;
    root.querySelectorAll<HTMLElement>('[data-step]:not([data-vis])').forEach((el) => {
      const s = Number(el.dataset.step ?? 0);
      const until = el.dataset.until !== undefined ? Number(el.dataset.until) : Infinity;
      const visible = step >= s && step <= until;
      el.dataset.vis = visible ? '1' : '0';
      if (visible && !reduced) gsap.fromTo(el, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.45, ease: 'power2.out' });
      else gsap.set(el, { autoAlpha: visible ? 1 : 0 });
    });
  });

  useEffect(() => () => {
    const root = ref.current;
    if (root) gsap.killTweensOf(root.querySelectorAll('[data-step]'));
  }, [ref]);
}

/** Helper: highlight state for "current" item in a sequence. */
export const stepState = (step: number, at: number) => (step === at ? 'current' : step > at ? 'done' : 'pending');
