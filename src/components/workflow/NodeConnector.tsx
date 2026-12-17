import { memo, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { X } from 'lucide-react';
import { NODE_DEFS, NODE_W, nodeHeight } from '../../data/workflowData';
import type { WFEdge, WFNode } from '../../utils/workflowEngine';
import { portY } from './WorkflowNode';

export function bezier(x1: number, y1: number, x2: number, y2: number) {
  const dx = Math.max(70, Math.abs(x2 - x1) * 0.5);
  return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
}

export function edgeEndpoints(e: WFEdge, nodes: WFNode[]) {
  const a = nodes.find((n) => n.id === e.from);
  const b = nodes.find((n) => n.id === e.to);
  if (!a || !b) return null;
  const idx = Math.max(0, NODE_DEFS[a.type].outputs.findIndex((p) => p.id === e.port));
  return { x1: a.x + NODE_W, y1: a.y + portY(a, idx), x2: b.x, y2: b.y + nodeHeight(b.type) / 2, color: NODE_DEFS[a.type].outputs[idx]?.color };
}

interface EdgeProps {
  edge: WFEdge; nodes: WFNode[]; state: 'idle' | 'taken' | 'active' | 'dim'; selected: boolean; animateIn: boolean; reduced: boolean;
  onSelect: (id: string) => void; onRemove: (id: string) => void;
}

function EdgeImpl({ edge, nodes, state, selected, animateIn, reduced, onSelect, onRemove }: EdgeProps) {
  const ref = useRef<SVGPathElement>(null);
  const p = edgeEndpoints(edge, nodes);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || !animateIn || reduced) return;
    const len = el.getTotalLength();
    gsap.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut', onComplete: () => { gsap.set(el, { clearProps: 'strokeDasharray,strokeDashoffset' }); } });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  if (!p) return null;
  const d = bezier(p.x1, p.y1, p.x2, p.y2);
  const base = p.color ?? '#53B7FF';
  const stroke = state === 'taken' || state === 'active' ? '#28DFA0' : selected ? '#F7F9FF' : base;
  const mx = (p.x1 + p.x2) / 2, my = (p.y1 + p.y2) / 2;
  return (
    <g opacity={state === 'dim' ? 0.25 : 1}>
      <path d={d} stroke="transparent" strokeWidth={18} fill="none" style={{ pointerEvents: 'stroke', cursor: 'pointer' }}
        onPointerDown={(e) => { e.stopPropagation(); onSelect(edge.id); }} />
      <path id={`edge-${edge.id}`} ref={ref} d={d} stroke={stroke} strokeWidth={state === 'active' ? 4 : 3} fill="none" strokeLinecap="round"
        style={{ filter: state === 'active' || selected ? `drop-shadow(0 0 6px ${stroke})` : undefined, pointerEvents: 'none' }} />
      {state === 'active' && <path d={d} stroke="#F7F9FF" strokeWidth={2} fill="none" className="anim-dash" opacity={0.6} style={{ pointerEvents: 'none' }} />}
      {selected && (
        <foreignObject x={mx - 16} y={my - 16} width={32} height={32}>
          <button type="button" onPointerDown={(e) => e.stopPropagation()} onClick={() => onRemove(edge.id)}
            className="grid h-8 w-8 place-items-center rounded-full bg-bad text-white shadow-lg" aria-label="Remove connection"><X size={16} /></button>
        </foreignObject>
      )}
    </g>
  );
}
export const NodeEdge = memo(EdgeImpl);

/** A glowing data packet that travels along an edge's actual SVG path. */
export function DataPacket({ edgeId, playKey, reduced, duration = 0.75 }: { edgeId: string; playKey: number; reduced: boolean; duration?: number }) {
  const ref = useRef<SVGGElement>(null);
  useLayoutEffect(() => {
    const g = ref.current;
    const path = (g?.ownerSVGElement?.querySelector(`#edge-${CSS.escape(edgeId)}`) ?? null) as SVGPathElement | null;
    if (!g || !path || reduced) return;
    const len = path.getTotalLength();
    const o = { t: 0 };
    gsap.set(g, { autoAlpha: 1 });
    const tw = gsap.to(o, {
      t: 1, duration, ease: 'power1.inOut',
      onUpdate: () => { const pt = path.getPointAtLength(o.t * len); g.setAttribute('transform', `translate(${pt.x} ${pt.y})`); },
      onComplete: () => { gsap.to(g, { autoAlpha: 0, duration: 0.15 }); },
    });
    return () => { tw.kill(); };
  }, [edgeId, playKey, reduced, duration]);
  return (
    <g ref={ref} style={{ opacity: 0, pointerEvents: 'none' }}>
      <circle r={14} fill="rgba(83,183,255,.25)" />
      <circle r={7} fill="#F7F9FF" style={{ filter: 'drop-shadow(0 0 6px #53B7FF)' }} />
    </g>
  );
}
