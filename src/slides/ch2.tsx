import { useState } from 'react';
import {
  BrainCircuit, Cog, Bot, Plus, ArrowRight, Equal, FileText, Sparkles, Target, ListChecks, Zap, Send, Gauge,
  ShoppingCart, Building2, Stethoscope, GraduationCap, Megaphone, Truck, Users, Landmark, X, Lightbulb, TrendingUp, Wrench,
} from 'lucide-react';
import type { SlideProps } from './types';
import { IconBadge, Banner, Pill } from '../components/ui/Primitives';
import { JsonBlock } from '../components/workflow/DataInspector';

/* ---------------- SLIDE 04 ---------------- */
const PARTS = [
  { i: BrainCircuit, c: '#9B7BFF', t: 'AI Brain', bn: 'বোঝে ও সিদ্ধান্তে সাহায্য করে', ex: 'Message পড়ে বোঝে Customer আসলে কী চায়' },
  { i: Cog, c: '#53B7FF', t: 'Automation', bn: 'নির্দিষ্ট কাজ নিজে নিজে করে', ex: 'Data Save, Email/Message পাঠানো, Update' },
  { i: Bot, c: '#28DFA0', t: 'AI Agent', bn: 'লক্ষ্য পূরণে Tool ব্যবহার করে', ex: 'নির্দেশনা ও Context দেখে পরের ধাপ ঠিক করে' },
];

