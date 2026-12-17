import { useLayoutEffect, useRef, useState } from 'react';
import type { SlideDef } from '../../slides/types';
import { chapterById } from '../../data/chapters';
import { useStepReveal } from '../../hooks/useAnimationStep';
import { KineticTypography } from '../animations/KineticTypography';
import { Ambient } from '../animations/ParticleBackground';
import { AudienceQuestion } from './AudienceQuestion';

export function SlideRenderer({ slide, step, reduced, thumbnail = false }: { slide: SlideDef; step: number; reduced: boolean; thumbnail?: boolean }) {
  const contentRef = useRef<HTMLDivElement>(null);
  useStepReveal(contentRef, Math.min(step, slide.steps), reduced || thumbnail);
  const ch = chapterById(slide.chapter);
  const layout = slide.layout ?? 'default';
  const questionVisible = step > slide.steps;
  const Comp = slide.Component;
  const long = slide.hook.length > 64;
  const headerRef = useRef<HTMLElement>(null);
  const [headerH, setHeaderH] = useState(long ? 190 : 140);
  useLayoutEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setHeaderH(el.offsetHeight));
    ro.observe(el);
    setHeaderH(el.offsetHeight);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden bg-ink-900 text-txt-1">
      {layout !== 'hero' && <Ambient tint={ch.color} />}

      {layout === 'default' && (
        <header ref={headerRef} className="absolute left-[96px] right-[96px] top-[56px] z-10">
          <div className="flex items-center gap-4">
            <span className="chip" style={{ color: ch.color, borderColor: `${ch.color}55`, background: `${ch.color}14` }}>
              {slide.bonus ? 'BONUS' : `CHAPTER ${String(ch.id).padStart(2, '0')}`} · {ch.en}
            </span>
            <span className="kicker text-txt-2" style={{ color: '#A6B1C5' }}>
              {slide.bonus ? '' : `${String(slide.id).padStart(2, '0')} — `}{slide.title}
            </span>
          </div>
          <KineticTypography key={slide.id} text={slide.hook} reduced={reduced || thumbnail}
            className={`bn mt-6 max-w-[1680px] font-bold leading-[1.28] tracking-[-0.01em] ${long ? 'text-[48px]' : 'text-[60px]'}`} />
        </header>
      )}

      {layout === 'workspace' && (
        <header className="absolute left-[40px] right-[40px] top-[30px] z-10 flex items-center gap-5">
          <span className="chip shrink-0" style={{ color: ch.color, borderColor: `${ch.color}55`, background: `${ch.color}14` }}>
            {String(slide.id).padStart(2, '0')} · {slide.title}
          </span>
          <KineticTypography key={slide.id} text={slide.hook} reduced={reduced || thumbnail}
            className="bn truncate text-[40px] font-bold leading-[1.3]" />
        </header>
      )}

      <main
        ref={contentRef}
        className={`absolute z-[5] transition-[filter,opacity] duration-500 ${
          layout === 'workspace' ? 'bottom-[24px] left-[32px] right-[32px] top-[112px]'
            : layout === 'hero' ? 'inset-0'
              : 'bottom-[56px] left-[96px] right-[96px]'
        }`}
        style={{ ...(layout === 'default' ? { top: 56 + headerH + 40 } : {}), ...(questionVisible ? { filter: 'blur(2px)', opacity: 0.35 } : {}) }}
        aria-hidden={questionVisible}
      >
        <Comp step={Math.min(step, slide.steps)} reduced={reduced || thumbnail} />
      </main>

      <AudienceQuestion question={slide.question} visible={questionVisible} reduced={reduced || thumbnail} />
    </div>
  );
}
