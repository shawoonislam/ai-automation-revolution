import { useCallback, useEffect, useState } from 'react';
import { slides, LAST_LINEAR } from './slides/slideData';
import { usePresentation } from './hooks/usePresentation';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { useWorkshopTimer } from './hooks/useWorkshopTimer';
import { SettingsProvider, useSettings } from './components/presentation/Settings';
import { Stage } from './components/presentation/Stage';
import { SlideRenderer } from './components/presentation/SlideRenderer';
import { SlideTransition } from './components/presentation/SlideTransition';
import { ProgressBar } from './components/presentation/ProgressBar';
import { PresenterControls } from './components/presentation/PresenterControls';
import { SlideOverview } from './components/presentation/SlideOverview';
import { SpeakerNotes } from './components/presentation/SpeakerNotes';
import { HelpOverlay, JumpDialog } from './components/presentation/HelpOverlay';
import { PresenterView } from './components/presentation/PresenterView';
import { Handout } from './components/presentation/Handout';

const params = new URLSearchParams(location.search);
const VIEW = params.get('view');
const CLEAN = params.has('clean');

function AudienceView() {
  const p = usePresentation(slides, LAST_LINEAR);
  const { reduced, muted, setMuted } = useSettings();
  const timer = useWorkshopTimer();
  const [overview, setOverview] = useState(false);
  const [help, setHelp] = useState(false);
  const [notes, setNotes] = useState(false);
  const [jump, setJump] = useState(false);
  const [fs, setFs] = useState(false);

  useEffect(() => {
    const on = () => setFs(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', on);
    return () => document.removeEventListener('fullscreenchange', on);
  }, []);

  // Start the workshop clock automatically on the first advance.
  useEffect(() => {
    if ((p.nav.slide > 0 || p.nav.step > 0) && !timer.running && timer.elapsed === 0 && !CLEAN) timer.start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.nav]);

  const toggleFs = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);
  const openPresenter = () => window.open(`${location.pathname}?view=presenter`, 'aar-presenter', 'width=1440,height=900');
  const anyOverlay = overview || help || jump;
  const closeAll = () => { setOverview(false); setHelp(false); setJump(false); };

  useKeyboardNavigation({
    ArrowRight: p.next, Space: p.next, Enter: p.next, PageDown: p.next,
    ArrowLeft: p.prev, PageUp: p.prev,
    ArrowDown: p.nextSlide, ArrowUp: p.prevSlide,
    Home: () => p.goto(0), End: () => p.goto(LAST_LINEAR),
    r: p.restartSlide,
    p: () => p.setAuto(p.auto === 'slide' ? 'off' : 'slide'),
    m: () => setOverview((o) => !o),
    Escape: () => { if (anyOverlay) closeAll(); else if (notes) setNotes(false); else if (p.blackout) p.setBlackout(false); else setOverview(true); },
    n: () => setNotes((o) => !o),
    b: () => p.setBlackout((b) => !b),
    h: () => setHelp((o) => !o),
    '?': () => setHelp((o) => !o),
    f: toggleFs,
    g: () => setJump(true),
    s: () => setMuted(!muted),
  }, !jump);

  const nextSlide = slides[Math.min(p.nav.slide + 1, LAST_LINEAR)];

  return (
    <div className={`fixed inset-0 bg-black ${CLEAN ? '' : ''}`}>
      <Stage>
        <SlideTransition
          index={p.nav.slide} step={p.nav.step} dir={p.dir} reduced={reduced} replayKey={p.replayKey}
          chapterOf={(i) => slides[i].chapter}
          render={(i, s) => <SlideRenderer slide={slides[i]} step={s} reduced={reduced} />}
        />
      </Stage>
      {!CLEAN && <ProgressBar slide={p.nav.slide} step={p.nav.step} />}
      {!CLEAN && (
        <PresenterControls p={p} fullscreen={fs} onFullscreen={toggleFs} onOverview={() => setOverview(true)}
          onNotes={() => setNotes((o) => !o)} onHelp={() => setHelp(true)} onJump={() => setJump(true)} onPresenterWindow={openPresenter} />
      )}
      {notes && <SpeakerNotes slide={p.slide} step={p.nav.step} next={p.nav.slide < LAST_LINEAR ? nextSlide : undefined} onStep={(s) => p.goto(p.nav.slide, s)} onClose={() => setNotes(false)} />}
      {overview && <SlideOverview current={p.nav.slide} onPick={(i) => { p.goto(i); setOverview(false); }} onClose={() => setOverview(false)}
        onRestart={() => { p.goto(0); setOverview(false); timer.reset(); }} />}
      {help && <HelpOverlay onClose={() => setHelp(false)} />}
      {jump && <JumpDialog max={LAST_LINEAR + 1} onJump={(n) => { p.goto(n); setJump(false); }} onClose={() => setJump(false)} />}
      {p.blackout && <button type="button" aria-label="Exit blackout" className="fixed inset-0 z-[80] cursor-none bg-black" onClick={() => p.setBlackout(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      {VIEW === 'presenter' ? <PresenterView /> : VIEW === 'handout' ? <Handout /> : <AudienceView />}
    </SettingsProvider>
  );
}
