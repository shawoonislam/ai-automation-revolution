import type { EditorScene } from '../components/workflow/WorkflowEditor';
import type { ExecAction, WFEdge, WFNode } from '../utils/workflowEngine';

/* Shared node layout so the workflow grows continuously from slide to slide. */
const N = {
  wh: { id: 'wh', type: 'webhook', x: 0, y: 200 },
  ai: { id: 'ai', type: 'ai', x: 320, y: 200 },
  db: { id: 'db', type: 'database', x: 640, y: 200 },
  ifn: { id: 'if', type: 'if', x: 960, y: 181 },
  aff: { id: 'aff', type: 'output', x: 1300, y: -60, label: 'Affordable Property' },
  mid: { id: 'mid', type: 'output', x: 1300, y: 200, label: 'Mid-range Property' },
  prem: { id: 'prem', type: 'output', x: 1300, y: 460, label: 'Premium Property' },
  cal: { id: 'cal', type: 'calendar', x: 1300, y: 70 },
  wa: { id: 'wa', type: 'whatsapp', x: 1300, y: 200 },
  crm: { id: 'crm', type: 'crm', x: 1300, y: 330 },
  out: { id: 'out', type: 'output', x: 1620, y: 330, label: 'Final Output' },
} satisfies Record<string, WFNode>;

const E = (from: string, to: string, port = 'main'): WFEdge => ({ id: `${from}-${port}-${to}`, from, port, to });
const steps = (n: number): ExecAction[] => ['start', ...Array<ExecAction>(n).fill('step')];

/* ---------- Slide 14 ---------- */
export const scenes14: EditorScene[] = [
  { nodes: [], edges: [] },
  { nodes: [], edges: [], caption: 'এটাই Workflow Canvas — এখানে Node বসিয়ে Automation তৈরি হয়', highlight: 'openLibrary' },
  { nodes: [], edges: [], library: true, highlight: 'library', caption: 'বাঁদিকে Node Library — সব Building Block এখানে' },
  { nodes: [], edges: [], library: true, highlight: 'search', search: 'webhook', caption: 'Search করে যেকোনো Node দ্রুত খুঁজুন' },
  { nodes: [], edges: [], library: true, highlight: 'suggested', search: '', caption: 'Suggested Nodes: Trigger → AI → Data → Logic' },
];

/* ---------- Slide 15: Webhook trigger ---------- */
const wh = [N.wh];
export const scenes15: EditorScene[] = [
  { nodes: [], edges: [] },
  { nodes: [], edges: [], library: true, highlight: 'library', caption: '① Node Library খুলুন' },
  { nodes: [], edges: [], library: true, search: 'webhook', highlight: 'search', caption: '② “Webhook” লিখে Search করুন' },
  { nodes: [], edges: [], library: true, search: 'webhook', highlight: 'lib:webhook', caption: '③ Webhook Node পাওয়া গেছে' },
  { nodes: wh, edges: [], library: true, search: 'webhook', caption: '④ Add চাপুন → Node Canvas-এ চলে এলো' },
  { nodes: wh, edges: [], highlight: 'node:wh', caption: '⑤ Node-এ Click করে Select করুন' },
  { nodes: wh, edges: [], selected: 'wh', visibleFields: 1, highlight: 'config', caption: '⑥ ডানদিকে Configuration Panel খুলল' },
  { nodes: wh, edges: [], selected: 'wh', highlight: 'field:testUrl', caption: '⑦ HTTP Method, Test URL, Production URL' },
  { nodes: wh, edges: [], selected: 'wh', tab: 'output', exec: steps(1), animateLast: false, caption: '⑧ Test Trigger → একটি Sample Lead এসেছে!' },
];

