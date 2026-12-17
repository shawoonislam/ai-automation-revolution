import { useState } from 'react';
import { ChevronDown, ChevronRight } from 'lucide-react';

function Value({ v, depth }: { v: unknown; depth: number }) {
  if (v === null) return <span className="json-null">null</span>;
  if (typeof v === 'string') return <span className="json-str">"{v}"</span>;
  if (typeof v === 'number') return <span className="json-num">{v}</span>;
  if (typeof v === 'boolean') return <span className="json-bool">{String(v)}</span>;
  return <Node v={v as object} depth={depth} />;
}

function Node({ v, depth }: { v: object; depth: number }) {
  const [open, setOpen] = useState(depth < 2);
  const isArr = Array.isArray(v);
  const entries = Object.entries(v);
  const [o, c] = isArr ? ['[', ']'] : ['{', '}'];
  if (!entries.length) return <span className="text-txt-2">{o}{c}</span>;
  return (
    <span>
      <button type="button" onClick={() => setOpen(!open)} className="inline-flex items-center text-txt-2 hover:text-txt-1" aria-label={open ? 'Collapse' : 'Expand'}>
        {open ? <ChevronDown size={13} /> : <ChevronRight size={13} />}{o}
      </button>
      {!open && <span className="text-txt-3"> {entries.length} items {c}</span>}
      {open && (
        <>
          {entries.map(([k, val], i) => (
            <div key={k} style={{ paddingLeft: 16 }}>
              {!isArr && <span className="json-key">"{k}"</span>}{!isArr && ': '}
              <Value v={val} depth={depth + 1} />{i < entries.length - 1 ? ',' : ''}
            </div>
          ))}
          <span className="text-txt-2">{c}</span>
        </>
      )}
    </span>
  );
}

/** Expandable, syntax-highlighted JSON viewer. Always labelled as sample data. */
export function JsonView({ data, label, className = '', size = 15 }: { data: unknown; label?: string; className?: string; size?: number }) {
  return (
    <div className={`rounded-xl border border-white/10 bg-[#070A12] ${className}`}>
      {label && (
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 text-[12px] font-semibold uppercase tracking-wider text-txt-2">
          <span>{label}</span><span className="rounded bg-warn/15 px-1.5 text-warn">Sample data</span>
        </div>
      )}
      <pre className="thin-scroll overflow-auto p-3 font-mono leading-[1.55]" style={{ fontSize: size }}>
        <Value v={data} depth={0} />
      </pre>
    </div>
  );
}

/** Static highlighted JSON (no interactivity) for slides. */
export function JsonBlock({ data, size = 20, className = '' }: { data: unknown; size?: number; className?: string }) {
  const json = JSON.stringify(data, null, 2);
  const html = json
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false)\b|\bnull\b|-?\d+(?:\.\d+)?/g, (m, str, colon, bool) => {
      if (str) return colon ? `<span class="json-key">${str}</span>${colon}` : `<span class="json-str">${str}</span>`;
      if (bool) return `<span class="json-bool">${m}</span>`;
      if (m === 'null') return `<span class="json-null">${m}</span>`;
      return `<span class="json-num">${m}</span>`;
    });
  return <pre className={`font-mono leading-[1.5] ${className}`} style={{ fontSize: size }} dangerouslySetInnerHTML={{ __html: html }} />;
}
