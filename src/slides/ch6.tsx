import {
  BookOpen, Bot, Network, Cloud, Building2, Lightbulb, Layers, Workflow, Flag, Mountain, Code2, Info, CheckCircle2, Trophy,
  ExternalLink, Sparkles, MessageSquare,
} from 'lucide-react';
import type { SlideProps } from './types';
import { IconBadge, Banner } from '../components/ui/Primitives';
import { CounterAnimation } from '../components/animations/CounterAnimation';

/* ---------------- SLIDE 26 — researched statistics ---------------- */
const STATS = [
  {
    v: 178, pre: '+', suf: '%', c: '#53B7FF', t: 'AI Integration',
    what: 'Upwork-এ “AI integration” Skill-এর চাহিদা বছরে বৃদ্ধি (Year-over-year)',
    src: 'Upwork — In-Demand Skills 2026', year: '2026', period: 'Jan–Dec 2025 vs 2024 · Upwork-এ US Client-দের Hiring',
  },
  {
    v: 71, pre: '+', suf: '%', c: '#9B7BFF', t: 'AI Chatbot Development',
    what: 'Upwork-এ “AI chatbot development” Skill-এর চাহিদা বছরে বৃদ্ধি',
    src: 'Upwork — In-Demand Skills 2026', year: '2026', period: 'Jan–Dec 2025 vs 2024 · Upwork-এ US Client-দের Hiring',
  },
  {
    v: 109, pre: '+', suf: '%', c: '#34D9E8', t: 'AI-related Skills (overall)',
    what: 'নামে “AI” আছে এমন Skill-গুলোর চাহিদা বৃদ্ধি — অন্য Skill-এ ছিল +23%',
    src: 'Upwork — In-Demand Skills 2026', year: '2026', period: 'Jan–Dec 2025 vs 2024 · Upwork Platform Data',
  },
  {
    v: 86, pre: '', suf: '%', c: '#28DFA0', t: 'Employers expecting AI transformation',
    what: 'জরিপে অংশ নেওয়া Employer-দের যারা মনে করেন ২০৩০-এর মধ্যে AI ও Information Processing তাদের Business বদলে দেবে',
    src: 'World Economic Forum — Future of Jobs Report 2025', year: '2025', period: 'Employer Survey · 1,000+ Employer, 55 Economy · Outlook 2025–2030',
  },
];

