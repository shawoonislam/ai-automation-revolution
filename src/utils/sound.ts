/** Tiny synthesized sound kit (Web Audio). No audio files, works fully offline. */
type SoundName = 'click' | 'place' | 'connect' | 'run' | 'success' | 'error' | 'chapter' | 'reveal';

let ctx: AudioContext | null = null;
let muted = localStorage.getItem('aar-muted') === '1';
const listeners = new Set<(m: boolean) => void>();

export const isMuted = () => muted;
export function setMuted(m: boolean) {
  muted = m;
  localStorage.setItem('aar-muted', m ? '1' : '0');
  listeners.forEach((l) => l(m));
}
export function onMuteChange(fn: (m: boolean) => void) {
  listeners.add(fn);
  return () => { listeners.delete(fn); };
}

function tone(freq: number, dur: number, type: OscillatorType, gain: number, delay = 0, slideTo?: number) {
  if (!ctx) return;
  const t = ctx.currentTime + delay;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(ctx.destination);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export function play(name: SoundName) {
  if (muted) return;
  try {
    if (!ctx) ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
  } catch { return; }
  switch (name) {
    case 'click': tone(1200, 0.05, 'sine', 0.04); break;
    case 'reveal': tone(660, 0.12, 'sine', 0.035, 0, 880); break;
    case 'place': tone(420, 0.12, 'triangle', 0.06); tone(640, 0.1, 'sine', 0.04, 0.06); break;
    case 'connect': tone(520, 0.08, 'sine', 0.05); tone(780, 0.12, 'sine', 0.05, 0.07); break;
    case 'run': tone(300, 0.25, 'sine', 0.04, 0, 600); break;
    case 'success': tone(660, 0.12, 'sine', 0.05); tone(880, 0.12, 'sine', 0.05, 0.1); tone(1320, 0.2, 'sine', 0.04, 0.2); break;
    case 'error': tone(220, 0.18, 'square', 0.03); tone(170, 0.25, 'square', 0.03, 0.15); break;
    case 'chapter': tone(196, 0.6, 'sine', 0.05, 0, 392); tone(392, 0.7, 'sine', 0.03, 0.2, 588); break;
  }
}
