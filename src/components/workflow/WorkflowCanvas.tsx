import { useCallback, useEffect, useRef, useState } from 'react';
import { Maximize2, Minus, Plus, MousePointerClick } from 'lucide-react';
import { useStageScale } from '../presentation/Stage';
import type { ExecState, WFEdge, WFNode } from '../../utils/workflowEngine';
import { nodeStatus } from '../../utils/workflowEngine';
import { NODE_W, nodeHeight, type NodeType } from '../../data/workflowData';
import { WorkflowNode } from './WorkflowNode';
import { NodeEdge, DataPacket, bezier } from './NodeConnector';

export interface View { x: number; y: number; k: number }

export function fitView(nodes: WFNode[], w: number, h: number, maxK = 1.15): View {
  if (!nodes.length) return { x: 0, y: 0, k: 1 };
  const xs = nodes.map((n) => n.x), ys = nodes.map((n) => n.y);
  const x0 = Math.min(...xs) - 60, y0 = Math.min(...ys) - 70;
  const x1 = Math.max(...nodes.map((n) => n.x + NODE_W)) + 60, y1 = Math.max(...nodes.map((n) => n.y + nodeHeight(n.type))) + 60;
  const k = Math.min(maxK, w / (x1 - x0), h / (y1 - y0));
  return { k, x: (w - (x1 - x0) * k) / 2 - x0 * k, y: (h - (y1 - y0) * k) / 2 - y0 * k };
}

interface Props {
  nodes: WFNode[]; edges: WFEdge[]; view: View; setView: (v: View) => void;
  exec: ExecState; runningId?: string; packet: { edgeId: string; key: number } | null;
  selected: string | null; selectedEdge: string | null; highlight?: string; known: Set<string>; reduced: boolean;
  caption?: string; emptyHint?: boolean;
  onMove: (id: string, x: number, y: number) => void;
  onSelect: (id: string | null) => void;
  onSelectEdge: (id: string | null) => void;
  onConnect: (from: string, port: string, to: string) => void;
  onRemoveEdge: (id: string) => void;
  onRemoveNode: (id: string) => void;
  onDropNode: (type: NodeType, x: number, y: number) => void;
}

type Drag =
  | { kind: 'node'; id: string; sx: number; sy: number; ox: number; oy: number; moved: boolean }
  | { kind: 'pan'; sx: number; sy: number; ox: number; oy: number }
  | { kind: 'link'; from: string; port: string; x1: number; y1: number; x2: number; y2: number };

