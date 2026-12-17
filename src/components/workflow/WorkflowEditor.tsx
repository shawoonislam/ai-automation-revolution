import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { PanelLeftOpen, Workflow, Save, Power } from 'lucide-react';
import { NODE_DEFS, NODE_W, type NodeType } from '../../data/workflowData';
import {
  emptyExec, replay, retryExec, startExec, stepExec,
  type ExecAction, type ExecState, type WFEdge, type WFNode,
} from '../../utils/workflowEngine';
import { play } from '../../utils/sound';
import { WorkflowCanvas, fitView, type View } from './WorkflowCanvas';
import { NodeLibrary } from './NodeLibrary';
import { NodeConfiguration, type ConfigTab } from './NodeConfiguration';
import { ExecutionPanel, type HistoryItem } from './ExecutionPanel';

export interface EditorScene {
  nodes: WFNode[];
  edges: WFEdge[];
  library?: boolean;
  search?: string;
  highlight?: string;
  selected?: string | null;
  tab?: ConfigTab;
  visibleFields?: number;
  exec?: ExecAction[];
  animateLast?: boolean;
  autoRun?: boolean;
  simulateError?: boolean;
  caption?: string;
  active?: boolean;
  suggested?: NodeType[];
}

interface Props {
  scene: EditorScene;
  sceneKey: string | number;
  reduced: boolean;
  name?: string;
  showExec?: boolean;
  compactExec?: boolean;
  emptyHint?: boolean;
  maxZoom?: number;
}

const histFrom = (st: ExecState): HistoryItem[] => {
  const h: HistoryItem[] = [];
  let id = 1;
  st.log.forEach((r) => { if (r.status === 'error') h.push({ id: id++, status: 'error', nodes: r.order, at: '' }); });
  if (st.status === 'success') h.push({ id: id++, status: 'success', nodes: st.log.length, at: '' });
  return h;
};

