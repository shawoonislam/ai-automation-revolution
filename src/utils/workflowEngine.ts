/**
 * Deterministic, fully-local workflow simulator. No network calls. Same input → same output.
 */
import { NODE_DEFS, type NodeType } from '../data/workflowData';
import { properties } from '../data/propertyData';

export interface WFNode { id: string; type: NodeType; x: number; y: number; config?: Record<string, string>; label?: string }
export interface WFEdge { id: string; from: string; port: string; to: string }
export type Json = Record<string, unknown>;

export interface RunRecord {
  nodeId: string; status: 'success' | 'error'; input: Json; output?: Json; error?: { code: string; message: string; hint: string };
  durationMs: number; branch?: string; attempt: number; order: number;
}
export interface QueueItem { nodeId: string; input: Json; viaEdge?: string }
export interface ExecState {
  status: 'idle' | 'running' | 'success' | 'error';
  queue: QueueItem[];
  records: Record<string, RunRecord>;
  log: RunRecord[];
  attempts: Record<string, number>;
  failed?: QueueItem;
  lastEdge?: string;
  lastNode?: string;
  takenEdges: string[];
}

export const cfg = (n: WFNode) => ({ ...NODE_DEFS[n.type].defaults, ...(n.config ?? {}) });

/** Replace {{ $json.key }} placeholders with values from the input item. */
export function render(tpl: string, data: Json) {
  return tpl.replace(/\{\{\s*\$json\.([\w]+)\s*\}\}/g, (_, k: string) => (data[k] !== undefined ? String(data[k]) : `‹${k} missing›`));
}

export function emptyExec(): ExecState {
  return { status: 'idle', queue: [], records: {}, log: [], attempts: {}, takenEdges: [] };
}

export function startExec(nodes: WFNode[], edges: WFEdge[]): ExecState {
  const incoming = new Set(edges.map((e) => e.to));
  let starts = nodes.filter((n) => NODE_DEFS[n.type].category === 'Trigger');
  if (!starts.length) starts = nodes.filter((n) => !incoming.has(n.id));
  return { ...emptyExec(), status: starts.length ? 'running' : 'error', queue: starts.map((n) => ({ nodeId: n.id, input: {} })) };
}

type Result = { output: Json; branch?: string } | { error: { code: string; message: string; hint: string } };

function runNode(node: WFNode, input: Json, attempt: number, simulateError: boolean): Result {
  const c = cfg(node);
  switch (node.type) {
    case 'webhook':
    case 'form': {
      try {
        const data = JSON.parse(c.payload) as Json;
        return { output: { ...data, receivedAt: '2026-12-17T10:30:00+06:00', source: node.type === 'form' ? 'website-form' : 'webhook' } };
      } catch {
        return { error: { code: 'INVALID_JSON', message: 'Sample payload is not valid JSON', hint: 'Configuration-এ JSON-এর comma/quote ঠিক করুন' } };
      }
    }
    case 'ai':
    case 'agent': {
      if (node.type === 'ai' && !c.system.trim()) {
        return { error: { code: 'EMPTY_PROMPT', message: 'System prompt is empty', hint: 'AI-কে কী করতে হবে তা System Prompt-এ লিখুন' } };
      }
      const budget = Number(input.budget ?? 0);
      return {
        output: {
          intent: 'property_search',
          name: input.name ?? 'Unknown',
          budget,
          location: input.location ?? 'Unknown',
          propertyType: input.propertyType ?? 'Apartment',
          phone: input.phone ?? '',
          confidence: 0.94,
          ...(node.type === 'agent' ? { plan: ['search_properties', 'book_visit', 'notify_customer'] } : {}),
        },
      };
    }
    case 'sheets':
    case 'database': {
      const budget = Number(input.budget ?? 0);
      const within = properties.filter((p) => p.price <= budget);
      const best = within.find((p) => p.location === input.location) ?? within.sort((a, b) => b.price - a.price)[0];
      if (!best) return { output: { ...input, matches: 0, property: null, message: 'No property within budget' } };
      return {
        output: {
          property: best.name, location: best.location, price: best.price, matches: within.length,
          alternatives: within.filter((p) => p !== best).map((p) => p.name),
          name: input.name, budget: input.budget, phone: input.phone, intent: input.intent,
        },
      };
    }
    case 'if': {
      const v = Number(render(c.field, input).replace(/[^\d.]/g, ''));
      if (Number.isNaN(v)) return { error: { code: 'NOT_A_NUMBER', message: 'Condition value is not a number', hint: 'Value to check-এ {{ $json.budget }} দিন' } };
      const branch = v < Number(c.low) ? 'affordable' : v > Number(c.high) ? 'premium' : 'mid';
      const segment = { affordable: 'Affordable', mid: 'Mid-range', premium: 'Premium' }[branch];
      return { output: { ...input, segment, branch }, branch };
    }
    case 'calendar':
      return { output: { ...input, eventId: 'SIM-EVT-1024', eventTitle: render(c.title, input), date: c.date, time: c.time, guests: c.guests, booking: 'confirmed (simulated)' } };
    case 'whatsapp':
      if (simulateError && attempt === 1) {
        return { error: { code: '401 UNAUTHORIZED', message: 'WhatsApp access token expired (simulated error)', hint: 'Credential নতুন করে Connect করে Retry চাপুন' } };
      }
      return { output: { ...input, to: render(c.recipient, input), text: render(c.message, input), delivery: 'sent (simulated)', messageId: 'SIM-MSG-7781' } };
    case 'crm':
      return { output: { ...input, recordId: 'LEAD-0457', object: c.object, stage: c.stage, owner: c.owner, saved: true } };
    case 'http':
      return { output: { ...input, statusCode: 200, response: { received: true, note: 'simulated response — no real request sent' } } };
    case 'output':
      return { output: { status: 'success', message: c.message, property: input.property ?? null, customer: input.name ?? null } };
  }
}