export function Slide26({ step, reduced }: SlideProps) {
  return (
    <div className="flex h-full flex-col justify-center gap-6">
      <div className="grid grid-cols-4 gap-5">
        {STATS.map((s, i) => (
          <div key={s.t} data-step={i + 1} data-anim="up" className="card flex flex-col p-6" style={step === i + 1 ? { boxShadow: `0 0 0 1.5px ${s.c}, 0 0 50px -12px ${s.c}` } : undefined}>
            <div className="text-[20px] font-bold" style={{ color: s.c }}>{s.t}</div>
            <div className="mt-2 text-[86px] font-extrabold leading-none tracking-tight">
              <CounterAnimation value={s.v} prefix={s.pre} suffix={s.suf} active={step >= i + 1} reduced={reduced} />
            </div>
            <p className="bn mt-3 flex-1 text-[20px] leading-snug text-txt-1">{s.what}</p>
            <div className="mt-5 space-y-1 rounded-xl border border-white/10 bg-ink-900/70 p-3 text-[13.5px] leading-snug text-txt-2">
              <div className="flex items-center gap-1.5 font-semibold text-txt-1"><ExternalLink size={13} /> {s.src}</div>
              <div><span className="text-txt-3">Published:</span> {s.year}</div>
              <div><span className="text-txt-3">Measured:</span> {s.period}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-[1fr_1fr] gap-5">
        <div data-step="5" data-anim="up" className="card flex items-start gap-4 p-5">
          <IconBadge icon={Sparkles} color="#FFBD59" size={54} />
          <div>
            <div className="text-[23px] font-bold">“AI and big data” — দ্রুততম বর্ধনশীল Skill</div>
            <p className="bn mt-2 text-[18px] leading-snug text-txt-2">WEF Future of Jobs Report 2025 অনুযায়ী ২০২৫–২০৩০ সময়ে Employer-রা এটিকে সবচেয়ে দ্রুত গুরুত্ব বাড়া Skill হিসেবে দেখছেন।</p>
          </div>
        </div>
        <div data-step="6" data-anim="up" className="card flex items-start gap-4 p-5">
          <IconBadge icon={Bot} color="#9B7BFF" size={54} />
          <div>
            <div className="text-[23px] font-bold">AI Agent Development — নতুন ও দ্রুত বিকশিত ক্ষেত্র</div>
            <p className="bn mt-2 text-[18px] leading-snug text-txt-2">নির্ভরযোগ্য দীর্ঘমেয়াদি পরিসংখ্যান এখনো সীমিত, তাই আমরা কোনো সংখ্যা দেখাচ্ছি না। তবে উপরের Data দেখায় চাহিদা “AI Applied in Context” — অর্থাৎ Business-এ AI প্রয়োগের দিকে।</p>
          </div>
        </div>
      </div>
      <div data-step="6" data-anim="fade" className="bn flex items-center gap-2 text-[15px] text-txt-3">
        <Info size={16} /> Platform Demand বৃদ্ধি মানে নিশ্চিত Job বা আয় নয় — এটি শুধু চাহিদার দিক নির্দেশ করে। Source: upwork.com/research/in-demand-skills-2026 · weforum.org/publications/the-future-of-jobs-report-2025
      </div>
    </div>
  );
}

/* ---------------- SLIDE 27 ---------------- */
const OPP = [
  { i: Bot, c: '#53B7FF', t: 'AI Agent Development', d: 'নির্দিষ্ট কাজের জন্য Tool-ব্যবহারকারী Agent' },
  { i: Network, c: '#9B7BFF', t: 'Multi-Agent Systems', d: 'একাধিক Agent মিলে বড় কাজ ভাগ করে' },
  { i: Cloud, c: '#34D9E8', t: 'AI-Powered SaaS', d: 'নিজের Automation-কে Product বানানো' },
  { i: Building2, c: '#FFBD59', t: 'Enterprise Automation', d: 'বড় Company-র Process, Security, Scale' },
  { i: Lightbulb, c: '#28DFA0', t: 'Intelligent Business Consulting', d: 'Process বিশ্লেষণ ও AI Roadmap' },
  { i: Layers, c: '#FF5D70', t: 'AI Integration & Architecture', d: 'ERP, CRM, Database-এর সাথে AI যুক্ত করা' },
];
const AG = [
  [400, 120], [620, 230], [600, 470], [380, 580], [170, 460], [170, 220],
] as const;

export function Slide27({ step, reduced }: SlideProps) {
  return (
    <div className="flex h-full gap-8">
      <div className="relative w-[780px] shrink-0">
        <svg viewBox="0 0 780 700" className="h-full w-full">
          <g data-step="1" data-until="1" data-anim="fade">
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={60 + i * 180} y="320" width="120" height="70" rx="16" fill="#111A2D" stroke="#53B7FF" strokeWidth="2.5" />
                {i < 3 && <line x1={180 + i * 180} y1="355" x2={240 + i * 180} y2="355" stroke="#53B7FF" strokeWidth="3" className={reduced ? '' : 'anim-dash'} />}
              </g>
            ))}
            <text x="390" y="450" textAnchor="middle" fill="#A6B1C5" fontSize="24">একটি Workflow</text>
          </g>
          <g data-step="2" data-anim="zoom">
            {AG.map(([x, y], i) => AG.slice(i + 1).map(([x2, y2], j) => (
              <line key={`${i}-${j}`} x1={x} y1={y} x2={x2} y2={y2} stroke="#9B7BFF" strokeOpacity=".22" strokeWidth="2" />
            )))}
            {AG.map(([x, y], i) => <line key={`c${i}`} x1="390" y1="350" x2={x} y2={y} stroke={OPP[i].c} strokeOpacity=".6" strokeWidth="2.5" className={reduced ? '' : 'anim-dash'} />)}
            <circle cx="390" cy="350" r="92" fill="#111A2D" stroke="#53B7FF" strokeWidth="3" />
            <text x="390" y="345" textAnchor="middle" fill="#F7F9FF" fontSize="21" fontWeight="700">Orchestrator</text>
            <text x="390" y="370" textAnchor="middle" fill="#A6B1C5" fontSize="14">Goal + Human Oversight</text>
            {AG.map(([x, y], i) => (
              <g key={`n${i}`}>
                <circle cx={x} cy={y} r="44" fill="#0D1322" stroke={OPP[i].c} strokeWidth="3" style={{ filter: `drop-shadow(0 0 12px ${OPP[i].c}88)` }} />
                <text x={x} y={y + 7} textAnchor="middle" fill={OPP[i].c} fontSize="20" fontWeight="700">Agent {i + 1}</text>
              </g>
            ))}
          </g>
        </svg>
      </div>
      <div className="grid flex-1 grid-cols-2 content-center gap-5">
        {OPP.map((o, i) => (
          <div key={o.t} data-step={3 + Math.floor(i / 2)} data-anim="right" className="card flex items-start gap-4 p-5">
            <IconBadge icon={o.i} color={o.c} size={58} />
            <div><div className="text-[22px] font-bold leading-tight">{o.t}</div><div className="bn mt-1 text-[17px] leading-snug text-txt-2">{o.d}</div></div>
          </div>
        ))}
      </div>
      <span className="hidden"><Workflow /><MessageSquare /></span>
    </div>
  );
}

