import type { ReactNode } from 'react';
import { Check, type LucideIcon } from 'lucide-react';

export type SeqState = 'pending' | 'current' | 'done';
export const seq = (step: number, at: number): SeqState => (step === at ? 'current' : step > at ? 'done' : 'pending');

/** A numbered process step that highlights while current and shows a check when done. */
export function StepItem({ n, title, desc, icon: Icon, state, color = '#53B7FF', compact = false }: {
  n: number; title: ReactNode; desc?: ReactNode; icon?: LucideIcon; state: SeqState; color?: string; compact?: boolean;
}) {
  const cur = state === 'current';
  return (
    <div className={`flex items-center gap-4 rounded-2xl border transition-all duration-500 ${compact ? 'px-4 py-2.5' : 'px-5 py-3.5'} ${
      cur ? 'border-transparent bg-white/[.06]' : state === 'done' ? 'border-white/10 bg-white/[.025]' : 'border-white/5 bg-transparent'}`}
      style={cur ? { boxShadow: `0 0 0 1.5px ${color}, 0 0 34px -6px ${color}` } : undefined}>
      <div className={`grid shrink-0 place-items-center rounded-xl font-bold transition-colors ${compact ? 'h-10 w-10 text-[17px]' : 'h-12 w-12 text-[20px]'}`}
        style={{ background: state === 'pending' ? 'rgba(255,255,255,.05)' : `${color}26`, color: state === 'pending' ? '#6B7891' : color }}>
        {state === 'done' ? <Check size={compact ? 20 : 24} strokeWidth={3} /> : Icon ? <Icon size={compact ? 20 : 24} /> : n}
      </div>
      <div className="min-w-0">
        <div className={`bn font-semibold leading-tight ${compact ? 'text-[20px]' : 'text-[24px]'} ${state === 'pending' ? 'text-txt-2' : 'text-txt-1'}`}>{title}</div>
        {desc && <div className={`bn mt-0.5 leading-snug text-txt-2 ${compact ? 'text-[15px]' : 'text-[18px]'}`}>{desc}</div>}
      </div>
    </div>
  );
}

export function IconBadge({ icon: Icon, color = '#53B7FF', size = 64, iconSize }: { icon: LucideIcon; color?: string; size?: number; iconSize?: number }) {
  return (
    <div className="grid shrink-0 place-items-center rounded-2xl" style={{ width: size, height: size, background: `${color}1c`, color, border: `1px solid ${color}44`, boxShadow: `0 0 40px -12px ${color}` }}>
      <Icon size={iconSize ?? size * 0.5} />
    </div>
  );
}

/** Phone mockup used for chat-style demos. */
export function Phone({ title, subtitle, children, className = '', accent = '#28DFA0', icon: Icon }: {
  title: string; subtitle?: string; children: ReactNode; className?: string; accent?: string; icon?: LucideIcon;
}) {
  return (
    <div className={`relative rounded-[46px] border border-white/15 bg-[#05070D] p-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,.9)] ${className}`}>
      <div className="flex h-full flex-col overflow-hidden rounded-[36px] bg-[#0B1120]">
        <div className="flex items-center gap-3 border-b border-white/10 bg-[#0F1829] px-5 py-4">
          <div className="grid h-11 w-11 place-items-center rounded-full" style={{ background: `${accent}26`, color: accent }}>{Icon ? <Icon size={22} /> : title[0]}</div>
          <div>
            <div className="text-[18px] font-semibold">{title}</div>
            {subtitle && <div className="text-[13px]" style={{ color: accent }}>{subtitle}</div>}
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-3 overflow-hidden p-4">{children}</div>
      </div>
    </div>
  );
}

export function Bubble({ side = 'left', children, tone = 'default', step, until, className = '' }: {
  side?: 'left' | 'right'; children: ReactNode; tone?: 'default' | 'ai' | 'system'; step?: number; until?: number; className?: string;
}) {
  const style = tone === 'ai' ? 'bg-brand-blue/20 border-brand-electric/30 text-txt-1'
    : tone === 'system' ? 'bg-ok/10 border-ok/30 text-ok'
      : side === 'right' ? 'bg-[#1C2A45] border-white/10 text-txt-1' : 'bg-white/[.06] border-white/10 text-txt-1';
  return (
    <div data-step={step} data-until={until} data-anim={side === 'right' ? 'right' : 'left'}
      className={`bn max-w-[86%] rounded-2xl border px-4 py-2.5 text-[18px] leading-snug ${side === 'right' ? 'self-end rounded-br-md' : 'self-start rounded-bl-md'} ${style} ${className}`}>
      {children}
    </div>
  );
}

export function Pill({ children, color = '#53B7FF', className = '' }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span className={`bn inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[16px] font-semibold ${className}`}
      style={{ background: `${color}1f`, color, border: `1px solid ${color}40` }}>{children}</span>
  );
}

export function Banner({ children, step, color = '#34D9E8', icon: Icon, className = '' }: { children: ReactNode; step?: number; color?: string; icon?: LucideIcon; className?: string }) {
  return (
    <div data-step={step} data-anim="up" className={`bn flex items-center gap-4 rounded-2xl border px-7 py-4 text-[24px] font-semibold ${className}`}
      style={{ borderColor: `${color}55`, background: `linear-gradient(90deg, ${color}1f, transparent)` }}>
      {Icon && <Icon size={30} style={{ color }} className="shrink-0" />}
      <div>{children}</div>
    </div>
  );
}
