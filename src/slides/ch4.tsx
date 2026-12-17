import { Database, CheckCircle2 } from 'lucide-react';
import type { SlideProps } from './types';
import { WorkflowEditor } from '../components/workflow/WorkflowEditor';
import { scenes14, scenes15, scenes16, scenes17, scenes18, scenes19, scenes20, scenes21 } from '../data/workflowScenes';
import { properties } from '../data/propertyData';
import { JsonBlock } from '../components/workflow/DataInspector';

const pick = <T,>(arr: T[], step: number) => arr[Math.min(step, arr.length - 1)];

export function Slide14({ step, reduced }: SlideProps) {
  return <WorkflowEditor scene={pick(scenes14, step)} sceneKey={step} reduced={reduced} emptyHint name="My First Workflow" />;
}
export function Slide15({ step, reduced }: SlideProps) {
  return <WorkflowEditor scene={pick(scenes15, step)} sceneKey={step} reduced={reduced} emptyHint />;
}
export function Slide16({ step, reduced }: SlideProps) {
  return <WorkflowEditor scene={pick(scenes16, step)} sceneKey={step} reduced={reduced} />;
}
export function Slide17({ step, reduced }: SlideProps) {
  return (
    <div className="relative h-full">
      <WorkflowEditor scene={pick(scenes17, step)} sceneKey={step} reduced={reduced} />
      <div data-step="3" data-anim="up" className="pointer-events-none absolute bottom-[200px] left-4 w-[470px] rounded-2xl border border-ok/30 bg-ink-800/95 p-4 shadow-2xl">
        <div className="mb-2 flex items-center gap-2 text-[14px] font-bold uppercase tracking-wider text-ok"><Database size={16} /> properties table · sample data</div>
        <div className="grid grid-cols-[1.3fr_1fr_1fr] gap-x-3 border-b border-white/10 pb-1 text-[13px] font-semibold text-txt-3"><span>name</span><span>location</span><span className="text-right">price</span></div>
        {properties.map((p) => (
          <div key={p.id} className={`grid grid-cols-[1.3fr_1fr_1fr] gap-x-3 py-1.5 font-mono text-[15px] ${step >= 4 && p.name === 'Green Villa' ? 'text-ok' : step >= 4 && p.price > 8000000 ? 'text-txt-3 line-through' : ''}`}>
            <span>{p.name}</span><span>{p.location}</span><span className="text-right">{p.price.toLocaleString('en-US')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export function Slide18({ step, reduced }: SlideProps) {
  return <WorkflowEditor scene={pick(scenes18, step)} sceneKey={step} reduced={reduced} />;
}
export function Slide19({ step, reduced }: SlideProps) {
  return <WorkflowEditor scene={pick(scenes19, step)} sceneKey={step} reduced={reduced} />;
}
export function Slide20({ step, reduced }: SlideProps) {
  return <WorkflowEditor scene={pick(scenes20, step)} sceneKey={step} reduced={reduced} />;
}
export function Slide21({ step, reduced }: SlideProps) {
  return (
    <div className="relative h-full">
      <WorkflowEditor scene={pick(scenes21, step)} sceneKey={step} reduced={reduced} compactExec name="Real Estate AI Lead System" maxZoom={0.95} />
      <div data-step="3" data-anim="pop" className="pointer-events-none absolute bottom-[175px] left-6 flex items-center gap-6 rounded-2xl border border-ok/40 bg-ink-800/95 p-5 shadow-2xl">
        <CheckCircle2 size={56} className="text-ok" />
        <JsonBlock size={17} data={{ status: 'success', message: 'Matching property found', property: 'Green Villa', visit: '2026-12-20 11:00 AM', whatsapp: 'sent (simulated)', crm: 'LEAD-0457' }} />
      </div>
    </div>
  );
}