/* ---------------- SLIDE 28 ---------------- */
const LEVELS = [
  { t: 'No-Code Fundamentals', d: 'Trigger, Node, Data Flow, n8n Interface, Google Sheets, Form', code: 'Coding লাগে না', c: '#28DFA0' },
  { t: 'AI Models, Prompt & APIs', d: 'Prompt Engineering, Structured Output, API ও JSON বোঝা', code: 'সামান্য JSON বোঝা', c: '#53B7FF' },
  { t: 'AI Agents, Database & RAG', d: 'Agent Tools, Vector DB, Knowledge Base, Advanced Workflow', code: 'Basic Logic / Expression', c: '#9B7BFF' },
  { t: 'Enterprise Automation', d: 'System Integration, Security, Scaling, Monitoring', code: 'Technical জ্ঞান মূল্যবান', c: '#FFBD59' },
];

const CARD28 = [{ left: 20, top: 250 }, { left: 470, top: 100 }, { left: 850, top: 380 }, { left: 1300, top: 250 }];

export function Slide28({ step }: SlideProps) {
  const pts = [[120, 560], [500, 430], [880, 300], [1260, 170]];
  return (
    <div className="relative h-full">
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        <path data-step="1" data-anim="draw" d="M 20 640 C 200 620, 300 520, 500 460 S 760 340, 880 330 S 1150 200, 1300 190 S 1560 90, 1700 60" stroke="url(#lg28)" strokeWidth="6" fill="none" strokeLinecap="round" />
        <defs><linearGradient id="lg28" x1="0" x2="1"><stop offset="0" stopColor="#28DFA0" /><stop offset=".5" stopColor="#53B7FF" /><stop offset="1" stopColor="#FFBD59" /></linearGradient></defs>
      </svg>
      {LEVELS.map((l, i) => (
        <div key={l.t} data-step={i + 1} data-anim="pop" className="absolute" style={{ left: pts[i][0], top: pts[i][1] - 40 }}>
          <div className="grid h-[72px] w-[72px] place-items-center rounded-full border-4 bg-ink-900 text-[28px] font-extrabold" style={{ borderColor: l.c, color: l.c, boxShadow: step >= i + 1 ? `0 0 30px ${l.c}` : 'none' }}>{i + 1}</div>
        </div>
      ))}
      {LEVELS.map((l, i) => (
        <div key={`c${l.t}`} data-step={i + 1} data-anim="up" className="card absolute w-[400px] p-5" style={CARD28[i]}>
          <div className="text-[14px] font-bold uppercase tracking-[.2em]" style={{ color: l.c }}>Level {i + 1}</div>
          <div className="mt-1 text-[25px] font-bold leading-tight">{l.t}</div>
          <p className="bn mt-2 text-[17px] leading-snug text-txt-2">{l.d}</p>
          <div className="mt-3 flex items-center gap-2 text-[15px] font-semibold" style={{ color: l.c }}><Code2 size={16} /> <span className="bn">{l.code}</span></div>
        </div>
      ))}
      <div className="absolute right-0 top-0" data-step="4" data-anim="pop"><Mountain size={70} className="text-warn" /><Flag size={30} className="-mt-[86px] ml-[34px] text-bad" /></div>
      <Banner step={5} icon={BookOpen} color="#28DFA0" className="absolute bottom-0 left-[560px] right-0">
        শুরু করতে Coding বাধ্যতামূলক নয়। তবে Advanced Professional কাজে Technical জ্ঞান আপনাকে অনেক এগিয়ে রাখবে।
      </Banner>
    </div>
  );
}

