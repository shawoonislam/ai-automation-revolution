import {
  Monitor, Globe2, BrainCircuit, Workflow, ShoppingBag, MessageSquare, Package, CreditCard, Truck, PhoneCall, Repeat,
  AlertTriangle, Moon, Bot, Database, CheckCircle2, Bell, Send, User, Clock,
} from 'lucide-react';
import type { SlideProps } from './types';
import { KineticTypography } from '../components/animations/KineticTypography';
import { ParticleBackground } from '../components/animations/ParticleBackground';
import { Phone, Bubble, StepItem, seq } from '../components/ui/Primitives';

/* ---------------- SLIDE 01 ---------------- */
function EraComputer() {
  return (
    <svg viewBox="0 0 520 380" className="h-full w-full">
      <defs><linearGradient id="scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#123058" /><stop offset="1" stopColor="#0A1630" /></linearGradient></defs>
      <rect x="60" y="20" width="400" height="260" rx="18" fill="#0F1729" stroke="#2A3B5E" strokeWidth="3" />
      <rect x="80" y="40" width="360" height="220" rx="8" fill="url(#scr)" />
      <text x="104" y="96" fill="#53B7FF" fontFamily="monospace" fontSize="22">&gt; BOOT SEQUENCE OK</text>
      <text x="104" y="132" fill="#A6B1C5" fontFamily="monospace" fontSize="18">  Memory check ...... 640K</text>
      <text x="104" y="164" fill="#A6B1C5" fontFamily="monospace" fontSize="18">  Loading desktop ...</text>
      <text x="104" y="206" fill="#28DFA0" fontFamily="monospace" fontSize="22">&gt; SYSTEM READY<tspan className="anim-blink">_</tspan></text>
      <rect x="220" y="280" width="80" height="44" fill="#16213A" />
      <rect x="150" y="322" width="220" height="16" rx="8" fill="#22314F" />
      <rect x="90" y="350" width="340" height="18" rx="6" fill="#16213A" stroke="#2A3B5E" />
    </svg>
  );
}
function EraInternet() {
  const pts = [[260, 60], [420, 140], [400, 300], [180, 330], [90, 180], [300, 190], [200, 120]];
  return (
    <svg viewBox="0 0 520 380" className="h-full w-full">
      <circle cx="260" cy="190" r="150" fill="none" stroke="#34D9E8" strokeOpacity=".35" strokeWidth="2" />
      <ellipse cx="260" cy="190" rx="70" ry="150" fill="none" stroke="#34D9E8" strokeOpacity=".25" strokeWidth="2" />
      <ellipse cx="260" cy="190" rx="150" ry="55" fill="none" stroke="#34D9E8" strokeOpacity=".25" strokeWidth="2" />
      <g className="anim-spin" style={{ transformOrigin: '260px 190px' }}>
        <ellipse cx="260" cy="190" rx="200" ry="70" fill="none" stroke="#53B7FF" strokeOpacity=".4" strokeDasharray="4 10" />
      </g>
      {pts.map(([x, y], i) => pts.slice(i + 1, i + 3).map(([x2, y2], j) => (
        <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#53B7FF" strokeOpacity=".5" strokeWidth="2" className="anim-dash" />
      )))}
      {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill="#53B7FF" style={{ filter: 'drop-shadow(0 0 8px #53B7FF)' }} />)}
    </svg>
  );
}
function EraNeural() {
  const layers = [[90, [80, 160, 240, 320]], [220, [60, 130, 200, 270, 340]], [350, [100, 190, 280]], [460, [190]]] as const;
  return (
    <svg viewBox="0 0 520 380" className="h-full w-full">
      {layers.slice(0, -1).map(([x, ys], li) => ys.map((y) => (layers[li + 1][1] as readonly number[]).map((y2, k) => (
        <line key={`${li}-${y}-${k}`} x1={x} y1={y} x2={layers[li + 1][0]} y2={y2} stroke="#9B7BFF" strokeOpacity=".35" strokeWidth="1.5" />
      ))))}
      {layers.map(([x, ys], li) => ys.map((y, i) => (
        <circle key={`${li}-${i}`} cx={x} cy={y} r={li === 3 ? 22 : 13} fill={li === 3 ? '#9B7BFF' : '#1A2440'} stroke="#9B7BFF" strokeWidth="3"
          className={li === 1 && i % 2 ? 'anim-blink' : ''} style={{ filter: 'drop-shadow(0 0 10px rgba(155,123,255,.7))' }} />
      )))}
    </svg>
  );
}
function EraWorkflow() {
  const items = [
    { i: MessageSquare, c: '#FFBD59', t: 'Message' }, { i: BrainCircuit, c: '#9B7BFF', t: 'AI' },
    { i: Database, c: '#28DFA0', t: 'Data' }, { i: Send, c: '#53B7FF', t: 'Action' },
  ];
  return (
    <div className="flex h-full items-center justify-center gap-3">
      {items.map(({ i: I, c, t }, k) => (
        <div key={t} className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-2">
            <div className="grid h-[92px] w-[92px] place-items-center rounded-2xl border-2" style={{ borderColor: c, background: `${c}1a`, color: c, boxShadow: `0 0 40px -8px ${c}` }}><I size={42} /></div>
            <span className="text-[18px] font-semibold text-txt-2">{t}</span>
          </div>
          {k < items.length - 1 && <svg width="64" height="20" className="-mt-8"><line x1="0" y1="10" x2="64" y2="10" stroke="#53B7FF" strokeWidth="3" className="anim-dash" /></svg>}
        </div>
      ))}
    </div>
  );
}