export function Slide04({ step }: SlideProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="grid grid-cols-3 gap-8">
        {PARTS.map((p, i) => (
          <div key={p.t} data-step={i + 1} data-anim="up" className="card relative overflow-hidden p-8 transition-all duration-500"
            style={step === i + 1 ? { boxShadow: `0 0 0 1.5px ${p.c}, 0 0 60px -10px ${p.c}` } : undefined}>
            <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full opacity-20 blur-3xl" style={{ background: p.c }} />
            <IconBadge icon={p.i} color={p.c} size={96} />
            <div className="mt-6 text-[40px] font-bold">{p.t}</div>
            <div className="bn mt-2 text-[26px] font-semibold" style={{ color: p.c }}>{p.bn}</div>
            <div className="bn mt-4 text-[20px] leading-relaxed text-txt-2">উদাহরণ: {p.ex}</div>
          </div>
        ))}
      </div>
      <div data-step="4" data-anim="up" className="card mt-8 flex flex-1 flex-col justify-center gap-6 px-10">
        <div className="flex items-center justify-center gap-6 text-[30px] font-bold">
          <Pill color="#9B7BFF" className="!text-[26px] !px-5 !py-2"><BrainCircuit size={26} /> AI Brain</Pill>
          <Plus size={36} className="text-txt-2" />
          <Pill color="#53B7FF" className="!text-[26px] !px-5 !py-2"><Cog size={26} /> Automation</Pill>
          <Equal size={36} className="text-txt-2" />
          <span className="grad-text text-[38px]">AI Automation</span>
        </div>
        <div className="flex items-center justify-center gap-6 text-[30px] font-bold">
          <span className="grad-text text-[38px]">AI Automation</span>
          <Plus size={36} className="text-txt-2" />
          <Pill color="#FFBD59" className="!text-[24px] !px-5 !py-2"><Target size={24} /> Goal + Tools + Context</Pill>
          <ArrowRight size={36} className="text-txt-2" />
          <Pill color="#28DFA0" className="!text-[26px] !px-5 !py-2"><Bot size={26} /> AI Agent</Pill>
        </div>
        <p className="bn text-center text-[22px] text-txt-2">AI = বুঝতে পারে · Automation = করতে পারে · Agent = লক্ষ্য দেখে কী করবে তা ঠিক করতে সাহায্য করে (মানুষের তত্ত্বাবধানে)</p>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 05 ---------------- */
const COLS = [
  {
    i: Cog, c: '#53B7FF', t: 'Traditional Automation', bn: 'নির্দিষ্ট নিয়ম · নির্দিষ্ট কাজ',
    flow: ['Form Submit', 'Welcome Email'], ex: 'Form পূরণ হলেই একই Welcome Email যায় — সবার জন্য একই।',
    meter: 30, tag: 'IF this → THEN that',
  },
  {
    i: Sparkles, c: '#9B7BFF', t: 'AI Automation', bn: 'বুঝে নেয় · তারপর কাজ করে',
    flow: ['Customer Email', 'AI: Complaint না Order?', 'সঠিক Team'], ex: 'AI Email পড়ে বোঝে এটা Complaint নাকি Order, তারপর সঠিক Team-এ পাঠায়।',
    meter: 65, tag: 'Understand → Act',
  },
  {
    i: Bot, c: '#28DFA0', t: 'AI Agent', bn: 'লক্ষ্য · Tool · পরিস্থিতি অনুযায়ী ধাপ',
    flow: ['Goal: Site Visit Book', 'Property খোঁজা', 'Calendar দেখা', 'Message'], ex: 'লক্ষ্য দেওয়া হলো, Agent নিজে Tool বেছে ধাপগুলো ঠিক করে — জরুরি জায়গায় Human Approval সহ।',
    meter: 90, tag: 'Goal → Plan → Tools',
  },
];

export function Slide05({ step }: SlideProps) {
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="grid flex-1 grid-cols-3 gap-7">
        {COLS.map((c, i) => (
          <div key={c.t} data-step={i + 1} data-anim="up" className="card flex flex-col p-7 transition-shadow duration-500"
            style={step === i + 1 ? { boxShadow: `0 0 0 1.5px ${c.c}, 0 0 50px -12px ${c.c}` } : undefined}>
            <div className="flex items-center gap-4"><IconBadge icon={c.i} color={c.c} size={64} /><div className="text-[30px] font-bold leading-tight">{c.t}</div></div>
            <div className="bn mt-4 text-[22px] font-semibold" style={{ color: c.c }}>{c.bn}</div>
            <div className="mt-2 font-mono text-[16px] text-txt-3">{c.tag}</div>
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {c.flow.map((f, k) => (
                <span key={f} className="flex items-center gap-2">
                  <span className="bn rounded-lg border border-white/10 bg-white/[.04] px-3 py-1.5 text-[16px]">{f}</span>
                  {k < c.flow.length - 1 && <ArrowRight size={16} className="text-txt-3" />}
                </span>
              ))}
            </div>
            <p className="bn mt-5 flex-1 text-[20px] leading-relaxed text-txt-2">{c.ex}</p>
            <div>
              <div className="bn mb-1.5 flex justify-between text-[15px] text-txt-2"><span>পরিস্থিতি বোঝার ক্ষমতা</span><span>{c.meter}%</span></div>
              <div className="h-3 rounded-full bg-white/5"><div className="h-full rounded-full" style={{ width: `${c.meter}%`, background: c.c }} /></div>
            </div>
          </div>
        ))}
      </div>
      <Banner step={4} icon={Lightbulb} color="#FFBD59">
        সব Automation AI নয়, আর সব AI Automation নয়। সঠিক কাজে সঠিক Tool — অনেক সময় সহজ Rule-ই যথেষ্ট!
      </Banner>
    </div>
  );
}

/* ---------------- SLIDE 06 ---------------- */
const BLOCKS = [
  { i: Zap, c: '#FFBD59', t: 'Trigger', bn: 'কখন শুরু হবে?', ex: 'Website Form Submit হলো' },
  { i: FileText, c: '#53B7FF', t: 'Input', bn: 'কী তথ্য এলো?', ex: 'নাম, Company, Budget, Message' },
  { i: BrainCircuit, c: '#9B7BFF', t: 'Processing', bn: 'কী বুঝতে/হিসাব করতে হবে?', ex: 'AI Lead বিশ্লেষণ → Score' },
  { i: Send, c: '#28DFA0', t: 'Action', bn: 'শেষে কী করবে?', ex: 'Sales Team-কে Notify' },
];

