import { useEffect, useRef, useState } from 'react';
import { Search, Plus, Sparkles, X } from 'lucide-react';
import { CATEGORIES, NODE_DEFS, type NodeType } from '../../data/workflowData';

interface Props {
  search: string; setSearch: (s: string) => void; typedSearch?: string; reduced: boolean;
  highlight?: string; suggested: NodeType[]; onAdd: (t: NodeType) => void; onClose: () => void;
}

/** Left panel: searchable, categorized node library with click-to-add and drag-and-drop. */
export function NodeLibrary({ search, setSearch, typedSearch, reduced, highlight, suggested, onAdd, onClose }: Props) {
  const [cat, setCat] = useState<string>('All');
  const typing = useRef<number>();

  // Typewriter effect when a scene asks for a search term.
  useEffect(() => {
    window.clearInterval(typing.current);
    if (typedSearch === undefined) return;
    if (reduced || !typedSearch) { setSearch(typedSearch); return; }
    let i = 0;
    setSearch('');
    typing.current = window.setInterval(() => {
      i++;
      setSearch(typedSearch.slice(0, i));
      if (i >= typedSearch.length) window.clearInterval(typing.current);
    }, 90);
    return () => window.clearInterval(typing.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typedSearch]);

  const q = search.trim().toLowerCase();
  const list = Object.values(NODE_DEFS).filter((d) =>
    (cat === 'All' || d.category === cat) &&
    (!q || d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q) || d.type.includes(q) || d.description.toLowerCase().includes(q)));

  const Item = ({ t }: { t: NodeType }) => {
    const d = NODE_DEFS[t];
    const I = d.icon;
    const hl = highlight === `lib:${t}`;
    return (
      <div draggable onDragStart={(e) => { e.dataTransfer.setData('application/x-node-type', t); e.dataTransfer.effectAllowed = 'copy'; }}
        className={`group flex cursor-grab items-center gap-3 rounded-xl border p-2.5 transition-colors ${hl ? 'anim-glow border-brand-electric bg-brand-blue/10' : 'border-transparent hover:border-white/10 hover:bg-white/[.04]'}`}>
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg" style={{ background: `${d.color}1f`, color: d.color }}><I size={20} /></div>
        <div className="min-w-0 flex-1">
          <div className="text-[15px] font-semibold text-txt-1">{d.name}</div>
          <div className="bn truncate text-[12px] text-txt-2">{d.description}</div>
        </div>
        <button type="button" onClick={() => onAdd(t)} aria-label={`Add ${d.name}`}
          className={`flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-[13px] font-semibold ${hl ? 'bg-brand-blue text-white' : 'bg-white/5 text-txt-2 group-hover:bg-brand-blue group-hover:text-white'}`}>
          <Plus size={14} /> Add
        </button>
      </div>
    );
  };

  return (
    <aside className={`flex h-full w-[318px] shrink-0 flex-col rounded-2xl border border-white/10 bg-ink-800/95 ${highlight === 'library' ? 'anim-glow' : ''}`} aria-label="Node library">
      <div className="flex items-center justify-between px-4 pb-2 pt-4">
        <h3 className="text-[17px] font-bold">Node Library</h3>
        <button type="button" onClick={onClose} aria-label="Close node library" className="rounded-md p-1 text-txt-2 hover:bg-white/5 hover:text-txt-1"><X size={18} /></button>
      </div>
      <div className="px-4">
        <label className={`flex items-center gap-2 rounded-xl border bg-ink-900 px-3 py-2.5 ${highlight === 'search' ? 'anim-glow border-brand-electric' : 'border-white/10'}`}>
          <Search size={17} className="text-txt-2" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search nodes…" aria-label="Search nodes"
            className="w-full bg-transparent text-[15px] text-txt-1 outline-none placeholder:text-txt-3" />
        </label>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {['All', ...CATEGORIES].map((c) => (
            <button key={c} type="button" onClick={() => setCat(c)}
              className={`rounded-full px-2.5 py-1 text-[12px] font-semibold ${cat === c ? 'bg-brand-blue text-white' : 'bg-white/5 text-txt-2 hover:text-txt-1'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="thin-scroll mt-3 flex-1 overflow-y-auto px-2 pb-3">
        {!q && suggested.length > 0 && cat === 'All' && (
          <div className={`mb-2 rounded-xl p-1 ${highlight === 'suggested' ? 'anim-glow bg-brand-blue/5' : ''}`}>
            <div className="flex items-center gap-1.5 px-2 py-1 text-[12px] font-bold uppercase tracking-wider text-brand-cyan"><Sparkles size={13} /> Suggested</div>
            {suggested.map((t) => <Item key={`s-${t}`} t={t} />)}
          </div>
        )}
        <div className="px-2 py-1 text-[12px] font-bold uppercase tracking-wider text-txt-3">{q ? `Results for “${search}”` : 'All nodes'}</div>
        {list.map((d) => <Item key={d.type} t={d.type} />)}
        {!list.length && <p className="bn px-3 py-6 text-center text-[14px] text-txt-2">কোনো Node পাওয়া যায়নি</p>}
      </div>
    </aside>
  );
}
