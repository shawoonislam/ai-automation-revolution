import { useState } from 'react';
import { X, Gamepad2, Printer, RotateCcw } from 'lucide-react';
import { slides } from '../../slides/slideData';
import { chapters, chapterById } from '../../data/chapters';

/** Grid of all slides with chapter filtering. Click a card to jump. */
export function SlideOverview({ current, onPick, onClose, onRestart }: { current: number; onPick: (i: number) => void; onClose: () => void; onRestart: () => void }) {
  const [filter, setFilter] = useState<number | 'all'>('all');
  const list = slides.map((s, i) => ({ s, i })).filter(({ s }) => !s.bonus && (filter === 'all' || s.chapter === filter));
  const bonusIdx = slides.findIndex((s) => s.bonus);
  return (
    <div className="fixed inset-0 z-[60] flex flex-col bg-ink-900/95 backdrop-blur-md" role="dialog" aria-label="Slide overview">
      <div className="flex items-center gap-3 border-b border-white/10 px-8 py-4">
        <h2 className="text-[22px] font-bold">Slide Overview</h2>
        <div className="ml-4 flex flex-wrap gap-2">
          <button type="button" onClick={() => setFilter('all')} className={`rounded-full px-3.5 py-1.5 text-[14px] font-semibold ${filter === 'all' ? 'bg-brand-blue text-white' : 'bg-white/5 text-txt-2 hover:text-txt-1'}`}>All</button>
          {chapters.filter((c) => c.id > 0).map((c) => (
            <button key={c.id} type="button" onClick={() => setFilter(c.id)}
              className={`rounded-full px-3.5 py-1.5 text-[14px] font-semibold ${filter === c.id ? 'text-ink-900' : 'bg-white/5 text-txt-2 hover:text-txt-1'}`}
              style={filter === c.id ? { background: c.color } : undefined}>
              {String(c.id).padStart(2, '0')} · {c.en}
            </button>
          ))}
        </div>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={onRestart} className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-[14px] hover:bg-white/5"><RotateCcw size={16} /> Restart presentation</button>
          <a href="?view=handout" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl border border-white/10 px-3 py-2 text-[14px] hover:bg-white/5"><Printer size={16} /> Print / Export handout</a>
          <button type="button" onClick={onClose} aria-label="Close overview" className="rounded-xl p-2 hover:bg-white/10"><X /></button>
        </div>
      </div>
      <div className="thin-scroll flex-1 overflow-y-auto p-8">
        <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
          {list.map(({ s, i }) => {
            const ch = chapterById(s.chapter);
            const I = s.icon;
            return (
              <button key={s.id} type="button" onClick={() => onPick(i)}
                className={`group overflow-hidden rounded-2xl border text-left transition-all hover:-translate-y-1 ${i === current ? 'border-brand-electric shadow-[0_0_30px_-6px_rgba(83,183,255,.6)]' : 'border-white/10 hover:border-white/25'}`}>
                <div className="relative aspect-video overflow-hidden" style={{ background: `radial-gradient(circle at 30% 30%, ${ch.color}40, #0D1322 70%)` }}>
                  <div className="absolute inset-0 stage-grid opacity-50" />
                  <I size={54} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" style={{ color: ch.color }} />
                  <span className="absolute left-3 top-2 font-mono text-[28px] font-extrabold text-white/80">{String(s.id).padStart(2, '0')}</span>
                  {s.layout === 'workspace' && <span className="absolute bottom-2 right-2 rounded bg-ok/20 px-1.5 text-[11px] font-bold text-ok">INTERACTIVE</span>}
                </div>
                <div className="bg-ink-800 p-3">
                  <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: ch.color }}>Ch {String(ch.id).padStart(2, '0')} · {ch.en}</div>
                  <div className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug">{s.title}</div>
                </div>
              </button>
            );
          })}
        </div>
        {(filter === 'all') && (
          <button type="button" onClick={() => onPick(bonusIdx)}
            className="mt-8 flex w-full items-center gap-6 rounded-2xl border border-warn/40 bg-gradient-to-r from-warn/15 to-transparent p-6 text-left hover:border-warn">
            <Gamepad2 size={48} className="text-warn" />
            <div>
              <div className="text-[13px] font-bold uppercase tracking-widest text-warn">Bonus interactive activity</div>
              <div className="text-[26px] font-extrabold">CAN YOU FIND THE AUTOMATION OPPORTUNITY?</div>
              <div className="bn text-[16px] text-txt-2">৪টি Business · Audience Game · উত্তর শুধু Presenter চাইলে Reveal হবে</div>
            </div>
          </button>
        )}
      </div>
    </div>
  );
}
