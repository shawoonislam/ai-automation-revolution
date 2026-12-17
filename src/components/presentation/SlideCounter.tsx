import { LAST_LINEAR } from '../../slides/slideData';
import type { SlideDef } from '../../slides/types';

export function SlideCounter({ slide, index, onClick }: { slide: SlideDef; index: number; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} title="Jump to slide (G)"
      className="rounded-lg px-2.5 py-1.5 font-mono text-[14px] font-semibold text-txt-1 hover:bg-white/10">
      {slide.bonus ? 'BONUS' : `${String(index + 1).padStart(2, '0')} / ${LAST_LINEAR + 1}`}
    </button>
  );
}
