import { useState } from 'react';
import {
  UtensilsCrossed, ShoppingCart, Building2, GraduationCap, AlertCircle, Hand, Zap, TrendingUp, Briefcase, Linkedin, Users, Store, Handshake,
  Search, Target, UserRound, Package, XCircle, CheckCircle2, ThumbsDown, ThumbsUp, ArrowRight, MessagesSquare, Map, Code2, TestTube2,
  Rocket, Wrench, FileCheck2, Repeat, Lightbulb,
} from 'lucide-react';
import type { SlideProps } from './types';
import { IconBadge, Banner, Pill } from '../components/ui/Primitives';
import gsap from 'gsap';
import { useLayoutEffect, useRef } from 'react';

/* ---------------- SLIDE 22 ---------------- */
const BIZ = [
  { i: UtensilsCrossed, c: '#FF5D70', t: 'Restaurant', p: 'Booking ও Menu প্রশ্নে ফোন বাজতেই থাকে', m: 'ফোনে Booking, খাতায় লেখা, হাতে Order নেওয়া', a: 'Booking Bot + Menu FAQ + Order → Kitchen Display', b: 'Peak Hour-এ কম Missed Call' },
  { i: ShoppingCart, c: '#53B7FF', t: 'E-commerce', p: 'Inbox-এ শত শত একই প্রশ্ন', m: 'Price/Size উত্তর, Order Copy, Courier Booking', a: 'AI Chat + Order Sync + Courier Automation', b: 'দ্রুত Response, কম ভুল' },
  { i: Building2, c: '#34D9E8', t: 'Real Estate', p: 'Lead আসে, Follow-up হয় না', m: 'Lead Excel-এ, Callback মনে রাখা, Visit ফোনে ঠিক করা', a: 'Lead Qualify + Property Match + Visit Booking', b: 'Lead হারানো কমে' },
  { i: GraduationCap, c: '#FFBD59', t: 'Education Institute', p: 'Admission Season-এ Inquiry-র বন্যা', m: 'Course তথ্য, Fee, Class Reminder হাতে', a: 'Inquiry Bot + Admission Form + Payment + Reminder', b: 'Staff-এর সময় বাঁচে' },
];

