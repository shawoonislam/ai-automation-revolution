import { Play, X, Trash2, AlertTriangle, Lock } from 'lucide-react';
import { NODE_DEFS } from '../../data/workflowData';
import { cfg, type ExecState, type WFNode } from '../../utils/workflowEngine';
import { JsonView } from './DataInspector';

export type ConfigTab = 'params' | 'input' | 'output';

interface Props {
  node: WFNode; exec: ExecState; tab: ConfigTab; setTab: (t: ConfigTab) => void;
  visibleFields?: number; highlight?: string;
  onChange: (key: string, value: string) => void; onTest: () => void; onClose: () => void; onDelete: () => void;
}

/** Right panel: simulated configuration fields + input/output inspector for the selected node. */
export function NodeConfiguration({ node, exec, tab, setTab, visibleFields, highlight, onChange, onTest, onClose, onDelete }: Props) {
  const def = NODE_DEFS[node.type];
  const I = def.icon;
  const values = cfg(node);
  const rec = exec.records[node.id];
  const fields = def.fields.slice(0, visibleFields ?? def.fields.length);
  const isTrigger = def.category === 'Trigger';

  return (
    <aside className={`flex h-full w-[392px] shrink-0 flex-col rounded-2xl border border-white/10 bg-ink-800/95 ${highlight === 'config' ? 'anim-glow' : ''}`} aria-label="Node configuration">
      <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
        <div className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: `${def.color}22`, color: def.color }}><I size={20} /></div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[17px] font-bold">{node.label ?? def.name}</div>
          <div className="text-[12px] uppercase tracking-wider text-txt-3">{def.category} node · simulated</div>
        </div>
        <button type="button" onClick={onDelete} aria-label="Delete node" title="Delete node" className="rounded-md p-1.5 text-txt-3 hover:bg-bad/10 hover:text-bad"><Trash2 size={17} /></button>
        <button type="button" onClick={onClose} aria-label="Close configuration" className="rounded-md p-1.5 text-txt-2 hover:bg-white/5"><X size={18} /></button>
      </div>
      <div className="flex gap-1 px-3 pt-3" role="tablist">
        {(['params', 'input', 'output'] as ConfigTab[]).map((t) => (
          <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-1.5 text-[14px] font-semibold ${tab === t ? 'bg-brand-blue/20 text-[#9FD3FF]' : 'text-txt-2 hover:bg-white/5'} ${highlight === `tab:${t}` ? 'anim-glow' : ''}`}>
            {t === 'params' ? 'Parameters' : t === 'input' ? 'Input' : 'Output'}
          </button>
        ))}
      </div>

      <div className="thin-scroll flex-1 overflow-y-auto px-4 py-3">
        {tab === 'params' && (
          <div className="space-y-3.5">
            {fields.map((f) => {
              const hl = highlight === `field:${f.key}`;
              const common = `w-full rounded-lg border bg-ink-900 px-3 py-2 text-[14px] text-txt-1 outline-none focus:border-brand-electric ${hl ? 'border-brand-electric anim-glow' : 'border-white/10'}`;
              return (
                <label key={f.key} className="block">
                  <span className="mb-1 flex items-center gap-1.5 text-[13px] font-semibold text-txt-2">
                    {f.label}{f.kind === 'readonly' && <Lock size={11} />}
                  </span>
                  {f.kind === 'select' ? (
                    <select value={values[f.key]} onChange={(e) => onChange(f.key, e.target.value)} className={common}>
                      {f.options!.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : f.kind === 'textarea' ? (
                    <textarea value={values[f.key]} onChange={(e) => onChange(f.key, e.target.value)} rows={4} className={`${common} bn resize-none leading-snug`} />
                  ) : f.kind === 'code' ? (
                    <textarea value={values[f.key]} onChange={(e) => onChange(f.key, e.target.value)} rows={Math.min(8, values[f.key].split('\n').length + 1)} spellCheck={false}
                      className={`${common} resize-none font-mono text-[13px] leading-snug text-[#9FD3FF]`} />
                  ) : (
                    <input value={values[f.key]} readOnly={f.kind === 'readonly'} onChange={(e) => onChange(f.key, e.target.value)}
                      className={`${common} ${f.kind === 'readonly' ? 'font-mono text-[12.5px] text-txt-2' : ''}`} />
                  )}
                  {f.hint && <span className="bn mt-1 block text-[12px] text-txt-3">{f.hint}</span>}
                </label>
              );
            })}
            {isTrigger && (
              <button type="button" onClick={onTest}
                className={`mt-1 flex w-full items-center justify-center gap-2 rounded-xl bg-warn py-2.5 text-[15px] font-bold text-ink-900 hover:brightness-110 ${highlight === 'testTrigger' ? 'anim-glow' : ''}`}>
                <Play size={16} /> Test Trigger (sample lead)
              </button>
            )}
            <p className="bn rounded-lg bg-white/[.03] p-2.5 text-[12px] leading-relaxed text-txt-3">
              এগুলো Simulated Configuration — কোনো আসল Credential বা API ব্যবহার হচ্ছে না।
            </p>
          </div>
        )}
        {tab !== 'params' && (
          rec ? (
            rec.status === 'error' && tab === 'output' ? (
              <div className="rounded-xl border border-bad/40 bg-bad/10 p-4">
                <div className="flex items-center gap-2 font-bold text-bad"><AlertTriangle size={18} /> {rec.error!.code}</div>
                <p className="mt-2 text-[14px] text-txt-1">{rec.error!.message}</p>
                <p className="bn mt-2 text-[13px] text-txt-2">💡 {rec.error!.hint}</p>
              </div>
            ) : (
              <JsonView data={tab === 'input' ? rec.input : rec.output} label={`${tab === 'input' ? 'Input' : 'Output'} · ${node.label ?? def.name}`} size={13.5} />
            )
          ) : (
            <p className="bn py-10 text-center text-[14px] text-txt-2">এখনো Data নেই। Workflow চালালে (Execute) এখানে {tab === 'input' ? 'Input' : 'Output'} দেখা যাবে।</p>
          )
        )}
      </div>
    </aside>
  );
}
