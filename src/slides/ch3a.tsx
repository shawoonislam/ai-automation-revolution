import {
  Bot, Search, Shirt, CheckCircle2, ClipboardList, Package, Link2, Truck, Brain, MapPin, CalendarCheck, BellRing, UserRound,
  Home, FileText, ScanText, Sparkles, Scale, Users, CalendarClock, Save, ShieldCheck, Star,
} from 'lucide-react';
import type { SlideProps } from './types';
import { Phone, Bubble, Pill, StepItem, seq } from '../components/ui/Primitives';
import { properties, fmtTaka } from '../data/propertyData';

/* ---------------- SLIDE 08 — E-commerce ---------------- */
const SHIRTS = [
  { n: 'Oxford Blue Shirt', p: 1850, c: '#53B7FF', r: 4.7 },
  { n: 'Linen White Shirt', p: 1690, c: '#E8EEF9', r: 4.5 },
  { n: 'Check Casual Shirt', p: 1450, c: '#9B7BFF', r: 4.4 },
];
const STEPS8 = [
  { i: Brain, t: 'AI Budget বুঝল', d: 'category: Shirt · budget ≤ ৳২,০০০' },
  { i: Search, t: 'Product Database Search', d: '৩৮৪টি Product থেকে Filter' },
  { i: Shirt, t: 'Product Recommendation', d: 'Rating ও Budget অনুযায়ী ৩টি' },
  { i: CheckCircle2, t: 'Customer Confirm করলেন', d: 'Oxford Blue, Size L' },
  { i: ClipboardList, t: 'Order তথ্য সংগ্রহ', d: 'নাম, ঠিকানা, ফোন' },
  { i: Package, t: 'Inventory Check', d: 'Size L Stock: 12 → 11' },
  { i: Link2, t: 'Payment Link তৈরি', d: 'Secure Link · ৳১,৮৫০ (demo)' },
  { i: Truck, t: 'Delivery Team Notified', d: 'Pickup: কাল সকাল ১০টা' },
];

