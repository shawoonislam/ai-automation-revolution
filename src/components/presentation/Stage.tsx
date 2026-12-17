import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

export const STAGE_W = 1920;
export const STAGE_H = 1080;

const ScaleCtx = createContext(1);
/** Current CSS scale of the 1920x1080 stage — needed to convert pointer coordinates. */
export const useStageScale = () => useContext(ScaleCtx);

/** A fixed 1920x1080 canvas that scales to fit its container (letterboxed). */
export function Stage({ children, className = '' }: { children: ReactNode; className?: string }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const r = el.getBoundingClientRect();
      setScale(Math.min(r.width / STAGE_W, r.height / STAGE_H));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={wrap} className={`relative h-full w-full overflow-hidden ${className}`}>
      <div
        className="absolute left-1/2 top-1/2 overflow-hidden bg-ink-900"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: 'center center' }}
      >
        <ScaleCtx.Provider value={scale}>{children}</ScaleCtx.Provider>
      </div>
    </div>
  );
}
