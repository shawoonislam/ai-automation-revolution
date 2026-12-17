import { memo, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { Check, X, Loader2, Pin } from 'lucide-react';
import { NODE_DEFS, NODE_W, nodeHeight } from '../../data/workflowData';
import type { WFNode } from '../../utils/workflowEngine';

export type NodeVisualStatus = 'idle' | 'queued' | 'running' | 'success' | 'error';

interface Props {
  node: WFNode;
  status: NodeVisualStatus;
  selected: boolean;
  highlighted: boolean;
  dimmed: boolean;
  animateIn: boolean;
  reduced: boolean;
  onPointerDown: (e: React.PointerEvent, id: string) => void;
  onHandleDown: (e: React.PointerEvent, id: string, port: string) => void;
}

const STATUS_RING: Record<NodeVisualStatus, string> = {
  idle: 'border-white/12',
  queued: 'border-brand-electric/40',
  running: 'border-brand-electric shadow-[0_0_0_3px_rgba(83,183,255,.25),0_0_40px_rgba(83,183,255,.45)]',
  success: 'border-ok shadow-[0_0_0_2px_rgba(40,223,160,.25),0_0_30px_rgba(40,223,160,.25)]',
  error: 'border-bad shadow-[0_0_0_3px_rgba(255,93,112,.3),0_0_36px_rgba(255,93,112,.4)]',
};

export const portY = (node: WFNode, idx: number) => {
  const n = NODE_DEFS[node.type].outputs.length;
  return (nodeHeight(node.type) * (idx + 1)) / (n + 1);
};

function WorkflowNodeImpl({ node, status, selected, highlighted, dimmed, animateIn, reduced, onPointerDown, onHandleDown }: Props) {
  const def = NODE_DEFS[node.type];
  const Icon = def.icon;
  const h = nodeHeight(node.type);
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!animateIn || reduced || !ref.current) return;
    const tw = gsap.fromTo(ref.current, { autoAlpha: 0, x: -120, scale: 0.7 }, { autoAlpha: 1, x: 0, scale: 1, duration: 0.65, ease: 'back.out(1.4)' });
    return () => { tw.kill(); gsap.set(ref.current, { clearProps: 'all' }); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      ref={ref}
      data-node-id={node.id}
      className={`absolute select-none rounded-2xl border-2 bg-gradient-to-b from-[#16213A] to-[#101A2E] transition-[box-shadow,border-color,opacity] duration-300 ${STATUS_RING[status]} ${
        selected ? 'outline outline-2 outline-offset-4 outline-brand-electric/70' : ''} ${highlighted ? 'anim-glow' : ''} ${dimmed ? 'opacity-35' : ''} ${status === 'error' ? 'anim-shake' : ''}`}
      style={{ left: node.x, top: node.y, width: NODE_W, height: h, cursor: 'grab', touchAction: 'none' }}
      onPointerDown={(e) => onPointerDown(e, node.id)}
      role="button"
      aria-label={`${node.label ?? def.name} node, status ${status}`}
    >
      <div className="flex h-full items-center gap-3 px-3.5">
        <div className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl" style={{ background: `${def.color}22`, color: def.color, border: `1px solid ${def.color}55` }}>
          <Icon size={24} />
          {status === 'running' && <span className="absolute inset-0 rounded-xl border-2 anim-pulse-ring" style={{ borderColor: def.color }} />}
        </div>
        <div className="min-w-0 flex-1 pr-2">
          <div className="truncate text-[16px] font-semibold leading-tight text-txt-1">{node.label ?? def.name}</div>
          {def.outputs.length < 2 && <div className="bn mt-0.5 line-clamp-2 text-[11.5px] leading-snug text-txt-2">{def.description}</div>}
        </div>
      </div>
      {def.category === 'Trigger' && (
        <span className="absolute -left-2.5 -top-2.5 grid h-6 w-6 place-items-center rounded-full bg-warn text-ink-900" title="Trigger"><Pin size={13} /></span>
      )}
      {status !== 'idle' && status !== 'queued' && (
        <span className={`absolute -right-2.5 -top-2.5 grid h-7 w-7 place-items-center rounded-full text-ink-900 ${
          status === 'success' ? 'bg-ok' : status === 'error' ? 'bg-bad' : 'bg-brand-electric'}`}>
          {status === 'success' ? <Check size={16} strokeWidth={3} /> : status === 'error' ? <X size={16} strokeWidth={3} /> : <Loader2 size={16} className="anim-spin-fast" />}
        </span>
      )}
      {def.hasInput && (
        <span data-input-node={node.id}
          className="absolute -left-[9px] top-1/2 h-[18px] w-[18px] -translate-y-1/2 rounded-full border-2 border-[#A6B1C5] bg-ink-800 hover:scale-125 hover:border-brand-electric"
          title="Input" />
      )}
      {def.outputs.map((p, i) => (
        <span key={p.id} className="absolute -right-[9px] flex items-center" style={{ top: portY(node, i) - 9 }}>
          {p.label && <span className="bn pointer-events-none absolute right-6 whitespace-nowrap rounded bg-ink-900/80 px-1.5 text-[11px] font-semibold" style={{ color: p.color }}>{p.label}</span>}
          <span
            onPointerDown={(e) => onHandleDown(e, node.id, p.id)}
            className="h-[18px] w-[18px] cursor-crosshair rounded-full border-2 bg-ink-800 transition-transform hover:scale-125"
            style={{ borderColor: p.color ?? '#53B7FF' }}
            title="Drag to connect"
            role="button"
            aria-label={`Output ${p.label || 'main'} of ${node.label ?? def.name}`}
          />
        </span>
      ))}
    </div>
  );
}

export const WorkflowNode = memo(WorkflowNodeImpl);
