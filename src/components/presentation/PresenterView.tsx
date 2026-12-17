import { ChevronLeft, ChevronRight, RotateCcw, MonitorSpeaker } from 'lucide-react';
import { slides, LAST_LINEAR } from '../../slides/slideData';
import { usePresentation } from '../../hooks/usePresentation';
import { useKeyboardNavigation } from '../../hooks/useKeyboardNavigation';
import { maxStep, nextPosition } from '../../utils/slideNavigation';
import { chapterById } from '../../data/chapters';
import { Stage } from './Stage';
import { SlideRenderer } from './SlideRenderer';
import { StepList, TimerBox } from './SpeakerNotes';
import { useSettings } from './Settings';

/** Separate presenter dashboard window, kept in sync with the audience window via BroadcastChannel. */
export function PresenterView() {
  const p = usePresentation(slides, LAST_LINEAR);
  const { reduced } = useSettings();
  const { nav, slide } = p;
  const nxt = nextPosition(slides, nav, LAST_LINEAR);
  const nextSlide = slides[nxt.slide];
  const ch = chapterById(slide.chapter);
  useKeyboardNavigation({
    ArrowRight: p.next, Space: p.next, Enter: p.next, PageDown: p.next,
    ArrowLeft: p.prev, PageUp: p.prev, ArrowDown: p.nextSlide, ArrowUp: p.prevSlide,
    Home: () => p.goto(0), End: () => p.goto(LAST_LINEAR), r: p.restartSlide, b: () => p.setBlackout((b) => !b),
  });
  document.title = 'Presenter — AI Automation Revolution';

  return (
    <div className="flex h-full flex-col gap-4 bg-ink-900 p-5 text-txt-1">
      <div className="flex items-center gap-4">
        <MonitorSpeaker className="text-brand-cyan" />
        <div>
          <div className="text-[12px] font-bold uppercase tracking-wider" style={{ color: ch.color }}>{slide.bonus ? 'Bonus' : `Slide ${slide.id} / ${LAST_LINEAR + 1}`} · {ch.en}</div>
          <div className="text-[22px] font-bold">{slide.title}</div>
        </div>
        <div className="ml-6 rounded-xl bg-white/5 px-4 py-2 text-[15px]">Step <b>{nav.step}</b> / {maxStep(slide)}</div>
        <div className="ml-auto"><TimerBox /></div>
        <div className="flex gap-2">
          <button type="button" onClick={p.prev} className="flex items-center gap-1 rounded-xl border border-white/10 px-4 py-2.5 hover:bg-white/5"><ChevronLeft size={18} /> Prev</button>
          <button type="button" onClick={p.restartSlide} aria-label="Restart slide" className="rounded-xl border border-white/10 px-3 py-2.5 hover:bg-white/5"><RotateCcw size={18} /></button>
          <button type="button" onClick={p.next} className="flex items-center gap-1 rounded-xl bg-brand-blue px-5 py-2.5 font-semibold hover:brightness-110">Next <ChevronRight size={18} /></button>
          <button type="button" onClick={() => p.setBlackout((b) => !b)} className={`rounded-xl border px-3 py-2.5 text-[14px] ${p.blackout ? 'border-bad bg-bad/20' : 'border-white/10 hover:bg-white/5'}`}>Blackout</button>
        </div>
      </div>
      <div className="grid min-h-0 flex-1 grid-cols-[1fr_440px] gap-4">
        <div className="flex min-h-0 flex-col gap-2">
          <div className="text-[12px] font-bold uppercase tracking-wider text-txt-3">Current (audience view)</div>
          <div className="min-h-0 flex-1 overflow-hidden rounded-xl border border-white/10">
            <Stage><SlideRenderer key={`${nav.slide}-${p.replayKey}`} slide={slide} step={nav.step} reduced={reduced} /></Stage>
          </div>
        </div>
        <div className="flex min-h-0 flex-col gap-3">
          <div className="text-[12px] font-bold uppercase tracking-wider text-txt-3">Next: {nxt.slide === nav.slide ? (nxt.step > slide.steps ? 'audience question' : slide.stepLabels[nxt.step - 1]) : nextSlide.title}</div>
          <div className="pointer-events-none aspect-video overflow-hidden rounded-xl border border-white/10 opacity-90">
            <Stage><SlideRenderer key={`n-${nxt.slide}`} slide={nextSlide} step={nxt.step} reduced /></Stage>
          </div>
          <div className="thin-scroll min-h-0 flex-1 overflow-y-auto rounded-xl border border-white/10 bg-ink-800 p-4">
            <div className="text-[12px] font-bold uppercase tracking-wider text-txt-3">Speaker notes</div>
            <ul className="mt-2 space-y-2">{slide.notes.map((n, i) => <li key={i} className="bn text-[16px] leading-relaxed">• {n}</li>)}</ul>
            <div className="mt-4 text-[12px] font-bold uppercase tracking-wider text-txt-3">Animation steps (click to jump)</div>
            <StepList slide={slide} step={nav.step} onStep={(s) => p.goto(nav.slide, s)} />
            <div className="mt-4 rounded-lg bg-warn/10 p-3"><div className="text-[12px] font-bold uppercase text-warn">Closing question</div><div className="bn mt-1 text-[15px]">{slide.question}</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