/* ---------------- SLIDE 29 ---------------- */
const WEEKS = [
  { t: 'Week 1', h: 'Automation Fundamentals + n8n', items: ['Trigger, Node, Data বুঝুন', 'প্রথম Form → Sheet Workflow'], c: '#28DFA0' },
  { t: 'Week 2', h: 'AI Models, Prompts & APIs', items: ['Prompt দিয়ে Structured Output', 'HTTP Request দিয়ে API'], c: '#53B7FF' },
  { t: 'Week 3', h: 'দুটি Real-World Project', items: ['AI Lead Assistant', 'Invoice/Document Processor'], c: '#9B7BFF' },
  { t: 'Week 4', h: 'Advanced + Portfolio + Outreach', items: ['Error Handling, Demo Video', '৫টি Business-কে Pilot Offer'], c: '#FFBD59' },
];

export function Slide29({ step }: SlideProps) {
  const done = Math.min(step, 4);
  const dayDone = (d: number) => (d <= 7 ? 1 : d <= 14 ? 2 : d <= 21 ? 3 : 4) <= done;
  const pct = [0, 25, 50, 75, 100][done];
  return (
    <div className="flex h-full gap-8">
      <div className="card flex w-[860px] shrink-0 flex-col p-6">
        <div className="mb-4 flex items-center justify-between">
          <div className="text-[24px] font-bold">30-Day AI Automation Challenge</div>
          <div className="flex items-center gap-3"><div className="h-3 w-48 rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-ok to-brand-electric transition-all duration-700" style={{ width: `${pct}%` }} /></div><b className="w-14 text-[20px]">{pct}%</b></div>
        </div>
        <div className="grid flex-1 grid-cols-7 gap-2.5">
          {Array.from({ length: 30 }).map((_, i) => {
            const d = i + 1;
            const w = d <= 7 ? 0 : d <= 14 ? 1 : d <= 21 ? 2 : 3;
            const isDone = dayDone(d);
            return (
              <div key={d} className="relative flex flex-col justify-between rounded-xl border p-2.5 transition-all duration-500"
                style={{ borderColor: isDone ? `${WEEKS[w].c}88` : 'rgba(255,255,255,.08)', background: isDone ? `${WEEKS[w].c}1c` : 'rgba(255,255,255,.02)', transitionDelay: `${(d % 7) * 40}ms` }}>
                <span className="text-[17px] font-bold" style={{ color: isDone ? WEEKS[w].c : '#6B7891' }}>Day {d}</span>
                {isDone && <CheckCircle2 size={22} className="self-end" style={{ color: WEEKS[w].c }} />}
                {d === 30 && <Trophy size={22} className="self-end text-warn" />}
              </div>
            );
          })}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4">
        {WEEKS.map((w, i) => (
          <div key={w.t} data-step={i + 1} data-anim="right" className="card p-5" style={step === i + 1 ? { boxShadow: `0 0 0 1.5px ${w.c}, 0 0 40px -10px ${w.c}` } : undefined}>
            <div className="flex items-center gap-3"><span className="rounded-lg px-3 py-1 text-[16px] font-bold" style={{ background: `${w.c}22`, color: w.c }}>{w.t}</span><span className="bn text-[22px] font-bold">{w.h}</span></div>
            <div className="mt-2 flex flex-wrap gap-x-6 gap-y-1">{w.items.map((x) => <span key={x} className="bn text-[17px] text-txt-2">• {x}</span>)}</div>
          </div>
        ))}
        <div data-step="5" data-anim="pop" className="bn flex items-center gap-4 rounded-2xl border border-warn/40 bg-warn/10 p-5 text-[21px] font-semibold">
          <Trophy className="shrink-0 text-warn" size={36} /> Day 30: ২টি Project + Portfolio + প্রথম Client Outreach
        </div>
      </div>
    </div>
  );
}