export function Slide01({ step, reduced }: SlideProps) {
  const eras = [
    { y: '1990s', t: 'Computer', i: Monitor, c: '#53B7FF' },
    { y: '2000s', t: 'Internet', i: Globe2, c: '#34D9E8' },
    { y: '2020s', t: 'Artificial Intelligence', i: BrainCircuit, c: '#9B7BFF' },
    { y: 'NOW', t: 'Intelligent Workflow', i: Workflow, c: '#28DFA0' },
  ];
  return (
    <div className="absolute inset-0">
      <ParticleBackground reduced={reduced} />
      <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 45%, rgba(57,139,255,.14), transparent 60%)' }} />
      <div className="absolute left-0 right-0 top-[70px] flex flex-col items-center px-32 text-center">
        <span className="chip">AI AUTOMATION REVOLUTION · Interactive Workshop</span>
        <KineticTypography text="একটা সময় Computer ব্যবহার করতে জানা ছিল Skill। তারপর Internet। এখন AI-কে দিয়ে কাজ করাতে জানেন তো?"
          highlight={['AI-কে']} reduced={reduced} delay={0.2}
          className="bn mt-7 max-w-[1500px] text-[52px] font-bold leading-[1.3]" />
      </div>

      {/* Era scene — each era replaces the previous one */}
      <div className="absolute left-1/2 top-[330px] h-[440px] w-[640px] -translate-x-1/2">
        <div data-step="1" data-until="1" data-anim="zoom" className="absolute inset-0"><EraComputer /></div>
        <div data-step="2" data-until="2" data-anim="zoom" className="absolute inset-0"><EraInternet /></div>
        <div data-step="3" data-until="3" data-anim="zoom" className="absolute inset-0"><EraNeural /></div>
        <div data-step="4" data-until="4" data-anim="zoom" className="absolute inset-0"><EraWorkflow /></div>
      </div>

      {/* Timeline */}
      <div className="absolute bottom-[80px] left-[200px] right-[200px]">
        <div data-step="1" data-anim="fade" className="absolute left-0 right-0 top-[38px] h-[2px] bg-gradient-to-r from-brand-electric via-brand-purple to-ok opacity-40" />
        <div className="relative flex justify-between">
          {eras.map((e, i) => {
            const on = step === i + 1;
            return (
              <div key={e.y} data-step={i + 1} data-anim="up" className="flex w-[260px] flex-col items-center text-center">
                <div className="grid h-[78px] w-[78px] place-items-center rounded-full border-2 bg-ink-900 transition-all duration-500"
                  style={{ borderColor: e.c, color: e.c, boxShadow: on ? `0 0 40px ${e.c}` : 'none', transform: on ? 'scale(1.12)' : 'scale(1)' }}>
                  <e.i size={34} />
                </div>
                <div className="mt-3 text-[16px] font-bold tracking-[.2em]" style={{ color: e.c }}>{e.y}</div>
                <div className="text-[22px] font-semibold">{e.t}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Final headline */}
      <div data-step="5" data-anim="fade" className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-ink-900/85 backdrop-blur-sm">
        <div data-step="5" data-anim="blur" className="text-center">
          <div className="text-[150px] font-extrabold leading-[0.95] tracking-[-0.04em]">THE FUTURE</div>
          <div className="grad-text text-[150px] font-extrabold leading-[1.05] tracking-[-0.04em]">DOESN'T WAIT.</div>
          <p className="bn mt-10 text-[34px] text-txt-2">আজকের Workshop: AI Automation দিয়ে বাস্তব সমস্যার সমাধান</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 02 ---------------- */
const TASKS = [
  { i: MessageSquare, t: 'Customer Message-এর উত্তর', d: 'Inbox-এ ৪৭টি Unread', c: '#53B7FF' },
  { i: ShoppingBag, t: 'Order তথ্য Copy-Paste', d: 'Excel-এ হাতে লেখা', c: '#9B7BFF' },
  { i: Package, t: 'Inventory চেক', d: 'Stock আছে কিনা মনে নেই', c: '#34D9E8' },
  { i: CreditCard, t: 'Payment Verification', d: 'Transaction ID মিলানো', c: '#FFBD59' },
  { i: Truck, t: 'Delivery Update', d: 'Courier-কে ফোন', c: '#28DFA0' },
  { i: PhoneCall, t: 'Follow-up', d: '“আমার Order কোথায়?”', c: '#FF5D70' },
];
const NOISE = [
  { t: '🔔 নতুন Message (12)', x: 560, y: 170, r: -4 }, { t: '⚠️ Payment মেলেনি', x: 1380, y: 175, r: 3 },
  { t: '📦 Stock শেষ?', x: 960, y: 140, r: -3 }, { t: '😠 “এত দেরি কেন?”', x: 1380, y: 440, r: 4 },
  { t: '📞 Missed call ×5', x: 960, y: 520, r: -2 }, { t: '⏰ 11:47 PM', x: 560, y: 430, r: 3 },
];

export function Slide02({ step }: SlideProps) {
  const stress = [10, 25, 55, 80, 100][step] ?? 10;
  return (
    <div className="relative h-full">
      {/* owner */}
      <div className="card absolute left-0 top-[20px] flex h-[680px] w-[440px] flex-col items-center p-8">
        <svg viewBox="0 0 300 300" className="h-[300px] w-[300px]">
          <circle cx="150" cy="95" r="48" fill="#22314F" />
          <path d="M70 270 Q70 170 150 165 Q230 170 230 270 Z" fill="#22314F" />
          <rect x="30" y="230" width="240" height="14" rx="4" fill="#2A3B5E" />
          <rect x="95" y="190" width="110" height="44" rx="6" fill="#16213A" stroke="#398BFF" />
          <circle cx="133" cy="92" r="5" fill="#A6B1C5" /><circle cx="167" cy="92" r="5" fill="#A6B1C5" />
          <path d="M132 122 Q150 112 168 122" stroke="#A6B1C5" strokeWidth="4" fill="none" />
          {step >= 3 && <g stroke="#FF5D70" strokeWidth="5" strokeLinecap="round" className="anim-blink">
            <line x1="80" y1="40" x2="95" y2="58" /><line x1="220" y1="40" x2="205" y2="58" /><line x1="150" y1="18" x2="150" y2="38" /></g>}
        </svg>
        <div className="bn mt-2 text-[26px] font-bold">Business Owner</div>
        <div className="bn text-[18px] text-txt-2">একা সব সামলাচ্ছেন</div>
        <div className="mt-8 w-full">
          <div className="mb-2 flex justify-between text-[17px]"><span className="bn text-txt-2">Stress Level</span>
            <span className="font-bold" style={{ color: stress > 60 ? '#FF5D70' : '#FFBD59' }}>{stress}%</span></div>
          <div className="h-4 overflow-hidden rounded-full bg-white/5">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${stress}%`, background: stress > 60 ? '#FF5D70' : '#FFBD59' }} />
          </div>
          <div className="bn mt-6 flex items-center gap-2 text-[18px] text-txt-2"><Clock size={20} /> দিনে ৬–৮ ঘণ্টা শুধু Manual কাজ</div>
        </div>
      </div>

      {/* order */}
      <div data-step="1" data-anim="pop" className="absolute left-[925px] top-[290px] w-[290px]">
        <div className="card card-glow p-6">
          <div className="flex items-center gap-3"><ShoppingBag className="text-warn" size={30} /><span className="text-[23px] font-bold">New Order #1042</span></div>
          <div className="bn mt-3 text-[19px] text-txt-2">“২টা Panjabi, Size L, Cash on Delivery”</div>
        </div>
      </div>
      <svg className="pointer-events-none absolute left-0 top-0 h-full w-full overflow-visible">
        {TASKS.map((t, i) => {
          const left = i % 2 === 0, row = Math.floor(i / 2);
          const y2 = 90 + row * 260;
          const d = left ? `M 925 365 C 890 365, 895 ${y2}, 860 ${y2}` : `M 1215 365 C 1250 365, 1265 ${y2}, 1300 ${y2}`;
          return <path key={i} data-step={i < 3 ? 2 : 3} data-anim="draw" d={d} stroke={t.c} strokeOpacity=".7" strokeWidth="3" fill="none" />;
        })}
      </svg>
      {TASKS.map((t, i) => {
        const left = i % 2 === 0, row = Math.floor(i / 2);
        return (
          <div key={t.t} data-step={i < 3 ? 2 : 3} data-anim="pop" className="card absolute flex w-[380px] items-center gap-4 p-5"
            style={{ left: left ? 480 : 1300, top: 40 + row * 260 }}>
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl" style={{ background: `${t.c}22`, color: t.c }}><t.i size={28} /></div>
            <div>
              <div className="bn text-[21px] font-semibold leading-tight">{t.t}</div>
              <div className="bn mt-1 text-[17px] text-txt-2">{t.d}</div>
            </div>
            <span className="absolute -right-2 -top-2 grid h-8 w-8 place-items-center rounded-full bg-bad text-[15px] font-bold">{i + 1}</span>
          </div>
        );
      })}
      {NOISE.map((n, i) => (
        <div key={i} data-step="4" data-anim="pop" className="bn absolute z-10 rounded-xl border border-bad/40 bg-[#2A1220]/95 px-4 py-2 text-[19px] font-semibold text-[#FFC2CA] shadow-xl"
          style={{ left: n.x, top: n.y, transform: `rotate(${n.r}deg)` }}>{n.t}</div>
      ))}
      <div data-step="4" data-anim="up" className="bn absolute bottom-0 left-[480px] right-0 flex items-center gap-3 rounded-2xl border border-bad/40 bg-bad/10 px-6 py-4 text-[24px] font-semibold">
        <AlertTriangle className="text-bad" size={30} /> ১টি Order = ৬টি Manual কাজ। দিনে ৫০টি Order = ৩০০টি কাজ!
      </div>
    </div>
  );
}

/* ---------------- SLIDE 03 ---------------- */
const FLOW3 = [
  { i: MessageSquare, t: 'Customer Message পাঠালেন', d: '“Blue Panjabi, L size আছে?”' },
  { i: Bot, t: 'AI সঙ্গে সঙ্গে উত্তর দিল', d: '২ সেকেন্ডে, রাত ২টায়ও' },
  { i: Database, t: 'Product তথ্য খুঁজে আনল', d: 'Price, Size, Stock' },
  { i: ShoppingBag, t: 'Order Process হলো', d: 'Name, Address, Phone নেওয়া হলো' },
  { i: Package, t: 'Inventory Update', d: 'Stock: 12 → 11' },
  { i: Truck, t: 'Delivery Team-কে জানানো হলো', d: 'Pickup request তৈরি' },
  { i: Bell, t: 'Customer Update পেলেন', d: '“আপনার Order নিশ্চিত হয়েছে ✓”' },
];

export function Slide03({ step }: SlideProps) {
  return (
    <div className="relative flex h-full gap-10">
      <div className="flex w-[430px] shrink-0 flex-col gap-6">
        <div className="card relative overflow-hidden p-7">
          <div className="absolute right-6 top-6 text-brand-electric anim-float"><Moon size={56} /></div>
          <div className="text-[64px] font-extrabold tracking-tight">02:14 <span className="text-[30px] text-txt-2">AM</span></div>
          <div className="bn mt-1 text-[21px] text-txt-2">Owner ঘুমাচ্ছেন 😴</div>
          <div className="bn mt-5 text-[19px] text-txt-1">কিন্তু System কাজ করছে —</div>
          <div className="mt-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-xl bg-ok/10 p-3"><div className="text-[34px] font-bold text-ok">{Math.min(step, 7)}/7</div><div className="bn text-[15px] text-txt-2">ধাপ সম্পন্ন</div></div>
            <div className="rounded-xl bg-brand-blue/10 p-3"><div className="text-[34px] font-bold text-brand-electric">0</div><div className="bn text-[15px] text-txt-2">Manual কাজ</div></div>
          </div>
        </div>
        <Phone title="Dhaka Fashion House" subtitle="AI Assistant · online" className="h-[390px]" icon={Bot}>
          {step >= 1 && <Bubble side="right" className="msg-in">Blue Panjabi, L size আছে? দাম কত?</Bubble>}
          {step >= 2 && <Bubble tone="ai" className="msg-in">জি আছে! দাম ৳১,৪৫০। Order করতে চাইলে নাম ও ঠিকানা দিন 🙂</Bubble>}
          {step >= 4 && <Bubble side="right" className="msg-in">Rakib, Uttara 7, 01•••••••15</Bubble>}
          {step >= 7 && <Bubble tone="system" className="msg-in">✓ Order #1043 নিশ্চিত — কাল Delivery</Bubble>}
        </Phone>
      </div>
      <div className="grid flex-1 grid-cols-1 content-start gap-3">
        {FLOW3.map((f, i) => (
          <div key={f.t} data-step={i + 1} data-anim="right">
            <StepItem n={i + 1} title={f.t} desc={f.d} icon={f.i} state={seq(step, i + 1)} color={i % 2 ? '#34D9E8' : '#53B7FF'} compact />
          </div>
        ))}
      </div>
      <div data-step="7" data-anim="pop" className="absolute bottom-0 right-0 flex items-center gap-3 rounded-2xl border border-ok/40 bg-ok/10 px-6 py-3 text-[22px] font-semibold">
        <CheckCircle2 className="text-ok" size={28} /><span className="bn">Chaos → Calm: একই Business, এখন Organized</span>
      </div>
      <div className="hidden"><User /><Repeat /></div>
    </div>
  );
}