/** Execute exactly one node from the queue. */
export function stepExec(st: ExecState, nodes: WFNode[], edges: WFEdge[], simulateError: boolean): ExecState {
  if (st.status !== 'running' || !st.queue.length) return st;
  const [item, ...rest] = st.queue;
  const node = nodes.find((n) => n.id === item.nodeId);
  if (!node) return { ...st, queue: rest };
  const attempt = (st.attempts[node.id] ?? 0) + 1;
  const res = runNode(node, item.input, attempt, simulateError);
  const def = NODE_DEFS[node.type];
  const base = { nodeId: node.id, input: item.input, attempt, order: st.log.length + 1, durationMs: def.duration };
  const takenEdges = item.viaEdge ? [...st.takenEdges, item.viaEdge] : st.takenEdges;

  if ('error' in res) {
    const rec: RunRecord = { ...base, status: 'error', error: res.error, durationMs: 180 };
    return {
      ...st, status: 'error', queue: rest, failed: item, lastEdge: item.viaEdge, lastNode: node.id, takenEdges,
      attempts: { ...st.attempts, [node.id]: attempt }, records: { ...st.records, [node.id]: rec }, log: [...st.log, rec],
    };
  }
  const rec: RunRecord = { ...base, status: 'success', output: res.output, branch: res.branch };
  const outs = edges
    .filter((e) => e.from === node.id && (!res.branch || e.port === res.branch))
    .map((e) => ({ nodeId: e.to, input: res.output, viaEdge: e.id }));
  const queue = [...rest, ...outs];
  return {
    ...st, status: queue.length ? 'running' : 'success', queue, failed: undefined, lastEdge: item.viaEdge, lastNode: node.id, takenEdges,
    attempts: { ...st.attempts, [node.id]: attempt }, records: { ...st.records, [node.id]: rec }, log: [...st.log, rec],
  };
}

export function retryExec(st: ExecState): ExecState {
  if (st.status !== 'error' || !st.failed) return st;
  return { ...st, status: 'running', queue: [st.failed, ...st.queue], failed: undefined };
}

export type ExecAction = 'start' | 'step' | 'retry';

/** Apply a list of actions synchronously (used to restore scripted presentation states). */
export function replay(actions: ExecAction[], nodes: WFNode[], edges: WFEdge[], simulateError: boolean): ExecState {
  let st = emptyExec();
  for (const a of actions) {
    if (a === 'start') st = startExec(nodes, edges);
    else if (a === 'step') st = stepExec(st, nodes, edges, simulateError);
    else st = retryExec(st);
  }
  return st;
}

export const nodeStatus = (st: ExecState, id: string, runningId?: string): 'idle' | 'queued' | 'running' | 'success' | 'error' => {
  if (runningId === id) return 'running';
  const r = st.records[id];
  if (r) return r.status;
  if (st.queue.some((q) => q.nodeId === id)) return 'queued';
  return 'idle';
};
