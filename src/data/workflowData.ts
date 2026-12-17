import {
  Webhook, ClipboardList, Sparkles, Bot, Sheet, Database, GitBranch, Globe, MessageCircle, CalendarDays, Contact, Flag,
  type LucideIcon,
} from 'lucide-react';
import { sampleLead } from './propertyData';

export type NodeType =
  | 'webhook' | 'form' | 'ai' | 'agent' | 'sheets' | 'database' | 'if' | 'http' | 'whatsapp' | 'calendar' | 'crm' | 'output';
export type Category = 'Trigger' | 'AI' | 'Data' | 'Logic' | 'Action' | 'Utility';

export interface FieldDef {
  key: string; label: string; kind: 'text' | 'select' | 'textarea' | 'code' | 'readonly';
  options?: string[]; hint?: string;
}
export interface PortDef { id: string; label: string; color?: string }
export interface NodeDef {
  type: NodeType; name: string; category: Category; description: string; color: string; icon: LucideIcon;
  hasInput: boolean; outputs: PortDef[]; fields: FieldDef[]; defaults: Record<string, string>;
  /** Illustrative simulated duration in ms (not a real measurement). */
  duration: number;
}

const payload = JSON.stringify(sampleLead, null, 2);

export const NODE_DEFS: Record<NodeType, NodeDef> = {
  webhook: {
    type: 'webhook', name: 'Webhook', category: 'Trigger', color: '#FFBD59', icon: Webhook, hasInput: false,
    description: 'Website বা App থেকে Data এলে Workflow শুরু করে',
    outputs: [{ id: 'main', label: '' }], duration: 12,
    fields: [
      { key: 'method', label: 'HTTP Method', kind: 'select', options: ['POST', 'GET'] },
      { key: 'path', label: 'Path', kind: 'text' },
      { key: 'testUrl', label: 'Test URL', kind: 'readonly' },
      { key: 'prodUrl', label: 'Production URL', kind: 'readonly' },
      { key: 'payload', label: 'Sample Incoming Data (JSON)', kind: 'code', hint: 'Test Trigger চাপলে এই Sample Data আসবে' },
    ],
    defaults: {
      method: 'POST', path: 'property-lead',
      testUrl: 'https://demo.local/webhook-test/property-lead',
      prodUrl: 'https://demo.local/webhook/property-lead',
      payload,
    },
  },
  form: {
    type: 'form', name: 'Website Form', category: 'Trigger', color: '#FFBD59', icon: ClipboardList, hasInput: false,
    description: 'Customer Form Submit করলে Workflow শুরু হয়',
    outputs: [{ id: 'main', label: '' }], duration: 10,
    fields: [
      { key: 'formTitle', label: 'Form Title', kind: 'text' },
      { key: 'fields', label: 'Form Fields', kind: 'text' },
      { key: 'payload', label: 'Sample Submission (JSON)', kind: 'code' },
    ],
    defaults: { formTitle: 'Find Your Dream Flat', fields: 'name, phone, budget, location, propertyType', payload },
  },
  ai: {
    type: 'ai', name: 'AI Model', category: 'AI', color: '#9B7BFF', icon: Sparkles, hasInput: true,
    description: 'Text বুঝে Structured তথ্য বের করে',
    outputs: [{ id: 'main', label: '' }], duration: 1240,
    fields: [
      { key: 'model', label: 'Model', kind: 'select', options: ['Demo LLM (offline simulation)', 'Large Model (simulated)', 'Fast Model (simulated)'] },
      { key: 'system', label: 'System Prompt', kind: 'textarea' },
      { key: 'user', label: 'User Input Mapping', kind: 'text' },
      { key: 'format', label: 'Structured Output', kind: 'code' },
    ],
    defaults: {
      model: 'Demo LLM (offline simulation)',
      system: "You are a real estate assistant. Understand the customer's budget, preferred location, and property requirements. Return structured information.",
      user: '{{ $json.name }} wants a {{ $json.propertyType }} in {{ $json.location }} under {{ $json.budget }} BDT',
      format: '{\n  "intent": "string",\n  "budget": "number",\n  "location": "string",\n  "propertyType": "string"\n}',
    },
  },
  agent: {
    type: 'agent', name: 'AI Agent', category: 'AI', color: '#9B7BFF', icon: Bot, hasInput: true,
    description: 'লক্ষ্য অনুযায়ী Tool ব্যবহার করে কাজ করে',
    outputs: [{ id: 'main', label: '' }], duration: 2100,
    fields: [
      { key: 'goal', label: 'Goal', kind: 'textarea' },
      { key: 'tools', label: 'Allowed Tools', kind: 'text' },
      { key: 'guard', label: 'Human Approval', kind: 'select', options: ['Required for payments', 'Always', 'Never'] },
    ],
    defaults: { goal: 'Find a suitable property and book a visit for the lead.', tools: 'Property DB, Calendar, WhatsApp', guard: 'Required for payments' },
  },
  sheets: {
    type: 'sheets', name: 'Google Sheets', category: 'Data', color: '#28DFA0', icon: Sheet, hasInput: true,
    description: 'Spreadsheet থেকে Data পড়ে বা লেখে',
    outputs: [{ id: 'main', label: '' }], duration: 380,
    fields: [
      { key: 'operation', label: 'Operation', kind: 'select', options: ['Lookup rows', 'Append row'] },
      { key: 'sheet', label: 'Sheet', kind: 'text' },
      { key: 'field', label: 'Search Field', kind: 'text' },
      { key: 'query', label: 'Condition', kind: 'text' },
    ],
    defaults: { operation: 'Lookup rows', sheet: 'Properties', field: 'price', query: 'price <= {{ $json.budget }}' },
  },
  database: {
    type: 'database', name: 'Property Database', category: 'Data', color: '#28DFA0', icon: Database, hasInput: true,
    description: 'Business-এর Verified Data খুঁজে আনে',
    outputs: [{ id: 'main', label: '' }], duration: 420,
    fields: [
      { key: 'table', label: 'Table', kind: 'select', options: ['properties'] },
      { key: 'field', label: 'Search Field', kind: 'text' },
      { key: 'query', label: 'Query', kind: 'code' },
    ],
    defaults: {
      table: 'properties', field: 'location, price',
      query: "SELECT name, location, price\nFROM properties\nWHERE price <= {{ $json.budget }}\nORDER BY location = '{{ $json.location }}' DESC",
    },
  },
  if: {
    type: 'if', name: 'IF / Switch', category: 'Logic', color: '#53B7FF', icon: GitBranch, hasInput: true,
    description: 'শর্ত অনুযায়ী আলাদা পথে পাঠায়',
    outputs: [
      { id: 'affordable', label: '< ৫০ লাখ', color: '#28DFA0' },
      { id: 'mid', label: '৫০ লাখ–১ কোটি', color: '#53B7FF' },
      { id: 'premium', label: '> ১ কোটি', color: '#9B7BFF' },
    ],
    duration: 4,
    fields: [
      { key: 'field', label: 'Value to check', kind: 'text' },
      { key: 'operator', label: 'Operator', kind: 'select', options: ['is between (ranges)', 'is less than', 'is greater than'] },
      { key: 'low', label: 'Affordable below', kind: 'text' },
      { key: 'high', label: 'Premium above', kind: 'text' },
    ],
    defaults: { field: '{{ $json.budget }}', operator: 'is between (ranges)', low: '5000000', high: '10000000' },
  },
  http: {
    type: 'http', name: 'HTTP Request', category: 'Utility', color: '#A6B1C5', icon: Globe, hasInput: true,
    description: 'যেকোনো API-তে Request পাঠায়',
    outputs: [{ id: 'main', label: '' }], duration: 310,
    fields: [
      { key: 'method', label: 'Method', kind: 'select', options: ['POST', 'GET', 'PUT'] },
      { key: 'url', label: 'URL', kind: 'text' },
      { key: 'body', label: 'Body', kind: 'code' },
    ],
    defaults: { method: 'POST', url: 'https://api.example.com/leads', body: '{ "name": "{{ $json.name }}" }' },
  },
  whatsapp: {
    type: 'whatsapp', name: 'WhatsApp', category: 'Action', color: '#28DFA0', icon: MessageCircle, hasInput: true,
    description: 'Customer-কে Message পাঠায়',
    outputs: [{ id: 'main', label: '' }], duration: 640,
    fields: [
      { key: 'recipient', label: 'Recipient', kind: 'text' },
      { key: 'message', label: 'Message', kind: 'textarea' },
      { key: 'credential', label: 'Credential', kind: 'readonly' },
    ],
    defaults: {
      recipient: '{{ $json.phone }}',
      message: 'আসসালামু আলাইকুম {{ $json.name }}! আপনার বাজেটে {{ $json.property }} ({{ $json.location }}) পাওয়া গেছে। Site visit বুক করা হয়েছে।',
      credential: 'Demo credential (simulation only)',
    },
  },
  calendar: {
    type: 'calendar', name: 'Google Calendar', category: 'Action', color: '#53B7FF', icon: CalendarDays, hasInput: true,
    description: 'Appointment Book করে',
    outputs: [{ id: 'main', label: '' }], duration: 520,
    fields: [
      { key: 'title', label: 'Event Title', kind: 'text' },
      { key: 'date', label: 'Date', kind: 'text' },
      { key: 'time', label: 'Time', kind: 'text' },
      { key: 'guests', label: 'Guests', kind: 'text' },
    ],
    defaults: { title: 'Site Visit — {{ $json.property }}', date: '2026-12-20', time: '11:00 AM', guests: 'Sales Agent: Karim' },
  },
  crm: {
    type: 'crm', name: 'CRM', category: 'Action', color: '#FFBD59', icon: Contact, hasInput: true,
    description: 'Lead তথ্য Save ও Track করে',
    outputs: [{ id: 'main', label: '' }], duration: 290,
    fields: [
      { key: 'object', label: 'Object', kind: 'select', options: ['Lead', 'Contact', 'Deal'] },
      { key: 'stage', label: 'Pipeline Stage', kind: 'text' },
      { key: 'owner', label: 'Owner', kind: 'text' },
    ],
    defaults: { object: 'Lead', stage: 'Site Visit Booked', owner: 'Karim (Sales)' },
  },
  output: {
    type: 'output', name: 'Output', category: 'Utility', color: '#34D9E8', icon: Flag, hasInput: true,
    description: 'Workflow-এর Final ফলাফল',
    outputs: [], duration: 2,
    fields: [{ key: 'message', label: 'Response Message', kind: 'text' }],
    defaults: { message: 'Matching property found' },
  },
};

export const CATEGORIES: Category[] = ['Trigger', 'AI', 'Data', 'Logic', 'Action', 'Utility'];
export const NODE_W = 236;
export const nodeHeight = (t: NodeType) => (t === 'if' ? 118 : 80);
