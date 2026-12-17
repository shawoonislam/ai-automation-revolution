import {
  PlayCircle, FileText, Lightbulb, Facebook, Linkedin, Clapperboard, Image, UserCheck, CalendarDays, Upload, ScanLine, Copy, Tags,
  BookOpen, AlertTriangle, CheckCircle2, MessageSquare, TrendingUp, Package, Megaphone, Wallet, BarChart3, Building, ArrowRight,
} from 'lucide-react';
import type { SlideProps } from './types';
import { Pill } from '../components/ui/Primitives';
import { CounterAnimation } from '../components/animations/CounterAnimation';

/* ---------------- SLIDE 11 — Content factory ---------------- */
const ASSETS = [
  { i: Facebook, t: 'Facebook Posts', n: 5, c: '#53B7FF', at: 4 },
  { i: Linkedin, t: 'LinkedIn Posts', n: 3, c: '#398BFF', at: 5 },
  { i: Clapperboard, t: 'Short Video Scripts', n: 8, c: '#9B7BFF', at: 6 },
  { i: Image, t: 'Thumbnail Concepts', n: 4, c: '#FFBD59', at: 7 },
];

export function Slide11({ step, reduced }: SlideProps) {
  const total = ASSETS.filter((a) => step >= a.at).reduce((s, a) => s + a.n, 0);
  return (
    <div className="flex h-full gap-8">
      <div className="flex w-[520px] shrink-0 flex-col gap-4">
        <div data-step="1" data-anim="left" className="card overflow-hidden">
          <div className="relative grid h-[230px] place-items-center bg-gradient-to-br from-[#1B2A4A] to-[#2A1B4A]">
            <PlayCircle size={84} className="text-white/90" />
            <span className="absolute bottom-3 right-3 rounded bg-black/70 px-2 py-0.5 font-mono text-[15px]">45:12</span>
          </div>
          <div className="p-4">
            <div className="text-[19px] font-semibold">“ছোট Business-এ AI কীভাবে কাজে লাগাবেন” — Podcast Ep. 12</div>
            <div className="mt-1 font-mono text-[14px] text-txt-3">youtube.com/watch?v=demo-ep12</div>
          </div>
        </div>
        <div data-step="2" data-anim="up" className="card p-4">
          <div className="mb-2 flex items-center gap-2 text-[15px] font-bold uppercase tracking-wider text-brand-cyan"><FileText size={17} /> Transcript extracted</div>
          <p className="font-mono text-[14px] leading-relaxed text-txt-2">[00:02:10] ছোট Business-এর সবচেয়ে বড় সমস্যা সময়… [00:05:44] প্রথমে Repetitive কাজগুলো লিস্ট করুন… [00:12:30] Customer Support-এ AI…</p>
        </div>
        <div data-step="3" data-anim="up" className="card p-4">
          <div className="mb-2 flex items-center gap-2 text-[15px] font-bold uppercase tracking-wider text-warn"><Lightbulb size={17} /> Main ideas</div>
          {['Repetitive কাজ আগে চিহ্নিত করুন', 'Support-এ AI দিয়ে দ্রুত উত্তর', 'ছোট থেকে শুরু, তারপর Scale'].map((x, i) => (
            <div key={x} className="bn text-[18px] leading-relaxed">{i + 1}. {x}</div>
          ))}
        </div>
      </div>
      <div className="relative flex min-w-0 flex-1 flex-col gap-5">
        <div className="grid grid-cols-2 gap-5">
          {ASSETS.map((a) => (
            <div key={a.t} data-step={a.at} data-anim="pop" className="card relative p-5" style={step === a.at ? { boxShadow: `0 0 0 1.5px ${a.c}, 0 0 40px -10px ${a.c}` } : undefined}>
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: `${a.c}22`, color: a.c }}><a.i size={24} /></div>
                <div className="text-[22px] font-bold">{a.t}</div>
                <span className="ml-auto text-[34px] font-extrabold" style={{ color: a.c }}>×{a.n}</span>
              </div>
              <div className="mt-3 flex gap-2">
                {Array.from({ length: Math.min(a.n, 5) }).map((_, k) => <div key={k} className="h-14 flex-1 rounded-lg border border-white/10 bg-white/[.04]" />)}
              </div>
            </div>
          ))}
        </div>
        <div className="grid flex-1 grid-cols-[1fr_1fr_1.1fr] gap-5">
          <div className="card flex flex-col items-center justify-center p-5 text-center">
            <div className="bn text-[18px] text-txt-2">মোট Content Asset</div>
            <div className="text-[96px] font-extrabold leading-none grad-text">
              <CounterAnimation key={total} value={total} active={true} reduced={reduced} duration={0.8} />
            </div>
            <div className="bn text-[17px] text-txt-3">১টি Video থেকে</div>
          </div>
          <div data-step="8" data-anim="pop" className="card p-5">
            <UserCheck className="text-ok" size={34} />
            <div className="mt-2 text-[22px] font-bold">Human Approval</div>
            <div className="bn mt-1 text-[17px] leading-snug text-txt-2">Creator সব Draft দেখে Edit/Approve করেন — Brand Voice ঠিক থাকে</div>
            <div className="mt-3 flex gap-2"><Pill color="#28DFA0">✓ 18 approved</Pill><Pill color="#FFBD59">✎ 2 edit</Pill></div>
          </div>
          <div data-step="9" data-anim="pop" className="card p-5">
            <CalendarDays className="text-brand-electric" size={34} />
            <div className="mt-2 text-[22px] font-bold">Scheduled & Published</div>
            <div className="mt-3 grid grid-cols-7 gap-1.5">
              {Array.from({ length: 14 }).map((_, k) => (
                <div key={k} className="grid h-9 place-items-center rounded-md text-[13px] font-semibold" style={{ background: k % 3 === 2 ? 'rgba(255,255,255,.04)' : ['#53B7FF33', '#9B7BFF33', '#FFBD5933'][k % 3] }}>{k + 1}</div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 12 — Document intelligence ---------------- */
const FIELDS = [
  { k: 'Vendor', v: 'Padma Office Supplies Ltd.' },
  { k: 'Invoice No', v: 'INV-2291' },
  { k: 'Date', v: '12 Dec 2026' },
  { k: 'Amount', v: '৳ 48,750' },
];
const INVOICES = [
  { id: 'INV-2291', v: 'Padma Office Supplies', a: '48,750', cat: 'Office Supplies', st: 'ok' },
  { id: 'INV-2290', v: 'Meghna Logistics', a: '1,12,000', cat: 'Logistics', st: 'ok' },
  { id: 'INV-2291', v: 'Padma Office Supplies', a: '48,750', cat: 'Office Supplies', st: 'dup' },
  { id: 'INV-2288', v: 'Unknown Vendor X', a: '9,80,000', cat: '—', st: 'sus' },
];

export function Slide12({ step }: SlideProps) {
  return (
    <div className="flex h-full gap-8">
      <div data-step="1" data-anim="left" className="relative w-[520px] shrink-0">
        <div className="relative h-full overflow-hidden rounded-2xl bg-[#EEF1F7] p-8 text-[#1A2233] shadow-2xl">
          <div className="flex items-start justify-between">
            <div><div className={`text-[24px] font-extrabold transition-all ${step >= 3 ? 'rounded bg-[#53B7FF]/30 outline outline-2 outline-[#398BFF]' : ''}`}>Padma Office Supplies Ltd.</div><div className="text-[14px] text-[#5A6478]">Tejgaon, Dhaka</div></div>
            <div className="text-right"><div className="text-[28px] font-black tracking-wider text-[#398BFF]">INVOICE</div>
              <div className={`text-[15px] ${step >= 3 ? 'rounded bg-[#53B7FF]/30 outline outline-2 outline-[#398BFF]' : ''}`}>No: INV-2291</div>
              <div className={`text-[15px] ${step >= 3 ? 'rounded bg-[#53B7FF]/30 outline outline-2 outline-[#398BFF]' : ''}`}>Date: 12 Dec 2026</div></div>
          </div>
          <div className="mt-8 border-t-2 border-[#1A2233] pt-3 text-[15px]">
            {[['A4 Paper (50 ream)', '22,500'], ['Printer Toner ×6', '19,800'], ['Stationery set', '6,450']].map(([a, b]) => (
              <div key={a} className="flex justify-between border-b border-[#CBD2DE] py-2.5"><span>{a}</span><span>৳ {b}</span></div>
            ))}
          </div>
          <div className={`mt-5 flex justify-between text-[22px] font-extrabold ${step >= 3 ? 'rounded bg-[#53B7FF]/30 outline outline-2 outline-[#398BFF]' : ''}`}><span>TOTAL</span><span>৳ 48,750</span></div>
          <div className="mt-10 text-[13px] italic text-[#5A6478]">Thank you for your business.</div>
          {step === 2 && <div className="absolute left-0 right-0 h-[4px] bg-[#34D9E8] shadow-[0_0_24px_6px_rgba(52,217,232,.7)]" style={{ animation: 'float-y 1.4s ease-in-out infinite', top: '40%' }} />}
          {step === 2 && <div className="absolute inset-0 bg-[#34D9E8]/10" />}
        </div>
        <div className="absolute -left-3 -top-3 flex items-center gap-2 rounded-full bg-brand-blue px-4 py-1.5 text-[15px] font-bold"><Upload size={16} /> Uploaded</div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="grid grid-cols-2 gap-4">
          <div data-step="2" data-anim="up" className="card p-5">
            <div className="flex items-center gap-2 text-[15px] font-bold uppercase tracking-wider text-brand-cyan"><ScanLine size={17} /> OCR text</div>
            <p className="mt-2 font-mono text-[14px] leading-relaxed text-txt-2">PADMA OFFICE SUPPLIES LTD … INVOICE No: INV-2291 … TOTAL ৳ 48,750</p>
          </div>
          <div data-step="3" data-anim="up" className="card p-5">
            <div className="text-[15px] font-bold uppercase tracking-wider text-brand-purple">AI structured fields</div>
            <div className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1">
              {FIELDS.map((f) => <div key={f.k} className="text-[15px]"><span className="text-txt-3">{f.k}: </span><b>{f.v}</b></div>)}
            </div>
          </div>
        </div>
        <div className="card flex-1 p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[20px] font-bold">Accounting Queue</span>
            <span className="flex gap-2">
              <span data-step="4" data-anim="fade"><Pill color="#FFBD59"><Copy size={14} /> Duplicate check</Pill></span>
              <span data-step="5" data-anim="fade"><Pill color="#9B7BFF"><Tags size={14} /> Auto category</Pill></span>
              <span data-step="6" data-anim="fade"><Pill color="#28DFA0"><BookOpen size={14} /> Ledger synced (demo)</Pill></span>
            </span>
          </div>
          <div className="grid grid-cols-[130px_1fr_130px_170px_190px] gap-x-3 border-b border-white/10 pb-2 text-[13px] font-bold uppercase tracking-wider text-txt-3">
            <span>Invoice</span><span>Vendor</span><span>Amount ৳</span><span>Category</span><span>Status</span>
          </div>
          {INVOICES.map((r, i) => {
            const status = r.st === 'dup' ? (step >= 4 ? { t: 'Duplicate — blocked', c: '#FFBD59', I: Copy } : null)
              : r.st === 'sus' ? (step >= 7 ? { t: 'Sent for approval', c: '#FF5D70', I: AlertTriangle } : null)
                : step >= 6 ? { t: 'Recorded', c: '#28DFA0', I: CheckCircle2 } : null;
            return (
              <div key={i} className={`grid grid-cols-[130px_1fr_130px_170px_190px] items-center gap-x-3 border-b border-white/5 py-3 text-[16px] ${r.st === 'sus' && step >= 7 ? 'bg-bad/5' : ''}`}>
                <span className="font-mono">{r.id}</span><span>{r.v}</span><span className="font-semibold">{r.a}</span>
                <span className="text-txt-2">{step >= 5 ? r.cat : '…'}</span>
                <span>{status ? <span className="flex items-center gap-1.5 text-[14px] font-semibold" style={{ color: status.c }}><status.I size={15} />{status.t}</span> : <span className="text-txt-3">—</span>}</span>
              </div>
            );
          })}
          <div data-step="7" data-anim="up" className="bn mt-4 rounded-xl border border-bad/30 bg-bad/10 px-4 py-3 text-[18px]">
            ⚠️ অস্বাভাবিক Amount + অচেনা Vendor → Finance Manager-এর Approval ছাড়া Payment হবে না
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 13 — Ecosystem ---------------- */
const SAT = [
  { i: MessageSquare, t: 'AI Customer Assistant', c: '#53B7FF' },
  { i: TrendingUp, t: 'AI Sales Assistant', c: '#28DFA0' },
  { i: Package, t: 'AI Inventory Manager', c: '#34D9E8' },
  { i: Megaphone, t: 'AI Marketing Assistant', c: '#9B7BFF' },
  { i: Wallet, t: 'AI Finance Assistant', c: '#FFBD59' },
  { i: BarChart3, t: 'AI Reporting Assistant', c: '#FF5D70' },
];

export function Slide13({ step, reduced }: SlideProps) {
  const cx = 560, cy = 370, R = 300;
  const pos = SAT.map((_, i) => {
    const a = (-90 + i * 60) * (Math.PI / 180);
    return [cx + R * Math.cos(a) * 1.25, cy + R * Math.sin(a)] as const;
  });
  return (
    <div className="flex h-full gap-8">
      <div className="relative h-full w-[1120px] shrink-0">
        <svg className="absolute inset-0 h-full w-full overflow-visible">
          {pos.map(([x, y], i) => (
            <line key={`h${i}`} data-step={i < 3 ? 1 : 2} data-anim="draw" x1={cx} y1={cy} x2={x} y2={y} stroke={SAT[i].c} strokeOpacity=".45" strokeWidth="3" />
          ))}
          {pos.map(([x, y], i) => {
            const [x2, y2] = pos[(i + 1) % pos.length];
            return <path key={`r${i}`} data-step="3" data-anim="draw" d={`M ${x} ${y} Q ${(x + x2) / 2 + (cx - (x + x2) / 2) * 0.25} ${(y + y2) / 2 + (cy - (y + y2) / 2) * 0.25} ${x2} ${y2}`} stroke="#53B7FF" strokeOpacity=".35" strokeWidth="2" fill="none" strokeDasharray="6 8" />;
          })}
          {step >= 3 && !reduced && pos.map(([x, y], i) => (
            <circle key={`p${i}`} r="7" fill="#F7F9FF" style={{ filter: `drop-shadow(0 0 8px ${SAT[i].c})` }}>
              <animate attributeName="cx" values={`${cx};${x};${cx}`} dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" />
              <animate attributeName="cy" values={`${cy};${y};${cy}`} dur={`${2.4 + i * 0.3}s`} repeatCount="indefinite" />
            </circle>
          ))}
        </svg>
        <div className="absolute grid h-[190px] w-[190px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-brand-electric bg-ink-800 text-center anim-glow" style={{ left: cx, top: cy }}>
          <div><Building size={52} className="mx-auto text-brand-electric" /><div className="mt-2 text-[22px] font-bold">Your Business</div><div className="bn text-[15px] text-txt-2">Central Data Hub</div></div>
        </div>
        {SAT.map((s, i) => (
          <div key={s.t} className="absolute w-[250px] -translate-x-1/2 -translate-y-1/2" style={{ left: pos[i][0], top: pos[i][1] }}>
          <div data-step={i < 3 ? 1 : 2} data-anim="pop" className="card flex items-center gap-3 p-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl" style={{ background: `${s.c}22`, color: s.c }}><s.i size={24} /></div>
            <div className="text-[18px] font-bold leading-tight">{s.t}</div>
          </div>
          </div>
        ))}
      </div>
      <div className="flex flex-1 flex-col justify-center gap-4">
        <div data-step="3" data-anim="right" className="bn text-[28px] font-bold leading-snug">System-গুলো একে অপরের সাথে কথা বলে 🔄</div>
        {['নতুন Order এলো (Customer Assistant)', 'Stock কমলো (Inventory)', 'Invoice তৈরি (Finance)', 'Ad Budget Adjust (Marketing)', 'Daily Report-এ যোগ (Reporting)'].map((t, i) => (
          <div key={t} data-step="4" data-anim="right" className="bn flex items-center gap-3 rounded-xl border border-white/10 bg-white/[.03] px-4 py-3 text-[20px]">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-blue/20 text-[15px] font-bold text-brand-electric">{i + 1}</span>{t}
            {i < 4 && <ArrowRight size={16} className="ml-auto text-txt-3" />}
          </div>
        ))}
        <div data-step="4" data-anim="up" className="bn mt-2 text-[20px] text-txt-2">একটি Chatbot নয় — একটি <b className="text-txt-1">Intelligent Business System</b>, মানুষের তত্ত্বাবধানে।</div>
      </div>
    </div>
  );
}