export function Slide22({ step }: SlideProps) {
  return (
    <div className="flex h-full flex-col gap-5">
      <div className="grid flex-1 grid-cols-4 gap-6">
        {BIZ.map((b, i) => (
          <div key={b.t} data-step={i + 1} data-anim="up" className="card flex flex-col p-6" style={step === i + 1 ? { boxShadow: `0 0 0 1.5px ${b.c}, 0 0 50px -12px ${b.c}` } : undefined}>
            <div className="flex items-center gap-4"><IconBadge icon={b.i} color={b.c} size={62} /><div className="text-[25px] font-bold leading-tight">{b.t}</div></div>
            {[{ h: 'Daily Problem', v: b.p, I: AlertCircle, c: '#FF5D70' }, { h: 'Manual Process', v: b.m, I: Hand, c: '#FFBD59' }, { h: 'AI Automation', v: b.a, I: Zap, c: '#53B7FF' }, { h: 'Business Benefit', v: b.b, I: TrendingUp, c: '#28DFA0' }].map((x) => (
              <div key={x.h} className="mt-6">
                <div className="flex items-center gap-1.5 text-[14px] font-bold uppercase tracking-wider" style={{ color: x.c }}><x.I size={15} /> {x.h}</div>
                <div className="bn mt-1.5 text-[21px] leading-snug">{x.v}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <Banner step={5} icon={Lightbulb} color="#FFBD59">Business Owner সমস্যাটা জানেন, কিন্তু সমাধান কী হতে পারে জানেন না — এখানেই আপনার সুযোগ।</Banner>
    </div>
  );
}

/* ---------------- SLIDE 23 ---------------- */
const CH = [
  { i: Briefcase, c: '#28DFA0', t: 'Upwork & Fiverr', w: 'Freelance Marketplace — Job Search ও নিজের Gig/Profile', q: '“n8n automation”, “AI workflow”, “Zapier to n8n”', who: 'Small Business Owner, Startup Founder, Agency', s: 'Fixed-scope Workflow (যেমন: Lead → CRM → Email)' },
  { i: Linkedin, c: '#398BFF', t: 'LinkedIn', w: 'Post, Profile Search, Comment-এ মূল্যবান মতামত', q: '“operations manager”, “founder e-commerce”, “hiring VA”', who: 'Founder, Ops Manager, Marketing Head', s: 'Process Audit + Automation Roadmap' },
  { i: Users, c: '#9B7BFF', t: 'Facebook Communities', w: 'Business / E-commerce / Entrepreneur Group', q: '“Inbox সামলাতে পারছি না”, “Order Management”', who: 'F-commerce Seller, Local Service Business', s: 'AI Chat Assistant + Order Sheet Automation' },
  { i: Store, c: '#FFBD59', t: 'Direct Outreach', w: 'আপনার এলাকার Business, Google Maps Listing', q: 'Restaurant, Clinic, Coaching Center, Showroom', who: 'Owner/Manager — সরাসরি দেখা বা ছোট Demo', s: 'ছোট Pilot Project: একটি সমস্যার সমাধান' },
  { i: Handshake, c: '#34D9E8', t: 'Agency & Referral', w: 'Web/Marketing Agency, আগের Client-এর Referral', q: 'Agency যারা Website বানায় কিন্তু Automation করে না', who: 'Agency Owner, Project Manager', s: 'White-label Automation Partner' },
];
const KEYWORDS = ['n8n Automation', 'AI Workflow', 'AI Agent Development', 'Business Process Automation', 'WhatsApp AI Assistant'];

export function Slide23({ step }: SlideProps) {
  const [sel, setSel] = useState<number | null>(null);
  const active = sel ?? (step >= 1 && step <= 5 ? step - 1 : step > 5 ? 4 : null);
  const c = active !== null ? CH[active] : null;
  return (
    <div className="flex h-full flex-col gap-5">
      <div className="grid grid-cols-5 gap-5">
        {CH.map((ch, i) => (
          <button key={ch.t} type="button" data-step={i + 1} data-anim="pop" onClick={() => setSel(i)}
            className={`card flex flex-col items-center gap-3 p-5 text-center transition-all hover:-translate-y-1 ${active === i ? 'card-glow' : ''}`} aria-pressed={active === i}>
            <IconBadge icon={ch.i} color={ch.c} size={70} />
            <div className="text-[22px] font-bold leading-tight">{ch.t}</div>
          </button>
        ))}
      </div>
      {c && (
        <div key={active} className="card msg-in grid flex-1 grid-cols-4 gap-5 p-6">
          {[{ h: 'কোথায় খুঁজবেন', v: c.w, I: Map }, { h: 'কী Search করবেন', v: c.q, I: Search }, { h: 'কাকে Contact করবেন', v: c.who, I: UserRound }, { h: 'কোন Service Offer করবেন', v: c.s, I: Package }].map((x) => (
            <div key={x.h} className="rounded-2xl border border-white/10 bg-white/[.03] p-5">
              <div className="bn flex items-center gap-2 text-[18px] font-bold" style={{ color: c.c }}><x.I size={20} /> {x.h}</div>
              <p className="bn mt-3 text-[22px] leading-snug">{x.v}</p>
            </div>
          ))}
        </div>
      )}
      <div data-step="6" data-anim="up" className="card flex items-center gap-4 p-5">
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-ink-900 px-4 py-2.5 text-[18px] text-txt-2"><Search size={20} /> Search keywords</div>
        <div className="flex flex-wrap gap-2">{KEYWORDS.map((k) => <Pill key={k} color="#53B7FF">{k}</Pill>)}</div>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 24 ---------------- */
export function Slide24({ step }: SlideProps) {
  return (
    <div className="flex h-full flex-col gap-6">
      <div className="grid flex-1 grid-cols-2 gap-8">
        <div className="card flex flex-col p-7" style={{ background: 'linear-gradient(180deg, rgba(255,93,112,.08), rgba(17,26,45,1))' }}>
          <div className="flex items-center gap-3 text-[26px] font-bold text-bad"><XCircle size={30} /> Wrong Approach</div>
          <div className="mt-6 flex flex-1 flex-col gap-5">
            <div data-step="1" data-anim="left" className="max-w-[85%] self-start rounded-3xl rounded-bl-md border border-white/10 bg-white/[.06] px-6 py-4 text-[26px] leading-snug">
              <div className="mb-1 text-[15px] font-semibold text-txt-3">Freelancer</div>“I know n8n. I can build AI Automation.”
            </div>
            <div data-step="2" data-anim="right" className="max-w-[85%] self-end rounded-3xl rounded-br-md border border-bad/30 bg-bad/10 px-6 py-4 text-[24px] leading-snug">
              <div className="mb-1 text-[15px] font-semibold text-txt-3">Client</div>
              <span className="bn">“n8n কী? আমার Business-এ এটা কী কাজে লাগবে?” 🤔</span>
            </div>
            <div data-step="2" data-anim="fade" className="mt-auto flex items-center gap-2 text-[20px] text-bad"><ThumbsDown /> <span className="bn">Tool-এর কথা, Client-এর সমস্যার কথা নেই</span></div>
          </div>
        </div>
        <div className="card flex flex-col p-7" style={{ background: 'linear-gradient(180deg, rgba(40,223,160,.08), rgba(17,26,45,1))' }}>
          <div className="flex items-center gap-3 text-[26px] font-bold text-ok"><CheckCircle2 size={30} /> Better Approach</div>
          <div className="mt-6 flex flex-1 flex-col gap-5">
            <div data-step="3" data-anim="left" className="max-w-[92%] self-start rounded-3xl rounded-bl-md border border-ok/30 bg-ok/10 px-6 py-4 text-[24px] leading-snug">
              <div className="mb-1 text-[15px] font-semibold text-txt-3">Freelancer</div>
              “I can build a system to handle repetitive customer inquiries, retrieve product information, and route complex requests to your team.”
            </div>
            <div data-step="4" data-anim="right" className="max-w-[85%] self-end rounded-3xl rounded-br-md border border-white/10 bg-white/[.06] px-6 py-4 text-[24px] leading-snug">
              <div className="mb-1 text-[15px] font-semibold text-txt-3">Client</div>
              <span className="bn">“ঠিক এটাই দরকার! কবে শুরু করতে পারবেন?” 😊</span>
            </div>
            <div data-step="4" data-anim="fade" className="mt-auto flex items-center gap-2 text-[20px] text-ok"><ThumbsUp /> <span className="bn">সমস্যা → সমাধান → ফলাফল</span></div>
          </div>
        </div>
      </div>
      <div data-step="5" data-anim="up" className="card flex items-center justify-center gap-5 p-6 text-[28px] font-bold">
        <Pill color="#FF5D70" className="!text-[24px] !px-5 !py-2">Business Problem</Pill><ArrowRight className="text-txt-3" />
        <Pill color="#53B7FF" className="!text-[24px] !px-5 !py-2">Your Solution</Pill><ArrowRight className="text-txt-3" />
        <Pill color="#28DFA0" className="!text-[24px] !px-5 !py-2">Result: সময়, খরচ, Customer Experience</Pill>
        <span className="bn ml-4 text-[22px] text-txt-2">Tool পরে, সমস্যা আগে।</span>
      </div>
    </div>
  );
}

/* ---------------- SLIDE 25 ---------------- */
const STAGES = [
  { i: MessagesSquare, t: 'Discovery Meeting', d: 'Client-এর সমস্যা, লক্ষ্য, বর্তমান Process বোঝা', o: 'Requirement Notes' },
  { i: Map, t: 'Process Mapping', d: 'Manual ধাপগুলো Diagram-এ আঁকা, কোথায় Automation', o: 'Workflow Map + Scope' },
  { i: Code2, t: 'Workflow Development', d: 'Node, AI Prompt, Integration তৈরি', o: 'Working Workflow' },
  { i: TestTube2, t: 'Testing & QA', d: 'Real Data দিয়ে Test, Edge Case, Error Handling', o: 'Test Report' },
  { i: Rocket, t: 'Deployment & Handover', d: 'Live করা, Documentation, Client Training', o: 'Docs + Training' },
  { i: Wrench, t: 'Maintenance & Optimization', d: 'Monitoring, Update, নতুন Feature', o: 'Ongoing Support' },
];

export function Slide25({ step, reduced }: SlideProps) {
  const token = useRef<HTMLDivElement>(null);
  const pos = Math.max(0, Math.min(step, 6) - 1);
  useLayoutEffect(() => {
    if (!token.current) return;
    const x = pos * 316.8;
    if (reduced) gsap.set(token.current, { x });
    else gsap.to(token.current, { x, duration: 0.8, ease: 'power3.inOut' });
  }, [pos, reduced]);
  return (
    <div className="relative flex h-full flex-col">
      <div className="relative mt-4 h-[130px]">
        <div className="absolute left-[72px] right-[72px] top-[62px] h-1.5 rounded-full bg-white/10" />
        <div className="absolute left-[72px] top-[62px] h-1.5 rounded-full bg-gradient-to-r from-brand-electric to-ok transition-all duration-700" style={{ width: `${(pos / 5) * (1728 - 144)}px` }} />
        <div ref={token} className="absolute left-[16px] top-0 z-10">
          <div data-step="1" data-anim="pop" className="flex h-[56px] w-[112px] items-center justify-center gap-2 rounded-xl bg-brand-blue text-[15px] font-bold shadow-[0_0_30px_rgba(57,139,255,.6)]">
            <FileCheck2 size={18} /> Project
          </div>
        </div>
        {STAGES.map((s, i) => (
          <div key={s.t} className="absolute top-[44px] grid h-[42px] w-[42px] place-items-center rounded-full border-2 text-[16px] font-bold transition-all duration-500"
            style={{ left: 72 + i * 316.8 - 21, borderColor: step > i ? '#28DFA0' : '#2A3B5E', background: step > i ? '#28DFA0' : '#0D1322', color: step > i ? '#080B14' : '#6B7891' }}>{i + 1}</div>
        ))}
      </div>
      <div className="mt-4 grid flex-1 grid-cols-6 gap-4">
        {STAGES.map((s, i) => (
          <div key={s.t} data-step={i + 1} data-anim="up" className="card flex flex-col p-5" style={step === i + 1 ? { boxShadow: '0 0 0 1.5px #53B7FF, 0 0 40px -10px #53B7FF' } : undefined}>
            <s.i size={36} className="text-brand-electric" />
            <div className="mt-3 text-[21px] font-bold leading-tight">{s.t}</div>
            <p className="bn mt-2 flex-1 text-[17px] leading-snug text-txt-2">{s.d}</p>
            <div className="mt-3 rounded-lg bg-ok/10 px-3 py-2 text-[14px] font-semibold text-ok">📦 {s.o}</div>
          </div>
        ))}
      </div>
      <Banner step={7} icon={Repeat} color="#9B7BFF" className="mt-5">
        Project শেষ মানেই সম্পর্ক শেষ নয় — Maintenance ও নতুন সমস্যার সমাধানে আপনি হতে পারেন Client-এর দীর্ঘমেয়াদি Technology Partner।
      </Banner>
      <span className="hidden"><Target /></span>
    </div>
  );
}
