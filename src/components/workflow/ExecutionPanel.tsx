import { Play, StepForward, Pause, RotateCcw, RefreshCw, Bug, CheckCircle2, XCircle, Loader2, Clock, History } from 'lucide-react';
import { NODE_DEFS } from '../../data/workflowData';
import type { ExecState, WFNode } from '../../utils/workflowEngine';

export interface HistoryItem { id: number; status: 'success' | 'error'; nodes: number; at: string }

interface Props {
  exec: ExecState; nodes: WFNode[]; runningId?: string; paused: boolean; autoRun: boolean;
  simulateError: boolean; history: HistoryItem[]; highlight?: string; compact?: boolean;
  onExecute: () => void; onNext: () => void; onPause: () => void; onReset: () => void; onRetry: () => void; onToggleError: () => void;
  onInspect: (id: string) => void;
}

export function ExecutionPanel(p: Props) {
  const name = (id: string) => { const n = p.nodes.find((x) => x.id === id); return n ? n.label ?? NODE_DEFS[n.type].name : id; };
  const status = p.runningId ? 'running' : p.exec.status;
  const Btn = ({ onClick, icon: I, label, k, tone = 'ghost', disabled }: { onClick: () => void; icon: typeof Play; label: string; k: string; tone?: 'primary' | 'ghost' | 'danger'; disabled?: boolean }) => (
    <button type="button" onClick={onClick} disabled={disabled}
      className={`flex items-center gap-2 rounded-xl px-3.5 py-2 text-[14px] font-semibold transition ${
        tone === 'primary' ? 'bg-ok text-ink-900 hover:brightness-110' : tone === 'danger' ? 'bg-bad text-white hover:brightness-110' : 'border border-white/10 bg-white/[.04] text-txt-1 hover:bg-white/10'
      } ${p.highlight === k ? 'anim-glow ring-2 ring-brand-electric' : ''}`}>
      <I size={16} /> {label}
    </button>
  );
  const total = p.exec.log.reduce((a, r) => a + r.durationMs, 0);

  return (
    <div className={`flex gap-3 rounded-2xl border border-white/10 bg-ink-800/95 p-3 ${p.compact ? 'h-[150px]' : 'h-[178px]'}`} aria-label="Execution controls">
      <div className="flex w-[430px] shrink-0 flex-col gap-2">
        <div className="flex flex-wrap gap-2">
          <Btn k="execute" onClick={p.onExecute} icon={Play} label="Execute Workflow" tone="primary" disabled={!p.nodes.length} />
          <Btn k="next" onClick={p.onNext} icon={StepForward} label="Next Node" disabled={!p.nodes.length || !!p.runningId} />
          <Btn k="pause" onClick={p.onPause} icon={p.paused ? Play : Pause} label={p.paused ? 'Resume' : 'Pause'} disabled={!p.autoRun && !p.paused} />
          <Btn k="reset" onClick={p.onReset} icon={RotateCcw} label="Reset" />
          {p.exec.status === 'error' && <Btn k="retry" onClick={p.onRetry} icon={RefreshCw} label="Retry Failed Node" tone="danger" />}
        </div>
        <div className="mt-auto flex items-center justify-between">
          <label className={`flex cursor-pointer items-center gap-2 text-[13px] text-txt-2 ${p.highlight === 'simerror' ? 'anim-glow rounded-lg' : ''}`}>
            <input type="checkbox" checked={p.simulateError} onChange={p.onToggleError} className="h-4 w-4 accent-[#FF5D70]" />
            <Bug size={14} /> Simulate error (WhatsApp)
          </label>
          <span className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] font-bold ${
            status === 'success' ? 'bg-ok/15 text-ok' : status === 'error' ? 'bg-bad/15 text-bad' : status === 'running' ? 'bg-brand-blue/15 text-brand-electric' : 'bg-white/5 text-txt-2'}`}>
            {status === 'success' ? <CheckCircle2 size={14} /> : status === 'error' ? <XCircle size={14} /> : status === 'running' ? <Loader2 size={14} className={p.runningId ? 'anim-spin-fast' : ''} /> : <Clock size={14} />}
            {status === 'idle' ? 'Ready' : status === 'running' ? (p.paused ? 'Paused' : 'Running') : status === 'success' ? 'Succeeded' : 'Failed'}
          </span>
        </div>
      </div>

      <div className="thin-scroll flex-1 overflow-y-auto rounded-xl border border-white/5 bg-ink-900/70 p-2" aria-label="Execution log">
        <div className="flex items-center justify-between px-1 pb-1 text-[12px] font-bold uppercase tracking-wider text-txt-3">
          <span>Execution log</span><span className="normal-case tracking-normal">{p.exec.log.length ? `≈ ${total} ms (illustrative)` : ''}</span>
        </div>
        {!p.exec.log.length && <p className="bn px-1 py-3 text-[14px] text-txt-3">Execute চাপলে প্রতিটি Node-এর ফলাফল এখানে দেখা যাবে।</p>}
        {p.exec.log.map((r, i) => (
          <button type="button" key={i} onClick={() => p.onInspect(r.nodeId)}
            className="flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-[13.5px] hover:bg-white/5">
            <span className="w-5 text-txt-3">{r.order}</span>
            {r.status === 'success' ? <CheckCircle2 size={15} className="text-ok" /> : <XCircle size={15} className="text-bad" />}
            <span className="flex-1 truncate font-medium">{name(r.nodeId)}{r.attempt > 1 ? ` (retry #${r.attempt - 1})` : ''}</span>
            {r.branch && <span className="rounded bg-brand-blue/15 px-1.5 text-[12px] text-brand-electric">branch: {r.branch}</span>}
            {r.error && <span className="truncate text-[12px] text-bad">{r.error.code}</span>}
            <span className="w-16 text-right font-mono text-[12px] text-txt-3">{r.durationMs} ms</span>
          </button>
        ))}
      </div>

      {!p.compact && (
        <div className="thin-scroll w-[200px] shrink-0 overflow-y-auto rounded-xl border border-white/5 bg-ink-900/70 p-2" aria-label="Execution history">
          <div className="flex items-center gap-1.5 px-1 pb-1 text-[12px] font-bold uppercase tracking-wider text-txt-3"><History size={13} /> History</div>
          {!p.history.length && <p className="px-1 text-[13px] text-txt-3">No runs yet</p>}
          {[...p.history].reverse().map((h) => (
            <div key={h.id} className="flex items-center gap-2 px-1 py-1 text-[13px]">
              {h.status === 'success' ? <CheckCircle2 size={14} className="text-ok" /> : <XCircle size={14} className="text-bad" />}
              <span className="font-medium">Run #{h.id}</span>
              <span className="ml-auto text-txt-3">{h.nodes} nodes</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
