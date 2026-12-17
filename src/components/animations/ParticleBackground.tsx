import { useEffect, useRef } from 'react';

/** Subtle drifting network of particles drawn on a canvas. Static when reduced motion is on. */
export function ParticleBackground({ reduced, density = 46, color = '83,183,255' }: { reduced: boolean; density?: number; color?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const c = cv.getContext('2d');
    if (!c) return;
    const W = (cv.width = 1920), H = (cv.height = 1080);
    // deterministic seed so every run looks the same
    let seed = 7;
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
    const pts = Array.from({ length: density }, () => ({ x: rnd() * W, y: rnd() * H, vx: (rnd() - 0.5) * 0.25, vy: (rnd() - 0.5) * 0.25, r: 1 + rnd() * 1.6 }));
    let raf = 0;
    const draw = () => {
      c.clearRect(0, 0, W, H);
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        if (!reduced) {
          p.x += p.vx; p.y += p.vy;
          if (p.x < 0 || p.x > W) p.vx *= -1;
          if (p.y < 0 || p.y > H) p.vy *= -1;
        }
        for (let j = i + 1; j < pts.length; j++) {
          const q = pts[j];
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 190) {
            c.strokeStyle = `rgba(${color},${0.09 * (1 - d / 190)})`;
            c.lineWidth = 1;
            c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(q.x, q.y); c.stroke();
          }
        }
        c.fillStyle = `rgba(${color},0.45)`;
        c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [reduced, density, color]);
  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full opacity-70" aria-hidden />;
}

/** Static ambient backdrop: soft glows + grid. */
export function Ambient({ tint = '#398BFF' }: { tint?: string }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute inset-0 stage-grid opacity-60" style={{ maskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 75%)', WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 30%, transparent 75%)' }} />
      <div className="absolute -left-40 -top-40 h-[700px] w-[700px] rounded-full opacity-[0.16] blur-[120px]" style={{ background: tint }} />
      <div className="absolute -bottom-60 -right-40 h-[760px] w-[760px] rounded-full bg-brand-purple opacity-[0.10] blur-[140px]" />
    </div>
  );
}
