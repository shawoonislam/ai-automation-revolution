import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/** Counts up to `value` when `active` becomes true. */
export function CounterAnimation({ value, active, reduced, prefix = '', suffix = '', decimals = 0, duration = 1.6, className = '' }: {
  value: number; active: boolean; reduced: boolean; prefix?: string; suffix?: string; decimals?: number; duration?: number; className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fmt = (n: number) => `${prefix}${n.toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals })}${suffix}`;
    if (!active) { el.textContent = fmt(0); return; }
    if (reduced) { el.textContent = fmt(value); return; }
    const o = { v: 0 };
    const tw = gsap.to(o, { v: value, duration, ease: 'power2.out', onUpdate: () => { el.textContent = fmt(o.v); } });
    return () => { tw.kill(); };
  }, [value, active, reduced, prefix, suffix, decimals, duration]);
  return <span ref={ref} className={className}>{prefix}0{suffix}</span>;
}
