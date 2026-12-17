import { useEffect, useRef, useState } from 'react';
import {
  ChevronLeft, ChevronRight, RotateCcw, LayoutGrid, Maximize, Minimize, MonitorSpeaker, StickyNote, Volume2, VolumeX, Keyboard,
  Play, Square, Accessibility, Clapperboard,
} from 'lucide-react';
import type { Presentation } from '../../hooks/usePresentation';
import { maxStep } from '../../utils/slideNavigation';
import { slides, LAST_LINEAR } from '../../slides/slideData';
import { useSettings } from './Settings';
import { SlideCounter } from './SlideCounter';

interface Props {
  p: Presentation;
  fullscreen: boolean;
  onFullscreen: () => void;
  onOverview: () => void;
  onNotes: () => void;
  onHelp: () => void;
  onJump: () => void;
  onPresenterWindow: () => void;
  forceVisible?: boolean;
}

/** Minimal floating control bar. Hides after inactivity; reappears on mouse movement. */
export function PresenterControls({ p, fullscreen, onFullscreen, onOverview, onNotes, onHelp, onJump, onPresenterWindow, forceVisible }: Props) {
  const [visible, setVisible] = useState(true);
  const hover = useRef(false);
  const { reduced, setReduced, muted, setMuted } = useSettings();

  useEffect(() => {
    let t = window.setTimeout(() => setVisible(false), 3000);
    const wake = () => {
      setVisible(true);
      window.clearTimeout(t);
      t = window.setTimeout(() => { if (!hover.current) setVisible(false); }, 2600);
    };
    window.addEventListener('mousemove', wake);
    window.addEventListener('pointerdown', wake);
    return () => { window.clearTimeout(t); window.removeEventListener('mousemove', wake); window.removeEventListener('pointerdown', wake); };
  }, []);

  const { nav, slide } = p;
  const total = maxStep(slide);
  const show = visible || forceVisible;
  const nextIdx = nav.step >= total ? Math.min(nav.slide + 1, LAST_LINEAR) : nav.slide;
  const nextLabel = nav.step < total
    ? (nav.step + 1 > slide.steps ? 'Audience question' : slide.stepLabels[nav.step] ?? 'Next reveal')
    : nav.slide >= LAST_LINEAR ? 'End' : slides[nextIdx].title;

  const Btn = ({ onClick, label, children, active }: { onClick: () => void; label: string; children: React.ReactNode; active?: boolean }) => (
    <button type="button" onClick={onClick} aria-label={label} title={label}
      className={`grid h-10 w-10 place-items-center rounded-xl transition-colors ${active ? 'bg-brand-blue/25 text-[#9FD3FF]' : 'text-txt-2 hover:bg-white/10 hover:text-txt-1'}`}>
      {children}
    </button>
  );

  return (
    <div
      className={`fixed bottom-5 left-1/2 z-50 -translate-x-1/2 transition-all duration-300 ${show ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}
      onMouseEnter={() => { hover.current = true; }} onMouseLeave={() => { hover.current = false; }}
      role="toolbar" aria-label="Presentation controls"
    >
      <div className="glass flex items-center gap-1 rounded-2xl px-2 py-1.5 shadow-2xl">
        <Btn onClick={p.prev} label="Previous (←)"><ChevronLeft size={20} /></Btn>
        <div className="flex items-center gap-1 px-1" aria-label={`Step ${nav.step} of ${total}`}>
          {Array.from({ length: total + 1 }).map((_, i) => (
            <button key={i} type="button" onClick={() => p.goto(nav.slide, i)}
              title={i === 0 ? 'Hook' : i > slide.steps ? 'Audience question' : slide.stepLabels[i - 1]}
              aria-label={`Go to step ${i}`}
              className={`h-2.5 rounded-full transition-all ${i === nav.step ? 'w-6 bg-brand-electric' : i < nav.step ? 'w-2.5 bg-brand-electric/50' : 'w-2.5 bg-white/15 hover:bg-white/30'} ${i === total ? 'ring-1 ring-warn/60' : ''}`} />
          ))}
        </div>
        <Btn onClick={p.next} label="Next (→ / Space)"><ChevronRight size={20} /></Btn>
        <span className="mx-1 h-6 w-px bg-white/10" />
        <SlideCounter slide={slide} index={nav.slide} onClick={onJump} />
        <span className="mx-1 h-6 w-px bg-white/10" />
        <Btn onClick={p.restartSlide} label="Restart slide animation (R)"><RotateCcw size={18} /></Btn>
        <Btn onClick={() => p.setAuto(p.auto === 'slide' ? 'off' : 'slide')} label="Play all steps of this slide" active={p.auto === 'slide'}>
          {p.auto === 'slide' ? <Square size={16} /> : <Play size={18} />}
        </Btn>
        <Btn onClick={() => p.setAuto(p.auto === 'demo' ? 'off' : 'demo')} label="Demo mode: auto-play the whole deck" active={p.auto === 'demo'}><Clapperboard size={18} /></Btn>
        <Btn onClick={onOverview} label="Slide overview (M)"><LayoutGrid size={18} /></Btn>
        <Btn onClick={onNotes} label="Speaker notes (N)"><StickyNote size={18} /></Btn>
        <Btn onClick={onPresenterWindow} label="Open presenter window"><MonitorSpeaker size={18} /></Btn>
        <Btn onClick={() => setReduced(!reduced)} label={reduced ? 'Reduced motion: on' : 'Reduced motion: off'} active={reduced}><Accessibility size={18} /></Btn>
        <Btn onClick={() => setMuted(!muted)} label={muted ? 'Unmute sounds' : 'Mute sounds'}>{muted ? <VolumeX size={18} /> : <Volume2 size={18} />}</Btn>
        <Btn onClick={onFullscreen} label="Fullscreen (F)">{fullscreen ? <Minimize size={18} /> : <Maximize size={18} />}</Btn>
        <Btn onClick={onHelp} label="Keyboard shortcuts (H)"><Keyboard size={18} /></Btn>
      </div>
      <div className="bn mt-1.5 text-center text-[12px] text-txt-3">Next → {nextLabel}</div>
    </div>
  );
}
