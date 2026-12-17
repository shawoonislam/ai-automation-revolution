import { X } from 'lucide-react';

const KEYS: [string, string][] = [
  ['→  /  Space  /  Enter  /  PgDn', 'Next animation step, then next slide'],
  ['←  /  PgUp', 'Reverse last step, then previous slide'],
  ['↑  /  ↓', 'Previous / next slide'],
  ['Home  /  End', 'First / last slide'],
  ['R', 'Restart current slide animation'],
  ['P', 'Play all remaining steps of this slide'],
  ['M  /  Esc', 'Slide overview (Esc closes overlays)'],
  ['N', 'Speaker notes + timer'],
  ['G', 'Jump to slide number'],
  ['F', 'Toggle fullscreen'],
  ['B', 'Blackout screen'],
  ['S', 'Mute / unmute sounds'],
  ['H  /  ?', 'This help'],
];

export function HelpOverlay({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/70 backdrop-blur-sm" onClick={onClose} role="dialog" aria-label="Keyboard shortcuts">
      <div className="card w-[720px] p-8" onClick={(e) => e.stopPropagation()}>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-[24px] font-bold">Keyboard Shortcuts</h2>
          <button type="button" onClick={onClose} aria-label="Close help" className="rounded-lg p-2 hover:bg-white/10"><X /></button>
        </div>
        <div className="grid grid-cols-[260px_1fr] gap-y-2.5">
          {KEYS.map(([k, v]) => (
            <div key={k} className="contents">
              <kbd className="w-fit rounded-lg border border-white/15 bg-ink-900 px-2.5 py-1 font-mono text-[14px] text-[#9FD3FF]">{k}</kbd>
              <span className="text-[16px] text-txt-2">{v}</span>
            </div>
          ))}
        </div>
        <p className="mt-6 text-[14px] text-txt-3">Shortcuts are paused while typing in an input. In the workflow editor: drag nodes, drag from an output handle to an input handle to connect, click a connection to remove it, scroll to zoom, Delete removes the selection.</p>
      </div>
    </div>
  );
}

export function JumpDialog({ max, onJump, onClose }: { max: number; onJump: (n: number) => void; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[70] grid place-items-center bg-black/60" onClick={onClose} role="dialog" aria-label="Jump to slide">
      <form className="card flex items-center gap-3 p-6" onClick={(e) => e.stopPropagation()}
        onSubmit={(e) => { e.preventDefault(); const v = Number(new FormData(e.currentTarget).get('n')); if (v >= 1 && v <= max) onJump(v - 1); }}>
        <label className="text-[18px] font-semibold" htmlFor="jump-n">Go to slide</label>
        <input id="jump-n" name="n" type="number" min={1} max={max} autoFocus
          onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
          className="w-24 rounded-lg border border-white/15 bg-ink-900 px-3 py-2 text-[18px] outline-none focus:border-brand-electric" />
        <button type="submit" className="rounded-lg bg-brand-blue px-4 py-2 font-semibold">Go</button>
      </form>
    </div>
  );
}