/* ---------- Slide 16: AI model ---------- */
const whAi = [N.wh, N.ai];
const e1 = [E('wh', 'ai')];
export const scenes16: EditorScene[] = [
  { nodes: wh, edges: [] },
  { nodes: wh, edges: [], library: true, highlight: 'library', caption: '① আবার Node Library খুলুন' },
  { nodes: wh, edges: [], library: true, search: 'AI Model', highlight: 'search', caption: '② “AI Model” Search করুন' },
  { nodes: wh, edges: [], library: true, search: 'AI Model', highlight: 'lib:ai', caption: '③ AI Model Node বেছে নিন' },
  { nodes: whAi, edges: [], library: true, search: 'AI Model', caption: '④ Drag করে Canvas-এ রাখুন' },
  { nodes: whAi, edges: e1, caption: '⑤ Webhook-এর Output → AI-এর Input: Connect!' },
  { nodes: whAi, edges: e1, selected: 'ai', visibleFields: 1, highlight: 'field:model', caption: '⑥ Model বেছে নিন (এখানে Offline Simulation)' },
  { nodes: whAi, edges: e1, selected: 'ai', visibleFields: 2, highlight: 'field:system', caption: '⑦ System Prompt: AI-এর ভূমিকা ও নির্দেশনা' },
  { nodes: whAi, edges: e1, selected: 'ai', visibleFields: 3, highlight: 'field:user', caption: '⑧ User Input Mapping: Webhook-এর Data AI-কে দিন' },
  { nodes: whAi, edges: e1, selected: 'ai', visibleFields: 4, highlight: 'field:format', caption: '⑨ Structured Output: কোন Format-এ উত্তর চাই' },
  { nodes: whAi, edges: e1, selected: 'ai', tab: 'output', exec: steps(2), caption: '⑩ AI Customer-এর কথা বুঝে Structured Data দিল' },
];

/* ---------- Slide 17: database ---------- */
const kb = [N.wh, N.ai, N.db];
const e2 = [...e1, E('ai', 'db')];
export const scenes17: EditorScene[] = [
  { nodes: whAi, edges: e1 },
  { nodes: kb, edges: e1, library: true, search: 'database', highlight: 'lib:database', caption: '① Property Database Node যোগ করুন' },
  { nodes: kb, edges: e2, caption: '② AI → Database Connect' },
  { nodes: kb, edges: e2, selected: 'db', highlight: 'field:query', caption: '③ Query: বাজেটের মধ্যে, পছন্দের এলাকায় Property খোঁজো' },
  { nodes: kb, edges: e2, selected: 'db', tab: 'output', exec: steps(3), caption: '④ Database Matching Data ফেরত দিল' },
  { nodes: kb, edges: e2, selected: 'db', tab: 'output', exec: steps(3), animateLast: false, highlight: 'tab:output', caption: '⑤ Data Inspector: AI বানিয়ে বলেনি — Verified Business Data' },
];

/* ---------- Slide 18: IF / Switch ---------- */
const lg = [...kb, N.ifn];
const e3 = [...e2, E('db', 'if')];
export const scenes18: EditorScene[] = [
  { nodes: kb, edges: e2 },
  { nodes: lg, edges: e2, library: true, search: 'IF', highlight: 'lib:if', caption: '① IF / Switch Node যোগ করুন' },
  { nodes: lg, edges: e3, caption: '② Database → IF Connect' },
  { nodes: lg, edges: e3, selected: 'if', highlight: 'field:field', caption: '③ কোন Value চেক করবেন? → Budget' },
  { nodes: lg, edges: e3, selected: 'if', highlight: 'field:low', caption: '④ শর্ত: ৫০ লাখের নিচে Affordable, ১ কোটির উপরে Premium' },
  { nodes: [...lg, N.aff], edges: [...e3, E('if', 'aff', 'affordable')], caption: '⑤ Branch 1: Budget < ৫০ লাখ → Affordable' },
  { nodes: [...lg, N.aff, N.mid], edges: [...e3, E('if', 'aff', 'affordable'), E('if', 'mid', 'mid')], caption: '⑥ Branch 2: ৫০ লাখ – ১ কোটি → Mid-range' },
  { nodes: [...lg, N.aff, N.mid, N.prem], edges: [...e3, E('if', 'aff', 'affordable'), E('if', 'mid', 'mid'), E('if', 'prem', 'premium')], caption: '⑦ Branch 3: > ১ কোটি → Premium' },
  { nodes: [...lg, N.aff, N.mid, N.prem], edges: [...e3, E('if', 'aff', 'affordable'), E('if', 'mid', 'mid'), E('if', 'prem', 'premium')], autoRun: true, caption: '⑧ Test: Rahim-এর বাজেট ৮০ লাখ → কোন পথে যাবে?' },
];

