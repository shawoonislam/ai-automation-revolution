import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { MessageCircleQuestion } from 'lucide-react';

export function AudienceQuestion({ question, visible, reduced }: { question: string; visible: boolean; reduced: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const card = el.querySelector('.q-card');
    gsap.killTweensOf([el, card]);
    if (visible) {
      if (reduced || first.current) gsap.set(el, { autoAlpha: 1 });
      else gsap.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 });
      if (!reduced) gsap.fromTo(card, { y: 50, scale: 0.94 }, { y: 0, scale: 1, duration: 0.8, ease: 'power3.out' });
    } else {
      if (reduced || first.current) gsap.set(el, { autoAlpha: 0 });
      else gsap.to(el, { autoAlpha: 0, duration: 0.25 });
    }
    first.current = false;
  }, [visible, reduced]);
  return (
    <div ref={ref} className="absolute inset-0 z-30 flex items-center justify-center" style={{ opacity: 0, visibility: 'hidden' }}
      role="dialog" aria-label="Audience question" aria-hidden={!visible}>
      <div className="absolute inset-0 bg-ink-900/75 backdrop-blur-[6px]" />
      <div className="q-card card card-glow relative mx-auto w-[1320px] px-20 py-16 text-center">
        <div className="mx-auto mb-8 flex w-fit items-center gap-3 rounded-full border border-brand-electric/30 bg-brand-blue/10 px-6 py-2.5 text-[20px] font-semibold text-[#9FD3FF]">
          <MessageCircleQuestion size={26} /> <span className="bn">আপনার জন্য প্রশ্ন</span>
          <span className="text-txt-3">· Audience Question</span>
        </div>
        <p className="bn text-[58px] font-bold leading-[1.35] text-txt-1">{question}</p>
        <div className="mt-10 flex items-center justify-center gap-3 text-[20px] text-txt-2">
          <span className="h-3 w-3 rounded-full bg-ok anim-blink" />
          <span className="bn">হাত তুলুন অথবা Chat-এ উত্তর লিখুন</span>
        </div>
      </div>
    </div>
  );
}