export function Slide06({ step, reduced }: SlideProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="relative grid grid-cols-4 gap-10">
        <svg className="pointer-events-none absolute left-0 top-[86px] h-4 w-full overflow-visible" aria-hidden>
          <line data-step="1" data-anim="draw" x1="12%" y1="8" x2="88%" y2="8" stroke="#2A3B5E" strokeWidth="4" />
          {step >= 5 && !reduced && (
            <circle r="11" cy="8" fill="#F7F9FF" style={{ filter: 'drop-shadow(0 0 10px #53B7FF)' }}>
              <animate attributeName="cx" values="12%;88%" dur="2.4s" repeatCount="indefinite" />
            </circle>
          )}
        </svg>
        {BLOCKS.map((b, i) => (
          <div key={b.t} data-step={i + 1} data-anim="pop" className="relative z-10 flex flex-col items-center text-center">
            <div className="grid h-[180px] w-[180px] place-items-center rounded-[36px] border-2 bg-ink-800 transition-all duration-500"
              style={{ borderColor: b.c, color: b.c, boxShadow: step === i + 1 || step >= 5 ? `0 0 60px -6px ${b.c}` : 'none' }}>
              <b.i size={78} />
            </div>
            <div className="mt-5 text-[16px] font-bold tracking-[.25em] text-txt-3">STEP {i + 1}</div>
            <div className="text-[40px] font-bold">{b.t}</div>
            <div className="bn mt-1 text-[24px]" style={{ color: b.c }}>{b.bn}</div>
          </div>
        ))}
      </div>
      <div className="mt-8 grid flex-1 grid-cols-4 gap-10">
        <div data-step="1" data-anim="up" className="card p-5">
          <div className="bn mb-3 text-[17px] text-txt-2">🌐 Website Lead Form</div>
          {['Name: Nusrat Jahan', 'Company: Bloom Café', 'Budget: ৳80,000', 'Need: Online ordering'].map((f) => (
            <div key={f} className="bn mb-2 rounded-lg border border-white/10 bg-ink-900 px-3 py-2 text-[17px]">{f}</div>
          ))}
          <div className="mt-2 rounded-lg bg-warn py-2 text-center text-[17px] font-bold text-ink-900">Submit ✓</div>
        </div>
        <div data-step="2" data-anim="up" className="card overflow-hidden p-4">
          <div className="mb-2 text-[14px] font-bold uppercase tracking-wider text-txt-3">Input data · sample</div>
          <JsonBlock size={16} data={{ name: 'Nusrat Jahan', company: 'Bloom Café', budget: 80000, need: 'Online ordering' }} />
        </div>
        <div data-step="3" data-anim="up" className="card flex flex-col items-center justify-center p-5 text-center">
          <Gauge size={44} className="text-brand-purple" />
          <div className="mt-2 text-[76px] font-extrabold leading-none text-brand-purple">87</div>
          <div className="text-[18px] font-semibold">Lead Score / 100</div>
          <div className="bn mt-3 text-[17px] text-txt-2">Budget ভালো · প্রয়োজন স্পষ্ট · দ্রুত শুরু করতে চান</div>
        </div>
        <div data-step="4" data-anim="up" className="card p-5">
          <div className="bn mb-3 text-[17px] text-txt-2">💬 Sales Team Channel</div>
          <div className="bn rounded-xl border border-ok/30 bg-ok/10 p-4 text-[18px] leading-relaxed">
            🔥 <b>Hot Lead (87)</b><br />Bloom Café — Online ordering<br />Budget ৳80,000<br /><span className="text-ok">→ আজই Call করুন</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 07 ---------------- */
const INDUSTRIES = [
  { i: ShoppingCart, c: '#53B7FF', t: 'E-commerce', p: 'শত শত Message, Order ও Stock হাতে সামলানো', a: 'AI Chat Assistant + Order → Inventory → Courier Workflow', b: 'দ্রুত Response, কম ভুল Order' },
  { i: Building2, c: '#34D9E8', t: 'Real Estate', p: 'অনেক Lead আসে, কিন্তু Follow-up সময়মতো হয় না', a: 'Lead Qualification + Property Matching + Visit Booking', b: 'কোনো Lead হারায় না' },
  { i: Stethoscope, c: '#28DFA0', t: 'Healthcare Admin', p: 'Appointment, Reminder, Report বিতরণ — সব ফোনে', a: 'Appointment Booking + Reminder + Admin Document Sorting', b: 'Front-desk-এর চাপ কমে (Medical সিদ্ধান্ত ডাক্তারের)' },
  { i: GraduationCap, c: '#FFBD59', t: 'Education', p: 'Admission Inquiry, Fee, Class Reminder হাতে', a: 'Inquiry Bot + Admission Form → Payment → Class Group', b: 'Student-রা দ্রুত উত্তর পায়' },
  { i: Megaphone, c: '#9B7BFF', t: 'Digital Marketing', p: 'Report বানাতে, Content Schedule করতে দিন চলে যায়', a: 'Auto Report + Content Repurposing + Lead Routing', b: 'Creative কাজে বেশি সময়' },
  { i: Truck, c: '#53B7FF', t: 'Logistics', p: '“আমার Parcel কোথায়?” — দিনে শত শত Call', a: 'Tracking Update Bot + Delay Alert + Proof of Delivery', b: 'Support Call কমে' },
  { i: Users, c: '#34D9E8', t: 'Recruitment', p: 'শত শত CV পড়ে Shortlist করা কঠিন', a: 'CV Parsing + Skill Matching + Interview Scheduling', b: 'HR দ্রুত সিদ্ধান্ত নিতে পারে' },
  { i: Landmark, c: '#28DFA0', t: 'Financial Ops', p: 'Invoice Entry, Reconciliation, Approval হাতে', a: 'Invoice OCR + Duplicate Check + Approval Flow', b: 'Data Entry ভুল কমে' },
];

export function Slide07({ step }: SlideProps) {
  const [open, setOpen] = useState<number | null>(null);
  const shown = open ?? (step >= 3 ? 1 : null);
  const sel = shown !== null ? INDUSTRIES[shown] : null;
  return (
    <div className="relative flex h-full flex-col gap-6">
      <div className="grid grid-cols-4 gap-6">
        {INDUSTRIES.map((d, i) => (
          <button key={d.t} type="button" data-step={i < 4 ? 1 : 2} data-anim="pop" onClick={() => setOpen(open === i ? null : i)}
            className={`card group flex items-center gap-5 p-6 text-left transition-all hover:-translate-y-1 ${shown === i ? 'card-glow' : ''}`}
            aria-expanded={shown === i}>
            <IconBadge icon={d.i} color={d.c} size={72} />
            <div>
              <div className="text-[27px] font-bold leading-tight">{d.t}</div>
              <div className="bn mt-1 text-[16px] text-txt-3">Click করে দেখুন →</div>
            </div>
          </button>
        ))}
      </div>
      {sel ? (
        <div key={shown} className="card card-glow relative flex flex-1 items-stretch gap-6 p-7">
          <button type="button" onClick={() => setOpen(null)} className="absolute right-4 top-4 rounded-lg p-2 text-txt-2 hover:bg-white/5" aria-label="Close details"><X /></button>
          <div className="flex w-[300px] shrink-0 flex-col justify-center">
            <IconBadge icon={sel.i} color={sel.c} size={90} />
            <div className="mt-4 text-[38px] font-bold">{sel.t}</div>
          </div>
          {[{ h: 'Industry Problem', v: sel.p, i: Wrench, c: '#FF5D70' }, { h: 'Possible Automation', v: sel.a, i: Zap, c: '#53B7FF' }, { h: 'Business Benefit', v: sel.b, i: TrendingUp, c: '#28DFA0' }].map((x) => (
            <div key={x.h} className="flex-1 rounded-2xl border border-white/10 bg-white/[.03] p-6">
              <div className="flex items-center gap-2 text-[18px] font-bold uppercase tracking-wider" style={{ color: x.c }}><x.i size={20} />{x.h}</div>
              <p className="bn mt-4 text-[25px] leading-snug">{x.v}</p>
            </div>
          ))}
        </div>
      ) : (
        <div data-step="2" data-anim="fade" className="bn flex flex-1 items-center justify-center rounded-3xl border-2 border-dashed border-white/10 text-[26px] text-txt-2">
          👆 যেকোনো Industry Card-এ Click করুন — সমস্যা, সমাধান ও লাভ দেখুন
        </div>
      )}
    </div>
  );
}
