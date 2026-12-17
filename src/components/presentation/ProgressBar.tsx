import { slides, LAST_LINEAR } from '../../slides/slideData';
import { chapters } from '../../data/chapters';
import { maxStep } from '../../utils/slideNavigation';

/** Thin, always-visible progress indicator segmented by chapter. */
export function ProgressBar({ slide, step }: { slide: number; step: number }) {
  const total = LAST_LINEAR + 1;
  const frac = Math.min(1, (Math.min(slide, LAST_LINEAR) + step / (maxStep(slides[slide]) + 1)) / total);
  return (
    <div className="pointer-events-none fixed bottom-0 left-0 right-0 z-40 h-[4px] bg-white/[.04]" aria-hidden>
      <div className="h-full bg-gradient-to-r from-brand-electric via-brand-cyan to-brand-purple transition-[width] duration-500" style={{ width: `${frac * 100}%` }} />
      {chapters.filter((c) => c.id > 0).map((c) => {
        const first = slides.findIndex((s) => s.chapter === c.id);
        return <span key={c.id} className="absolute top-0 h-full w-[2px] bg-ink-900" style={{ left: `${(first / total) * 100}%` }} />;
      })}
    </div>
  );
}
