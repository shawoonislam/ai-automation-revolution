import { useState } from 'react';
import {
  Clock, Files, Repeat, TrendingDown, BrainCircuit, Workflow, Zap, Rocket, UtensilsCrossed, Building2, ShoppingCart, GraduationCap,
  Eye, HelpCircle, Users2, Lightbulb, ArrowRight, Plus, RotateCcw, Timer, Trophy,
} from 'lucide-react';
import type { SlideProps } from './types';
import { KineticTypography } from '../components/animations/KineticTypography';
import { ParticleBackground } from '../components/animations/ParticleBackground';

/* ---------------- SLIDE 30 ---------------- */
export function Slide30({ step, reduced }: SlideProps) {
  const left = [{ i: Repeat, t: 'Manual repetitive work' }, { i: Clock, t: 'Time-consuming processes' }, { i: Files, t: 'Repeated tasks' }, { i: TrendingDown, t: 'Limited efficiency' }];
  const right = [{ i: BrainCircuit, t: 'Intelligent systems' }, { i: Zap, t: 'AI-assisted processes' }, { i: Workflow, t: 'Automated workflows' }, { i: Rocket, t: 'New opportunities' }];
  const dark = step >= 3;
  return (
    <div className="absolute inset-0">
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#14161C,#0B0D12)', filter: 'grayscale(1)' }}>
          <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'repeating-linear-gradient(45deg, rgba(255,255,255,.03) 0 2px, transparent 2px 14px)' }} />
        </div>
        <div className="relative overflow-hidden" style={{ background: 'radial-gradient(ellipse at 70% 50%, rgba(57,139,255,.25), #080B14 70%)' }}>
          <ParticleBackground reduced={reduced} density={30} />
        </div>
      </div>
      <div className="absolute left-1/2 top-0 h-full w-[2px] bg-gradient-to-b from-transparent via-white/30 to-transparent" />
      <div className="absolute left-0 right-0 top-[64px] text-center">
        <KineticTypography text="আপনার সামনে এখন দুটি রাস্তা।" reduced={reduced} className="bn text-[64px] font-bold" />
      </div>
      <div className="absolute left-[120px] top-[340px] w-[680px]">
        <div data-step="1" data-until="2" data-anim="left" className="mb-6 text-[22px] font-bold text-txt-3"><span className="uppercase tracking-[.25em]">Path A</span> · <span className="bn">অপেক্ষা</span></div>
        {left.map((l, k) => (
          <div key={l.t} data-step="1" data-until="2" data-anim="left" className="mb-5 flex items-center gap-4 text-[38px] font-semibold text-[#8C94A3]"><l.i size={36} />{l.t}</div>
        ))}
      </div>
      <div className="absolute right-[120px] top-[340px] w-[680px] text-right">
        <div data-step="2" data-until="2" data-anim="right" className="mb-6 text-[22px] font-bold text-brand-cyan"><span className="uppercase tracking-[.25em]">Path B</span> · <span className="bn">তৈরি করা</span></div>
        {right.map((l) => (
          <div key={l.t} data-step="2" data-until="2" data-anim="right" className="mb-5 flex items-center justify-end gap-4 text-[38px] font-semibold">{l.t}<l.i size={36} className="text-brand-electric" /></div>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[#04060B] transition-opacity duration-1000" style={{ opacity: dark ? 0.92 : 0 }} />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 text-center">
        <div data-step="3" data-until="5" data-anim="blur" className="text-[64px] font-bold">AI is not just a tool.</div>
        <div data-step="4" data-until="5" data-anim="blur" className="text-[64px] font-bold">Automation is not just a trend.</div>
        <div data-step="5" data-until="5" data-anim="blur" className="grad-text text-[76px] font-extrabold">It's a new way of working.</div>
      </div>
      <div data-step="6" data-anim="zoom" className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="absolute h-[700px] w-[700px] rounded-full opacity-30 blur-[120px]" style={{ background: 'radial-gradient(circle,#53B7FF,#9B7BFF)' }} />
        <div className="relative text-[110px] font-extrabold leading-[1] tracking-[-0.03em]">DON'T JUST USE AI.</div>
        <div className="grad-text relative mt-4 text-[110px] font-extrabold leading-[1.05] tracking-[-0.03em]">BUILD THE FUTURE WITH AI.</div>
        <div className="bn relative mt-12 text-[30px] text-txt-2">ধন্যবাদ 🙏 · আজ থেকেই প্রথম Workflow-টি তৈরি শুরু করুন</div>
      </div>
    </div>
  );
}

/* ---------------- BONUS — Automation Opportunity Game ---------------- */
const GAME = [
  {
    i: UtensilsCrossed, c: '#FF5D70', t: 'Restaurant', s: 'Spice Garden, Dhanmondi',
    p: ['দিনে ৫০টি Table Booking — সব ফোনে', 'একই Menu প্রশ্ন বারবার', 'Order নিতে গিয়ে ভুল হয়'],
    sol: ['AI Booking Assistant (Messenger/WhatsApp)', 'Menu FAQ Bot + আজকের Special', 'Order → Kitchen Display + Reminder'],
    flow: ['Message', 'AI বোঝে', 'Table Sheet', 'Confirm'],
  },
  {
    i: Building2, c: '#34D9E8', t: 'Real Estate', s: 'Skyline Properties',
    p: ['দিনে ১০০টি Lead', 'Follow-up করার মতো যথেষ্ট লোক নেই', 'ভালো Lead হারিয়ে যায়'],
    sol: ['AI Lead Qualification (Budget, Location)', 'Property Matching + Visit Booking', 'Agent-কে Hot Lead Alert'],
    flow: ['Lead Form', 'AI Score', 'Property DB', 'Calendar'],
  },
  {
    i: ShoppingCart, c: '#53B7FF', t: 'E-commerce', s: 'Nakshi Crafts Online',
    p: ['Order, Inventory হাতে Update', 'Payment Verification Manual', 'Delivery Status-এর জন্য Call'],
    sol: ['Order → Sheet/Inventory Sync', 'Payment Confirmation Check (Human Review সহ)', 'Courier Booking + Auto Tracking Message'],
    flow: ['New Order', 'Stock Update', 'Courier', 'Customer SMS'],
  },
  {
    i: GraduationCap, c: '#FFBD59', t: 'Educational Institute', s: 'Bright Future Coaching',
    p: ['Admission ও Course Inquiry হাতে', 'Fee Payment ট্র্যাক করা কঠিন', 'Class Reminder ভুলে যাওয়া'],
    sol: ['Course Inquiry Bot', 'Admission Form → Payment Status → Enroll', 'Automatic Class Reminder'],
    flow: ['Inquiry', 'AI উত্তর', 'Admission', 'Reminder'],
  },
];

type Phase = 'business' | 'problem' | 'ask' | 'solution' | 'workflow';
const PHASES: Phase[] = ['business', 'problem', 'ask', 'solution', 'workflow'];

export function SlideBonus({ step }: SlideProps) {
  const [pick, setPick] = useState<number | null>(null);
  const [phase, setPhase] = useState<Phase>('business');
  const [ideas, setIdeas] = useState<string[]>([]);
  const [draft, setDraft] = useState('');
  const g = pick !== null ? GAME[pick] : null;
  const idx = PHASES.indexOf(phase);
  const next = () => setPhase(PHASES[Math.min(idx + 1, PHASES.length - 1)]);

  if (!g) {
    return (
      <div className="flex h-full flex-col">
        <p className="bn mb-6 text-[26px] text-txt-2">একটি Business বেছে নিন — তারপর Audience মিলে Automation-এর সুযোগ খুঁজে বের করুন 🎯</p>
        <div className="grid flex-1 grid-cols-4 gap-6" data-step="1" data-anim="up">
          {GAME.map((b, i) => (
            <button key={b.t} type="button" onClick={() => { setPick(i); setPhase('business'); setIdeas([]); }}
              className="card group flex flex-col items-center justify-center gap-5 p-8 text-center transition-all hover:-translate-y-2 hover:card-glow">
              <div className="grid h-[120px] w-[120px] place-items-center rounded-3xl" style={{ background: `${b.c}1f`, color: b.c, boxShadow: `0 0 60px -10px ${b.c}` }}><b.i size={60} /></div>
              <div className="text-[32px] font-bold">{b.t}</div>
              <div className="text-[18px] text-txt-2">{b.s}</div>
              <span className="mt-4 rounded-full bg-brand-blue px-6 py-2 text-[18px] font-bold">Play →</span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-4">
        <div className="grid h-16 w-16 place-items-center rounded-2xl" style={{ background: `${g.c}22`, color: g.c }}><g.i size={34} /></div>
        <div><div className="text-[30px] font-bold">{g.t}</div><div className="text-[18px] text-txt-2">{g.s}</div></div>
        <div className="ml-auto flex items-center gap-2">
          {PHASES.map((p, i) => (
            <span key={p} className={`rounded-full px-3 py-1 text-[14px] font-semibold ${i <= idx ? 'bg-brand-blue text-white' : 'bg-white/5 text-txt-3'}`}>{i + 1}. {p}</span>
          ))}
          <button type="button" onClick={() => setPick(null)} className="ml-3 flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-[16px] hover:bg-white/5"><RotateCcw size={16} /> অন্য Business</button>
        </div>
      </div>

      <div className="grid flex-1 grid-cols-[1fr_1fr] gap-6">
        <div className="card flex flex-col p-7">
          <div className="flex items-center gap-2 text-[18px] font-bold uppercase tracking-wider text-bad"><Eye size={20} /> The Problem</div>
          {idx >= 1 ? (
            <div className="mt-4 space-y-3">
              {g.p.map((x) => <div key={x} className="bn msg-in rounded-xl border border-bad/25 bg-bad/10 px-5 py-3 text-[24px]">😩 {x}</div>)}
            </div>
          ) : (
            <div className="bn grid flex-1 place-items-center text-[22px] text-txt-3">“Show Problem” চাপুন</div>
          )}
          {idx >= 2 && (
            <div className="msg-in mt-auto rounded-2xl border border-brand-electric/40 bg-brand-blue/10 p-5">
              <div className="bn flex items-center gap-2 text-[22px] font-bold"><HelpCircle className="text-brand-electric" /> Audience: কী কী Automate করা যায়?</div>
              <div className="mt-3 flex gap-2">
                <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Audience-এর উত্তর লিখুন…" aria-label="Audience idea"
                  onKeyDown={(e) => { if (e.key === 'Enter' && draft.trim()) { setIdeas([...ideas, draft.trim()]); setDraft(''); } }}
                  className="bn flex-1 rounded-xl border border-white/10 bg-ink-900 px-4 py-2.5 text-[18px] outline-none focus:border-brand-electric" />
                <button type="button" onClick={() => { if (draft.trim()) { setIdeas([...ideas, draft.trim()]); setDraft(''); } }} className="flex items-center gap-1 rounded-xl bg-brand-blue px-4 text-[16px] font-bold"><Plus size={16} /> Add</button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {ideas.map((x, i) => <span key={i} className="bn msg-in rounded-full bg-white/10 px-3 py-1 text-[17px]">💡 {x}</span>)}
                {!ideas.length && <span className="bn flex items-center gap-2 text-[16px] text-txt-3"><Users2 size={16} /> মৌখিক উত্তরগুলো এখানে যোগ করুন</span>}
              </div>
            </div>
          )}
        </div>
        <div className="card flex flex-col p-7">
          <div className="flex items-center gap-2 text-[18px] font-bold uppercase tracking-wider text-ok"><Lightbulb size={20} /> A Possible Solution</div>
          {idx >= 3 ? (
            <div className="mt-4 space-y-3">
              {g.sol.map((x) => <div key={x} className="bn msg-in rounded-xl border border-ok/25 bg-ok/10 px-5 py-3 text-[24px]">✅ {x}</div>)}
            </div>
          ) : (
            <div className="grid flex-1 place-items-center text-center">
              <div><Timer size={60} className="mx-auto text-txt-3" /><p className="bn mt-3 text-[22px] text-txt-3">Audience আগে চিন্তা করুক — উত্তর লুকানো আছে</p></div>
            </div>
          )}
          {idx >= 4 && (
            <div className="msg-in mt-auto flex items-center justify-center gap-3 rounded-2xl border border-white/10 bg-ink-900/60 p-5">
              {g.flow.map((f, i) => (
                <span key={f} className="flex items-center gap-3">
                  <span className="bn rounded-xl border-2 px-4 py-3 text-[19px] font-semibold" style={{ borderColor: i === 0 ? '#FFBD59' : i === g.flow.length - 1 ? '#28DFA0' : '#53B7FF' }}>{f}</span>
                  {i < g.flow.length - 1 && <ArrowRight className="text-brand-electric" />}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center">
        {idx < PHASES.length - 1 ? (
          <button type="button" onClick={next} className="bn rounded-2xl bg-brand-blue px-10 py-4 text-[22px] font-bold shadow-[0_0_40px_-6px_rgba(57,139,255,.7)] hover:brightness-110">
            {['Show Problem →', 'Ask the Audience →', 'Reveal Solution →', 'Show Workflow →'][idx]}
          </button>
        ) : (
          <div className="bn flex items-center gap-3 text-[22px] font-semibold text-warn"><Trophy /> দারুণ! আপনারা {ideas.length}টি Idea দিয়েছেন — আরেকটি Business চেষ্টা করুন?</div>
        )}
      </div>
      <span className="hidden">{step}</span>
    </div>
  );
}