/** A reusable, functional n8n-inspired workflow editor driven by presentation "scenes". */
export function WorkflowEditor({ scene, sceneKey, reduced, name = 'Real Estate Lead Assistant', showExec = true, compactExec, emptyHint, maxZoom = 1.35 }: Props) {
  const [nodes, setNodes] = useState<WFNode[]>(scene.nodes);
  const [edges, setEdges] = useState<WFEdge[]>(scene.edges);
  const [libOpen, setLibOpen] = useState(!!scene.library);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<string | null>(scene.selected ?? null);
  const [selEdge, setSelEdge] = useState<string | null>(null);
  const [tab, setTab] = useState<ConfigTab>(scene.tab ?? 'params');
  const [exec, setExec] = useState<ExecState>(emptyExec());
  const [runningId, setRunningId] = useState<string>();
  const [packet, setPacket] = useState<{ edgeId: string; key: number } | null>(null);
  const [autoRun, setAutoRun] = useState(false);
  const [paused, setPaused] = useState(false);
  const [simErr, setSimErr] = useState(!!scene.simulateError);
  const [active, setActive] = useState(!!scene.active);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [view, setView] = useState<View>({ x: 0, y: 0, k: 1 });
  const [flash, setFlash] = useState<string>();
  const [visibleFields, setVisibleFields] = useState<number | undefined>(scene.visibleFields);
  const [highlight, setHighlight] = useState<string | undefined>(scene.highlight);
  const [caption, setCaption] = useState<string | undefined>(scene.caption);

  const known = useRef<Set<string>>(new Set());
  const timers = useRef<number[]>([]);
  const canvasBox = useRef<HTMLDivElement>(null);
  const needFit = useRef(true);
  const counter = useRef(1);
  const execRef = useRef(exec); execRef.current = exec;
  const nodesRef = useRef(nodes); nodesRef.current = nodes;
  const edgesRef = useRef(edges); edgesRef.current = edges;
  const simRef = useRef(simErr); simRef.current = simErr;

  const clearTimers = () => { timers.current.forEach((t) => window.clearTimeout(t)); timers.current = []; };
  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };

  const finishRun = useCallback((st: ExecState) => {
    if (st.status === 'success' || st.status === 'error') {
      setHistory((h) => [...h, { id: h.length + 1, status: st.status as 'success' | 'error', nodes: st.log.length, at: '' }]);
      play(st.status === 'success' ? 'success' : 'error');
    }
  }, []);

  const stepOnce = useCallback(() => {
    let st = execRef.current;
    if (st.status === 'error' && st.failed) return;
    if (st.status !== 'running' || !st.queue.length) {
      st = startExec(nodesRef.current, edgesRef.current);
      execRef.current = st;
      setExec(st);
    }
    const item = st.queue[0];
    if (!item) return;
    setRunningId(item.nodeId);
    if (item.viaEdge) setPacket({ edgeId: item.viaEdge, key: Date.now() });
    play('run');
    later(() => {
      const ns = stepExec(execRef.current, nodesRef.current, edgesRef.current, simRef.current);
      execRef.current = ns;
      setExec(ns);
      setRunningId(undefined);
      finishRun(ns);
    }, reduced ? 120 : 950);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, finishRun]);

  // Apply a presentation scene whenever the slide step changes.
  useEffect(() => {
    clearTimers();
    known.current = new Set([...nodesRef.current.map((n) => n.id), ...edgesRef.current.map((e) => e.id)]);
    const ns = scene.nodes.map((n) => ({ ...n, config: n.config ? { ...n.config } : undefined }));
    const es = scene.edges.map((e) => ({ ...e }));
    setNodes(ns); setEdges(es); nodesRef.current = ns; edgesRef.current = es;
    setLibOpen(!!scene.library);
    setSelected(scene.selected ?? null);
    setSelEdge(null);
    setTab(scene.tab ?? 'params');
    setSimErr(!!scene.simulateError); simRef.current = !!scene.simulateError;
    setActive(!!scene.active);
    setVisibleFields(scene.visibleFields);
    setHighlight(scene.highlight);
    setCaption(scene.caption);
    setRunningId(undefined);
    setPacket(null);
    setPaused(false);
    setAutoRun(false);
    if (scene.search === undefined) setSearch('');
    needFit.current = true;

    const actions = scene.exec ?? [];
    const animate = !reduced && scene.animateLast !== false && actions[actions.length - 1] === 'step';
    const base = replay(animate ? actions.slice(0, -1) : actions, ns, es, !!scene.simulateError);
    execRef.current = base;
    setExec(base);
    setHistory(histFrom(base));
    if (animate) later(stepOnce, 420);
    if (scene.autoRun) {
      later(() => {
        if (!actions.length) { const st = startExec(ns, es); execRef.current = st; setExec(st); }
        setAutoRun(true);
      }, reduced ? 50 : 650);
    }
    return clearTimers;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sceneKey]);

  // Fit view after layout changes caused by a new scene.
  useLayoutEffect(() => {
    if (!needFit.current || !canvasBox.current) return;
    needFit.current = false;
    const r = canvasBox.current;
    setView(fitView(nodes, r.clientWidth, r.clientHeight, maxZoom));
  });

  // Continuous execution loop.
  useEffect(() => {
    if (!autoRun || paused || runningId) return;
    if (exec.status !== 'running') { setAutoRun(false); return; }
    const t = window.setTimeout(stepOnce, reduced ? 60 : 260);
    return () => window.clearTimeout(t);
  }, [autoRun, paused, runningId, exec, stepOnce, reduced]);

  useEffect(() => () => clearTimers(), []);

  const userAction = () => { setHighlight(undefined); setCaption(undefined); };

  const addNode = (type: NodeType, x?: number, y?: number) => {
    userAction();
    const id = `${type}-u${counter.current++}`;
    const r = canvasBox.current;
    const cx = r ? (r.clientWidth / 2 - view.x) / view.k : 300;
    const cy = r ? (r.clientHeight / 2 - view.y) / view.k : 200;
    const off = (counter.current % 4) * 26;
    const node: WFNode = { id, type, x: x ?? Math.round(cx - NODE_W / 2 + off), y: y ?? Math.round(cy - 40 + off) };
    setNodes((n) => [...n, node]);
    setSelected(id); setTab('params'); setVisibleFields(undefined);
    play('place');
  };

  const connect = (from: string, port: string, to: string) => {
    userAction();
    const target = nodesRef.current.find((n) => n.id === to);
    if (!target || !NODE_DEFS[target.type].hasInput) return;
    if (edgesRef.current.some((e) => e.from === from && e.port === port && e.to === to)) return;
    const id = `e-${from}-${port}-${to}`;
    setEdges((e) => [...e, { id, from, port, to }]);
    play('connect');
    later(() => setPacket({ edgeId: id, key: Date.now() }), 60);
    setFlash(`node:${to}`);
    later(() => setFlash(undefined), 1100);
  };

  const removeNode = (id: string) => {
    setNodes((n) => n.filter((x) => x.id !== id));
    setEdges((e) => e.filter((x) => x.from !== id && x.to !== id));
    if (selected === id) setSelected(null);
  };

  const sel = nodes.find((n) => n.id === selected) ?? null;
  const hl = flash ?? highlight;

  return (
    <div className="flex h-full flex-col gap-3">
      {/* Toolbar */}
      <div className="flex h-[52px] shrink-0 items-center gap-3 rounded-2xl border border-white/10 bg-ink-800/95 px-3">
        {!libOpen && (
          <button type="button" onClick={() => { setLibOpen(true); userAction(); }}
            className={`flex items-center gap-2 rounded-xl bg-brand-blue px-3.5 py-2 text-[14px] font-semibold text-white hover:brightness-110 ${hl === 'openLibrary' ? 'anim-glow' : ''}`}>
            <PanelLeftOpen size={16} /> Node Library
          </button>
        )}
        <Workflow size={20} className="text-brand-cyan" />
        <span className="text-[16px] font-semibold">{name}</span>
        <span className="flex items-center gap-1 text-[12px] text-txt-3"><Save size={13} /> Saved locally · Simulation</span>
        <div className="ml-auto flex items-center gap-3">
          <span className="text-[13px] text-txt-2">{nodes.length} nodes · {edges.length} connections</span>
          <button type="button" onClick={() => setActive(!active)} aria-pressed={active}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-[13px] font-bold ${active ? 'border-ok/40 bg-ok/15 text-ok' : 'border-white/10 text-txt-2'} ${hl === 'activate' ? 'anim-glow' : ''}`}>
            <Power size={14} /> {active ? 'Active' : 'Inactive'}
            <span className={`relative h-4 w-7 rounded-full ${active ? 'bg-ok' : 'bg-white/15'}`}>
              <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${active ? 'left-3.5' : 'left-0.5'}`} />
            </span>
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 gap-3">
        {libOpen && (
          <NodeLibrary search={search} setSearch={setSearch} typedSearch={scene.search} reduced={reduced}
            highlight={hl} suggested={scene.suggested ?? ['webhook', 'ai', 'database', 'if']}
            onAdd={(t) => addNode(t)} onClose={() => setLibOpen(false)} />
        )}
        <div ref={canvasBox} className="relative min-w-0 flex-1">
          <WorkflowCanvas
            nodes={nodes} edges={edges} view={view} setView={setView} exec={exec} runningId={runningId} packet={packet}
            selected={selected} selectedEdge={selEdge} highlight={hl} known={known.current} reduced={reduced} caption={caption} emptyHint={emptyHint}
            onMove={(id, x, y) => setNodes((ns) => ns.map((n) => (n.id === id ? { ...n, x, y } : n)))}
            onSelect={(id) => { setSelected(id); if (id) { userAction(); setVisibleFields(undefined); } }}
            onSelectEdge={setSelEdge}
            onConnect={connect}
            onRemoveEdge={(id) => { setEdges((e) => e.filter((x) => x.id !== id)); setSelEdge(null); }}
            onRemoveNode={removeNode}
            onDropNode={(t, x, y) => addNode(t, x, y)}
          />
        </div>
        {sel && (
          <NodeConfiguration node={sel} exec={exec} tab={tab} setTab={setTab} visibleFields={visibleFields} highlight={hl}
            onChange={(k, v) => setNodes((ns) => ns.map((n) => (n.id === sel.id ? { ...n, config: { ...(n.config ?? {}), [k]: v } } : n)))}
            onTest={() => {
              const st = stepExec({ ...emptyExec(), status: 'running', queue: [{ nodeId: sel.id, input: {} }] }, nodes, [], false);
              setExec(st); setTab('output'); play(st.status === 'success' ? 'success' : 'error');
            }}
            onClose={() => setSelected(null)}
            onDelete={() => removeNode(sel.id)} />
        )}
      </div>

      {showExec && (
        <ExecutionPanel
          exec={exec} nodes={nodes} runningId={runningId} paused={paused} autoRun={autoRun} simulateError={simErr} history={history} highlight={hl} compact={compactExec}
          onExecute={() => { userAction(); clearTimers(); setRunningId(undefined); const st = startExec(nodes, edges); execRef.current = st; setExec(st); setPaused(false); setAutoRun(true); }}
          onNext={() => { userAction(); setAutoRun(false); stepOnce(); }}
          onPause={() => setPaused(!paused)}
          onReset={() => { clearTimers(); setRunningId(undefined); setAutoRun(false); setPaused(false); setExec(emptyExec()); }}
          onRetry={() => { userAction(); const st = retryExec(execRef.current); execRef.current = st; setExec(st); setAutoRun(true); setPaused(false); }}
          onToggleError={() => setSimErr(!simErr)}
          onInspect={(id) => { setSelected(id); setTab('output'); setVisibleFields(undefined); }}
        />
      )}
    </div>
  );
}