export function Slide08({ step }: SlideProps) {
  const show = (a: number, b = 99) => step >= a && step <= b;
  return (
    <div className="flex h-full gap-8">
      <Phone title="StyleHub BD" subtitle="AI Shopping Assistant" icon={Bot} className="h-full w-[470px] shrink-0 [&_.flex-1]:justify-end" accent="#53B7FF">
        {show(0) && <Bubble side="right" className="msg-in">আমার জন্য ২০০০ টাকার মধ্যে একটা ভালো Shirt দেখান।</Bubble>}
        {show(1, 1) && <div className="msg-in self-start"><Pill color="#9B7BFF">🧠 Budget: ≤ ৳2000 · Category: Shirt</Pill></div>}
        {show(2, 2) && <div className="msg-in shimmer h-16 w-[80%] self-start rounded-2xl bg-white/5" />}
        {show(3, 5) && (
          <div className="msg-in flex flex-col gap-2 self-start">
            <div className="bn rounded-2xl rounded-bl-md border border-brand-electric/30 bg-brand-blue/20 px-4 py-2 text-[17px]">আপনার বাজেটে সেরা ৩টি 👇</div>
            {SHIRTS.map((s, i) => (
              <div key={s.n} className={`flex items-center gap-3 rounded-xl border p-2 ${step >= 4 && i === 0 ? 'border-ok bg-ok/10' : 'border-white/10 bg-white/[.04]'}`}>
                <div className="grid h-11 w-11 place-items-center rounded-lg" style={{ background: `${s.c}22`, color: s.c }}><Shirt size={24} /></div>
                <div className="flex-1 text-[15px] font-semibold">{i + 1}. {s.n}</div>
                <div className="text-[15px] font-bold text-warn">৳{s.p}</div>
              </div>
            ))}
          </div>
        )}
        {show(4, 6) && <Bubble side="right" className="msg-in">১ নম্বরটা নেবো, Size L 👍</Bubble>}
        {show(5, 7) && <Bubble tone="ai" className="msg-in">দারুণ! নাম, ঠিকানা আর ফোন নম্বর দিন।</Bubble>}
        {show(5, 8) && <Bubble side="right" className="msg-in">Tanvir, Mirpur 10, 01•••••••88</Bubble>}
        {show(6) && <Bubble tone="ai" className="msg-in">✓ Size L Stock-এ আছে।</Bubble>}
        {show(7) && (
          <div className="msg-in self-start rounded-2xl border border-brand-electric/30 bg-brand-blue/15 p-3">
            <div className="bn text-[16px]">মোট: ৳১,৮৫০ (+ ডেলিভারি)</div>
            <div className="mt-2 rounded-lg bg-brand-blue px-4 py-2 text-center text-[16px] font-bold">Pay Securely → (demo)</div>
          </div>
        )}
        {show(8) && <Bubble tone="system" className="msg-in">🚚 Order #SH-2291 Confirmed · কাল Pickup</Bubble>}
      </Phone>
      <div className="flex flex-1 flex-col">
        <div className="grid flex-1 grid-cols-2 content-start gap-3">
          {STEPS8.map((s, i) => (
            <div key={s.t} data-step={i + 1} data-anim="up">
              <StepItem n={i + 1} icon={s.i} title={s.t} desc={s.d} state={seq(step, i + 1)} compact color={i < 3 ? '#9B7BFF' : '#53B7FF'} />
            </div>
          ))}
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {[{ v: '২৪/৭', l: 'সবসময় উত্তর' }, { v: '৮ → ০', l: 'Manual ধাপ' }, { v: 'Human', l: 'জটিল ক্ষেত্রে Team-এ Handover' }].map((k) => (
            <div key={k.l} data-step="8" data-anim="pop" className="card p-4 text-center">
              <div className="text-[34px] font-extrabold grad-text">{k.v}</div>
              <div className="bn text-[17px] text-txt-2">{k.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 09 — Real Estate ---------------- */
const AREAS = [
  { n: 'Uttara', x: 470, y: 70, w: 200, h: 120 },
  { n: 'Mirpur', x: 210, y: 220, w: 210, h: 140 },
  { n: 'Gulshan', x: 520, y: 250, w: 180, h: 120 },
  { n: 'Dhanmondi', x: 260, y: 420, w: 200, h: 120 },
  { n: 'Motijheel', x: 560, y: 430, w: 170, h: 110 },
];
const PINS: Record<string, [number, number]> = { 'Green Villa': [320, 495], 'Lake View': [540, 150], 'City Heights': [270, 300] };
const STEPS9 = [
  { i: BellRing, t: 'নতুন Lead এলো' }, { i: Brain, t: 'AI তথ্য বের করল' }, { i: Search, t: 'Database Search' },
  { i: Home, t: 'Matching Property' }, { i: CheckCircle2, t: 'Customer Select করলেন' }, { i: CalendarCheck, t: 'Appointment Scheduled' }, { i: UserRound, t: 'Sales Agent Notified' },
];

export function Slide09({ step }: SlideProps) {
  return (
    <div className="flex h-full gap-7">
      <div className="card relative w-[820px] shrink-0 overflow-hidden p-4">
        <div className="absolute left-6 top-5 z-10 text-[15px] font-bold uppercase tracking-[.2em] text-txt-3">Dhaka · stylized map</div>
        <svg viewBox="0 0 820 620" className="h-full w-full">
          <path d="M120 580 C 200 520, 160 420, 220 360 S 170 160, 300 80 S 520 20, 720 60" stroke="#1D3A66" strokeWidth="26" fill="none" opacity=".55" />
          <path d="M60 600 C 300 560, 600 600, 800 520" stroke="#1D3A66" strokeWidth="34" fill="none" opacity=".5" />
          {AREAS.map((a) => {
            const match = step >= 3 && a.n === 'Dhanmondi';
            return (
              <g key={a.n}>
                <rect x={a.x} y={a.y} width={a.w} height={a.h} rx="22" fill={match ? 'rgba(40,223,160,.14)' : 'rgba(83,183,255,.06)'} stroke={match ? '#28DFA0' : '#2A3B5E'} strokeWidth="2" style={{ transition: 'all .5s' }} />
                <text x={a.x + 16} y={a.y + 32} fill="#A6B1C5" fontSize="20" fontWeight="600">{a.n}</text>
              </g>
            );
          })}
          {properties.map((p) => {
            const [x, y] = PINS[p.name];
            const inBudget = p.price <= 8000000;
            const best = p.name === 'Green Villa';
            return (
              <g key={p.id} data-step={3} data-anim="pop">
                {step >= 4 && best && <circle cx={x} cy={y} r="30" fill="none" stroke="#28DFA0" strokeWidth="3" className="anim-pulse-ring" style={{ transformOrigin: `${x}px ${y}px` }} />}
                <circle cx={x} cy={y} r="16" fill={step >= 4 ? (best ? '#28DFA0' : inBudget ? '#53B7FF' : '#4A5570') : '#53B7FF'} stroke="#080B14" strokeWidth="4" />
                <rect x={x + 22} y={y - 18} width="170" height="36" rx="10" fill="#0D1322" stroke={best && step >= 4 ? '#28DFA0' : '#2A3B5E'} opacity={step >= 4 && !inBudget ? 0.4 : 1} />
                <text x={x + 34} y={y + 6} fill="#F7F9FF" fontSize="16" fontWeight="600" opacity={step >= 4 && !inBudget ? 0.4 : 1}>{p.name} · {fmtTaka(p.price)}</text>
              </g>
            );
          })}
        </svg>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div data-step="1" data-anim="down" className="card flex items-start gap-4 p-5">
          <BellRing size={26} className="mt-1 shrink-0 text-warn" />
          <div><div className="text-[15px] font-bold uppercase tracking-wider text-warn">New Lead · Website Form</div>
          <p className="bn mt-1 text-[20px] leading-snug">“৮০ লাখ টাকার মধ্যে Dhanmondi-তে একটি 3-bed Flat খুঁজছি।” — Rahim</p></div>
        </div>
        <div data-step="2" data-anim="up" className="card p-5">
          <div className="mb-3 flex items-center gap-2 text-[16px] font-bold uppercase tracking-wider text-brand-purple"><Brain size={18} /> AI extracted</div>
          <div className="flex flex-wrap gap-2.5">
            <Pill color="#FFBD59">💰 Budget: ৮০ লাখ</Pill><Pill color="#53B7FF">📍 Dhanmondi</Pill><Pill color="#34D9E8">🏠 Apartment · 3 bed</Pill><Pill color="#28DFA0">Intent: Buy</Pill>
          </div>
        </div>
        <div data-step="4" data-anim="up" className="card p-5">
          <div className="mb-3 text-[16px] font-bold uppercase tracking-wider text-ok">Matching properties</div>
          {properties.filter((p) => p.price <= 8000000).map((p) => (
            <div key={p.id} className={`mb-2 flex items-center gap-3 rounded-xl border p-3 ${step >= 5 && p.name === 'Green Villa' ? 'border-ok bg-ok/10' : 'border-white/10'}`}>
              <Home size={22} className="text-brand-electric" />
              <span className="flex-1 text-[19px] font-semibold">{p.name}</span>
              <span className="text-[17px] text-txt-2">{p.location}</span>
              <span className="w-[110px] text-right text-[18px] font-bold text-warn">৳{fmtTaka(p.price)}</span>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div data-step="6" data-anim="pop" className="card p-5">
            <CalendarCheck className="text-brand-electric" size={30} />
            <div className="mt-2 text-[21px] font-bold">Site Visit Booked</div>
            <div className="bn text-[17px] text-txt-2">শনিবার, সকাল ১১টা · Green Villa</div>
          </div>
          <div data-step="7" data-anim="pop" className="card p-5">
            <UserRound className="text-ok" size={30} />
            <div className="mt-2 text-[21px] font-bold">Agent: Karim</div>
            <div className="bn text-[17px] text-txt-2">Lead Summary + Phone পেয়েছেন</div>
          </div>
        </div>
        <div className="mt-auto flex flex-wrap gap-2">
          {STEPS9.map((s, i) => (
            <span key={s.t} className={`bn flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[15px] font-semibold transition-all ${
              step === i + 1 ? 'bg-brand-blue text-white' : step > i + 1 ? 'bg-ok/15 text-ok' : 'bg-white/5 text-txt-3'}`}>
              <s.i size={15} /> {i + 1}. {s.t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 10 — Recruitment ---------------- */
const CANDS = [
  { n: 'Ayesha Rahman', s: 92, sk: ['React', 'TypeScript', 'API'], st: 'Strong match' },
  { n: 'Fahim Hasan', s: 84, sk: ['React', 'Node.js'], st: 'Good match' },
  { n: 'Sadia Islam', s: 71, sk: ['JavaScript', 'CSS'], st: 'Partial match' },
  { n: 'Rafi Ahmed', s: 48, sk: ['PHP', 'WordPress'], st: 'Low match' },
];
const STEPS10 = [
  { i: FileText, t: 'Resume জমা' }, { i: ScanText, t: 'Text Extract' }, { i: Sparkles, t: 'Skill Identify' },
  { i: Scale, t: 'Requirement Match' }, { i: Users, t: 'HR Review-এর জন্য সাজানো' }, { i: CalendarClock, t: 'Interview Slot' }, { i: Save, t: 'তথ্য Save' },
];

export function Slide10({ step }: SlideProps) {
  return (
    <div className="flex h-full gap-7">
      <div className="flex w-[430px] shrink-0 flex-col gap-4">
        <div data-step="1" data-anim="left" className="card relative overflow-hidden p-5">
          <div className="flex items-center gap-3"><FileText className="text-brand-electric" size={28} /><span className="text-[20px] font-bold">Ayesha_Rahman_CV.pdf</span></div>
          <div className="mt-4 space-y-2">
            {[90, 70, 84, 60, 76, 52].map((w, i) => <div key={i} className="h-3 rounded bg-white/10" style={{ width: `${w}%` }} />)}
          </div>
          {step === 2 && <div className="absolute left-0 right-0 top-0 h-1 bg-brand-cyan shadow-[0_0_20px_#34D9E8]" style={{ animation: 'float-y 1s ease-in-out infinite', top: '55%' }} />}
          <div data-step="2" data-anim="fade" className="mt-4 rounded-lg bg-ink-900 p-3 font-mono text-[14px] leading-relaxed text-txt-2">
            “Frontend developer, 3 years React &amp; TypeScript, built REST API integrations…”
          </div>
        </div>
        <div data-step="3" data-anim="up" className="card p-5">
          <div className="mb-3 text-[15px] font-bold uppercase tracking-wider text-brand-purple">Skills identified</div>
          <div className="flex flex-wrap gap-2">{['React', 'TypeScript', 'REST API', 'Git', '3 yrs exp'].map((s) => <Pill key={s} color="#9B7BFF">{s}</Pill>)}</div>
        </div>
        <div data-step="4" data-anim="up" className="card p-5">
          <div className="mb-3 text-[15px] font-bold uppercase tracking-wider text-warn">Job: Frontend Developer</div>
          <div className="flex flex-wrap gap-2">{['React ✓', 'TypeScript ✓', 'API ✓', 'Testing ~'].map((s) => <Pill key={s} color={s.includes('~') ? '#FFBD59' : '#28DFA0'}>{s}</Pill>)}</div>
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div data-step="5" data-anim="up" className="card flex-1 p-6">
          <div className="flex items-center justify-between">
            <div className="text-[22px] font-bold">HR Dashboard · Frontend Developer</div>
            <Pill color="#53B7FF">500 CV → সাজানো তালিকা</Pill>
          </div>
          <div className="mt-4 grid grid-cols-[1fr_130px_1.3fr_160px] gap-x-4 border-b border-white/10 pb-2 text-[14px] font-bold uppercase tracking-wider text-txt-3">
            <span>Candidate</span><span>AI Match</span><span>Skills</span><span>HR Decision</span>
          </div>
          {CANDS.map((c) => (
            <div key={c.n} className="grid grid-cols-[1fr_130px_1.3fr_160px] items-center gap-x-4 border-b border-white/5 py-3">
              <span className="text-[19px] font-semibold">{c.n}</span>
              <span className="flex items-center gap-2"><span className="h-2.5 w-16 rounded-full bg-white/10"><span className="block h-full rounded-full" style={{ width: `${c.s}%`, background: c.s > 80 ? '#28DFA0' : c.s > 60 ? '#FFBD59' : '#FF5D70' }} /></span><b className="text-[17px]">{c.s}</b></span>
              <span className="flex flex-wrap gap-1">{c.sk.map((s) => <span key={s} className="rounded bg-white/5 px-2 py-0.5 text-[13px] text-txt-2">{s}</span>)}</span>
              <span className={`rounded-lg px-3 py-1 text-center text-[14px] font-semibold ${step >= 6 && c.s > 80 ? 'bg-ok/15 text-ok' : 'bg-white/5 text-txt-2'}`}>{step >= 6 && c.s > 80 ? 'Invite ✓' : 'Pending review'}</span>
            </div>
          ))}
          <div className="bn mt-4 flex items-center gap-3 rounded-xl border border-warn/40 bg-warn/10 px-4 py-3 text-[19px]">
            <ShieldCheck className="shrink-0 text-warn" /> AI শুধু Screening-এ সাহায্য করে — চূড়ান্ত Hiring সিদ্ধান্ত নেন HR। Bias পরীক্ষা ও মানুষের Review জরুরি।
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div data-step="6" data-anim="pop" className="card flex items-center gap-4 p-4">
            <CalendarClock className="text-brand-electric" size={34} />
            <div><div className="text-[19px] font-bold">Interview Slots Offered</div><div className="bn text-[16px] text-txt-2">মঙ্গল ১১:০০ · বুধ ৩:০০ — Candidate নিজে বেছে নেবেন</div></div>
          </div>
          <div data-step="7" data-anim="pop" className="card flex items-center gap-4 p-4">
            <Save className="text-ok" size={34} />
            <div><div className="text-[19px] font-bold">Saved to ATS / Sheet</div><div className="bn text-[16px] text-txt-2">Score, Skills, Status — এক জায়গায়</div></div>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {STEPS10.map((s, i) => (
            <span key={s.t} className={`bn flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[15px] font-semibold ${step === i + 1 ? 'bg-brand-blue text-white' : step > i + 1 ? 'bg-ok/15 text-ok' : 'bg-white/5 text-txt-3'}`}>
              <s.i size={15} /> {i + 1}. {s.t}
            </span>
          ))}
        </div>
      </div>
      <span className="hidden"><Star /></span>
    </div>
  );
}
