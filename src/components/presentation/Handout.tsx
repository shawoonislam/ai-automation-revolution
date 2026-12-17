import { slides } from '../../slides/slideData';
import { chapterById } from '../../data/chapters';

/** Printable workshop handout / speaker script (use the browser's Print → Save as PDF). */
export function Handout() {
  document.body.classList.add('allow-scroll');
  return (
    <div className="mx-auto max-w-[900px] bg-white p-10 text-[#111] print:p-0">
      <style>{'@media print { .no-print { display: none } .slide-block { break-inside: avoid } body { background: white } }'}</style>
      <div className="no-print mb-6 flex items-center justify-between rounded-xl bg-[#EEF3FF] p-4">
        <span>Workshop handout & speaker script — print or save as PDF.</span>
        <button type="button" onClick={() => window.print()} className="rounded-lg bg-[#398BFF] px-4 py-2 font-semibold text-white">Print / Save PDF</button>
      </div>
      <h1 className="text-[34px] font-extrabold">AI Automation Revolution</h1>
      <p className="bn mb-8 text-[16px] text-[#555]">Interactive Workshop · ৩০টি Slide · Speaker Notes ও Audience Questions</p>
      {slides.map((s) => {
        const ch = chapterById(s.chapter);
        return (
          <section key={s.id} className="slide-block mb-6 border-b border-[#DDD] pb-5">
            <div className="text-[12px] font-bold uppercase tracking-wider" style={{ color: '#398BFF' }}>{s.bonus ? 'Bonus' : `Slide ${s.id}`} · {ch.en}</div>
            <h2 className="text-[22px] font-bold">{s.title}</h2>
            <p className="bn mt-1 text-[17px] font-semibold">{s.hook}</p>
            <p className="mt-2 text-[13px] text-[#555]"><b>Steps:</b> {s.stepLabels.map((l, i) => `${i + 1}. ${l}`).join(' · ')}</p>
            <ul className="bn mt-2 list-disc pl-5 text-[14px]">{s.notes.map((n, i) => <li key={i}>{n}</li>)}</ul>
            <p className="bn mt-2 rounded bg-[#FFF6E5] p-2 text-[15px]"><b>Question:</b> {s.question}</p>
          </section>
        );
      })}
      <p className="text-[12px] text-[#777]">All workflow data in this workshop is sample data. Statistics on slide 26: Upwork In-Demand Skills 2026; World Economic Forum Future of Jobs Report 2025.</p>
    </div>
  );
}