/* ---------- Slide 19: actions ---------- */
const branchesBase = [...lg, N.aff, N.prem];
const eB = [...e3, E('if', 'aff', 'affordable'), E('if', 'prem', 'premium')];
const actNodes = [...branchesBase, N.cal, N.wa, N.crm];
const eAct = [...eB, E('if', 'cal', 'mid'), E('if', 'wa', 'mid'), E('if', 'crm', 'mid')];
export const scenes19: EditorScene[] = [
  { nodes: branchesBase, edges: eB },
  { nodes: [...branchesBase, N.cal], edges: [...eB, E('if', 'cal', 'mid')], selected: 'cal', caption: '① Google Calendar: Site Visit Appointment Book' },
  { nodes: [...branchesBase, N.cal, N.wa], edges: [...eB, E('if', 'cal', 'mid'), E('if', 'wa', 'mid')], selected: 'wa', caption: '② WhatsApp: Customer-কে Confirmation Message' },
  { nodes: actNodes, edges: eAct, selected: 'crm', caption: '③ CRM: Lead তথ্য Save ও Track' },
  { nodes: actNodes, edges: eAct, autoRun: true, caption: '④ একই Branch থেকে একসাথে তিনটি Action চলছে' },
  { nodes: actNodes, edges: eAct, exec: steps(7), animateLast: false, selected: 'cal', tab: 'output', caption: '⑤ Calendar Node-এর Output (Sample)' },
  { nodes: actNodes, edges: eAct, exec: steps(7), animateLast: false, selected: 'wa', tab: 'output', caption: '⑥ WhatsApp Node-এর Output (Sample)' },
];

/* ---------- Slide 20: test, debug, deploy ---------- */
const fullNodes = [...actNodes, N.out];
const fullEdges = [...eAct, E('crm', 'out')];
const base20 = { nodes: fullNodes, edges: fullEdges };
// execution order: wh, ai, db, if, cal, wa, crm, out
export const scenes20: EditorScene[] = [
  { ...base20 },
  { ...base20, highlight: 'execute', caption: '① “Execute Workflow” — Test শুরু' },
  { ...base20, exec: steps(1), selected: 'wh', tab: 'output', caption: '② Trigger Active — Sample Lead এলো' },
  { ...base20, exec: steps(2), selected: 'ai', tab: 'input', caption: '③ Input Data AI Node-এ প্রবেশ করল' },
  { ...base20, exec: steps(3), selected: 'db', tab: 'output', caption: '④ AI বুঝল, Database Property ফেরত দিল' },
  { ...base20, exec: steps(4), selected: 'if', tab: 'output', caption: '⑤ IF Node: Budget ৮০ লাখ → “mid” Branch' },
  { ...base20, exec: steps(4), autoRun: true, caption: '⑥ Action Node-গুলো Execute হচ্ছে…' },
  { ...base20, exec: steps(8), animateLast: false, selected: 'out', tab: 'output', caption: '⑦ Final Output: Success ✓' },
  { ...base20, exec: steps(6), simulateError: true, selected: 'wa', tab: 'output', caption: '⑧ Error Demo: WhatsApp Node Fail করল!' },
  { ...base20, exec: [...steps(6), 'retry'], simulateError: true, autoRun: true, caption: '⑨ Credential ঠিক করে Retry → বাকি Workflow সফল' },
  { ...base20, exec: [...steps(6), 'retry', 'step', 'step', 'step'], animateLast: false, simulateError: true, active: true, highlight: 'activate', caption: '⑩ Activate → এখন 24/7 Production-এ চলবে (Monitoring সহ)' },
];

/* ---------- Slide 21: full system ---------- */
const L = (id: string, type: WFNode['type'], i: number, label?: string, dy = 0): WFNode => ({ id, type, x: i * 270, y: dy, label });
const fullLinear: WFNode[] = [
  L('form', 'form', 0, 'Website Form'),
  L('ai2', 'ai', 1, 'AI Lead Understanding'),
  L('db2', 'database', 2),
  L('if2', 'if', 3, 'Budget Decision', -19),
  L('cal2', 'calendar', 4, 'Calendar Booking'),
  L('wa2', 'whatsapp', 5, 'WhatsApp Notify'),
  L('crm2', 'crm', 6, 'CRM Save'),
  L('out2', 'output', 7, 'Success'),
];
const linEdges = [E('form', 'ai2'), E('ai2', 'db2'), E('db2', 'if2'), E('if2', 'cal2', 'mid'), E('cal2', 'wa2'), E('wa2', 'crm2'), E('crm2', 'out2')];
export const scenes21: EditorScene[] = [
  { nodes: [], edges: [] },
  { nodes: fullLinear, edges: linEdges, caption: 'Website Form → AI → Database → Decision → Calendar → WhatsApp → CRM' },
  { nodes: fullLinear, edges: linEdges, autoRun: true, caption: 'পুরো System চলছে — প্রতিটি Node ক্রমানুসারে' },
  { nodes: fullLinear, edges: linEdges, exec: steps(8), animateLast: false, selected: 'out2', tab: 'output', active: true, caption: 'সফল! একটি সম্পূর্ণ Business Process — Automated' },
];