export function WorkflowCanvas(p: Props) {
  const S = useStageScale();
  const box = useRef<HTMLDivElement>(null);
  const [drag, setDrag] = useState<Drag | null>(null);
  const dragRef = useRef<Drag | null>(null);
  dragRef.current = drag;
  const viewRef = useRef(p.view);
  viewRef.current = p.view;

  const toCanvas = useCallback((cx: number, cy: number) => {
    const r = box.current!.getBoundingClientRect();
    const v = viewRef.current;
    return { x: ((cx - r.left) / S - v.x) / v.k, y: ((cy - r.top) / S - v.y) / v.k };
  }, [S]);

  useEffect(() => {
    if (!drag) return;
    const move = (e: PointerEvent) => {
      const d = dragRef.current;
      if (!d) return;
      if (d.kind === 'node') {
        const dx = (e.clientX - d.sx) / S / viewRef.current.k, dy = (e.clientY - d.sy) / S / viewRef.current.k;
        if (Math.abs(dx) + Math.abs(dy) > 3 && !d.moved) setDrag({ ...d, moved: true });
        if (d.moved || Math.abs(dx) + Math.abs(dy) > 3) p.onMove(d.id, Math.round(d.ox + dx), Math.round(d.oy + dy));
      } else if (d.kind === 'pan') {
        p.setView({ ...viewRef.current, x: d.ox + (e.clientX - d.sx) / S, y: d.oy + (e.clientY - d.sy) / S });
      } else {
        const c = toCanvas(e.clientX, e.clientY);
        setDrag({ ...d, x2: c.x, y2: c.y });
      }
    };
    const up = (e: PointerEvent) => {
      const d = dragRef.current;
      if (d?.kind === 'node' && !d.moved) p.onSelect(d.id);
      if (d?.kind === 'link') {
        const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
        const target = el?.closest('[data-input-node]')?.getAttribute('data-input-node') ?? el?.closest('[data-node-id]')?.getAttribute('data-node-id');
        if (target && target !== d.from) p.onConnect(d.from, d.port, target);
      }
      setDrag(null);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drag?.kind, S]);

  const onNodeDown = useCallback((e: React.PointerEvent, id: string) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const n = p.nodes.find((x) => x.id === id)!;
    setDrag({ kind: 'node', id, sx: e.clientX, sy: e.clientY, ox: n.x, oy: n.y, moved: false });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [p.nodes]);

  const onHandleDown = useCallback((e: React.PointerEvent, id: string, port: string) => {
    e.stopPropagation();
    const c = toCanvas(e.clientX, e.clientY);
    setDrag({ kind: 'link', from: id, port, x1: c.x, y1: c.y, x2: c.x, y2: c.y });
  }, [toCanvas]);

  const onWheel = (e: React.WheelEvent) => {
    const r = box.current!.getBoundingClientRect();
    const mx = (e.clientX - r.left) / S, my = (e.clientY - r.top) / S;
    const v = p.view;
    const k = Math.max(0.35, Math.min(1.8, v.k * (e.deltaY < 0 ? 1.1 : 0.9)));
    p.setView({ k, x: mx - ((mx - v.x) / v.k) * k, y: my - ((my - v.y) / v.k) * k });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Delete' || e.key === 'Backspace') {
      if (p.selectedEdge) p.onRemoveEdge(p.selectedEdge);
      else if (p.selected) p.onRemoveNode(p.selected);
    }
  };

  const ifRec = Object.values(p.exec.records).filter((r) => r.branch);
  const edgeState = (e: WFEdge) => {
    if (p.runningId && p.exec.queue[0]?.viaEdge === e.id) return 'active' as const;
    if (p.exec.takenEdges.includes(e.id)) return 'taken' as const;
    if (ifRec.some((r) => r.nodeId === e.from && r.branch !== e.port)) return 'dim' as const;
    return 'idle' as const;
  };
  const dimNode = (id: string) => {
    if (p.exec.status === 'idle') return false;
    const inc = p.edges.filter((e) => e.to === id);
    return inc.length > 0 && inc.every((e) => edgeState(e) === 'dim');
  };

  const zoomBy = (f: number) => {
    const r = box.current!;
    const mx = r.clientWidth / 2, my = r.clientHeight / 2, v = p.view;
    const k = Math.max(0.35, Math.min(1.8, v.k * f));
    p.setView({ k, x: mx - ((mx - v.x) / v.k) * k, y: my - ((my - v.y) / v.k) * k });
  };

  return (
    <div
      ref={box}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="relative h-full w-full overflow-hidden rounded-2xl bg-[#0A0F1C] outline-none"
      style={{ backgroundImage: 'radial-gradient(rgba(166,177,197,.16) 1.3px, transparent 1.3px)', backgroundSize: `${26 * p.view.k}px ${26 * p.view.k}px`, backgroundPosition: `${p.view.x}px ${p.view.y}px` }}
      onPointerDown={(e) => {
        if (e.button !== 0) return;
        p.onSelect(null); p.onSelectEdge(null);
        setDrag({ kind: 'pan', sx: e.clientX, sy: e.clientY, ox: p.view.x, oy: p.view.y });
      }}
      onWheel={onWheel}
      onDragOver={(e) => { if (e.dataTransfer.types.includes('application/x-node-type')) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } }}
      onDrop={(e) => {
        const t = e.dataTransfer.getData('application/x-node-type') as NodeType;
        if (!t) return;
        e.preventDefault();
        const c = toCanvas(e.clientX, e.clientY);
        p.onDropNode(t, Math.round(c.x - NODE_W / 2), Math.round(c.y - 40));
      }}
      aria-label="Workflow canvas"
    >
      <div className="absolute left-0 top-0" style={{
        transform: `translate(${p.view.x}px, ${p.view.y}px) scale(${p.view.k})`, transformOrigin: '0 0',
        transition: drag ? 'none' : 'transform .55s cubic-bezier(.2,.8,.2,1)',
      }}>
        <svg className="absolute left-0 top-0 overflow-visible" width={1} height={1}>
          {p.edges.map((e) => (
            <NodeEdge key={e.id} edge={e} nodes={p.nodes} state={edgeState(e)} selected={p.selectedEdge === e.id}
              animateIn={!p.known.has(e.id)} reduced={p.reduced} onSelect={(id) => { p.onSelectEdge(id); p.onSelect(null); }} onRemove={p.onRemoveEdge} />
          ))}
          {drag?.kind === 'link' && (
            <path d={bezier(drag.x1, drag.y1, drag.x2, drag.y2)} stroke="#53B7FF" strokeWidth={3} fill="none" strokeDasharray="8 8"
              style={{ filter: 'drop-shadow(0 0 6px #53B7FF)' }} />
          )}
          {p.packet && <DataPacket edgeId={p.packet.edgeId} playKey={p.packet.key} reduced={p.reduced} />}
        </svg>
        {p.nodes.map((n) => (
          <WorkflowNode key={n.id} node={n} status={nodeStatus(p.exec, n.id, p.runningId)} selected={p.selected === n.id}
            highlighted={p.highlight === `node:${n.id}`} dimmed={dimNode(n.id)} animateIn={!p.known.has(n.id)} reduced={p.reduced}
            onPointerDown={onNodeDown} onHandleDown={onHandleDown} />
        ))}
      </div>

      {p.emptyHint && p.nodes.length === 0 && (
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-3xl border-2 border-dashed border-brand-electric/40 text-brand-electric"><Plus size={40} /></div>
            <p className="bn mt-5 text-[22px] text-txt-2">Canvas এখন খালি — প্রথম Node যোগ করুন</p>
            <p className="mt-1 text-[15px] text-txt-3">Drag a node from the library, or click “Add”</p>
          </div>
        </div>
      )}

      {p.caption && (
        <div className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2">
          <div className="bn glass flex items-center gap-3 rounded-full px-5 py-2.5 text-[18px] font-medium text-txt-1 shadow-xl">
            <MousePointerClick size={20} className="text-brand-cyan" /> {p.caption}
          </div>
        </div>
      )}

      <div className="absolute bottom-3 right-3 flex gap-1.5" onPointerDown={(e) => e.stopPropagation()}>
        {[{ i: Minus, f: () => zoomBy(0.85), l: 'Zoom out' }, { i: Plus, f: () => zoomBy(1.15), l: 'Zoom in' },
          { i: Maximize2, f: () => { const r = box.current!; p.setView(fitView(p.nodes, r.clientWidth, r.clientHeight)); }, l: 'Fit view' }].map(({ i: I, f, l }) => (
          <button key={l} type="button" onClick={f} aria-label={l} title={l}
            className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-ink-700/90 text-txt-2 hover:text-txt-1"><I size={16} /></button>
        ))}
      </div>
    </div>
  );
}
