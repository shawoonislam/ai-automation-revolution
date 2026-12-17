import { X, Timer, Play, Pause, RotateCcw } from 'lucide-react';
import type { SlideDef } from '../../slides/types';
import { maxStep } from '../../utils/slideNavigation';
import { chapterById } from '../../data/chapters';
import { useWorkshopTimer, fmtTime } from '../../hooks/useWorkshopTimer';

export const WORKSHOP_MINUTES = 90;

export function StepList({ slide, step, onStep }: { slide: SlideDef; step: number; onStep: (s: number) => void }) {
  const labels = ['Opening hook', ...slide.stepLabels, 'Audience question'];
  return (
    <ol className="space-y-1">
      {labels.map((l, i) => (
        <li key={i}>
          <button type="button" onClick={() => onStep(i)}
            className={`bn flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-[14px] ${i === step ? 'bg-brand-blue/20 text-[#9FD3FF]' : i < step ? 'text-txt-2' : 'text-txt-3 hover:bg-white/5'}`}>
            <span className="w-5 font-mono text-[12px]">{i}</span>{l}
          </button>
        </li>
      ))}
    </ol>
  );
}

export function TimerBox({ compact = false }: { compact?: boolean }) {
  const t = useWorkshopTimer();
  const remaining = WORKSHOP_MINUTES * 60000 - t.elapsed;
  return (
    <div className="flex items-center gap-3">
      <Timer size={18} className="text-brand-cyan" />
      <div>
        <div className={`font-mono font-bold ${compact ? 'text-[20px]' : 'text-[28px]'}`}>{fmtTime(t.elapsed)}</div>
        <div className={`text-[12px] ${remaining < 0 ? 'text-bad' : 'text-txt-3'}`}>{remaining >= 0 ? `${fmtTime(remaining)} left of ${WORKSHOP_MINUTES} min` : `${fmtTime(-remaining)} over time`}</div>
      </div>
      <div className="ml-1 flex gap-1">
        <button type="button" onClick={t.running ? t.pause : t.start} aria-label={t.running ? 'Pause timer' : 'Start timer'} className="rounded-lg p-1.5 hover:bg-white/10">{t.running ? <Pause size={16} /> : <Play size={16} />}</button>
        <button type="button" onClick={t.reset} aria-label="Reset timer" className="rounded-lg p-1.5 hover:bg-white/10"><RotateCcw size={16} /></button>
      </div>
    </div>
  );
}

/** Single-window presenter overlay (N). */
export function SpeakerNotes({ slide, step, next, onStep, onClose }: { slide: SlideDef; step: number; next?: SlideDef; onStep: (s: number) => void; onClose: () => void }) {
  const ch = chapterById(slide.chapter);
  return (
    <aside className="fixed bottom-24 right-5 top-5 z-[55] flex w-[400px] flex-col rounded-2xl border border-white/10 bg-ink-800/97 shadow-2xl backdrop-blur" aria-label="Speaker notes">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <TimerBox compact />
        <button type="button" onClick={onClose} aria-label="Close notes" className="rounded-lg p-1.5 hover:bg-white/10"><X size={18} /></button>
      </div>
      <div className="thin-scroll flex-1 overflow-y-auto p-4">
        <div className="text-[12px] font-bold uppercase tracking-wider" style={{ color: ch.color }}>{slide.bonus ? 'Bonus' : `Slide ${slide.id}`} · {ch.en}</div>
        <div className="text-[19px] font-bold">{slide.title}</div>
        <div className="mt-1 text-[13px] text-txt-2">Step {step} / {maxStep(slide)}</div>
        <div className="mt-4 text-[12px] font-bold uppercase tracking-wider text-txt-3">Speaker notes</div>
        <ul className="mt-2 space-y-2">
          {slide.notes.map((n, i) => <li key={i} className="bn rounded-lg bg-white/[.03] p-2.5 text-[15px] leading-relaxed">{n}</li>)}
        </ul>
        <div className="mt-4 text-[12px] font-bold uppercase tracking-wider text-txt-3">Steps</div>
        <StepList slide={slide} step={step} onStep={onStep} />
        {next && <div className="mt-4 rounded-lg border border-white/10 p-3 text-[14px]"><span className="text-txt-3">Next slide: </span>{next.title}</div>}
      </div>
    </aside>
  );
}
