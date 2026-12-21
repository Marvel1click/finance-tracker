import { pageMetadata } from '@/lib/metadata';
import PageIntro from '@/components/PageIntro';
import PlanningClient from '@/components/PlanningClient';

export const metadata = pageMetadata('Planning space', 'Try fictional goals and what-if planning in the browser-only Luma Ledger demo.', '/analytics');
export default function AnalyticsPage() { return <><PageIntro eyebrow="Planning · illustrative data" title="Try a possibility, without predicting the future." description="Adjust a fictional monthly contribution, add a goal and explore gentle planning prompts. Nothing here is advice or a financial forecast." aside={<div className="rounded-2xl border border-[#d5d8d0] bg-white/70 px-5 py-4"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#535d58]">Planning horizon</p><p className="mt-1 text-2xl font-bold">12 months</p></div>} /><PlanningClient /></>; }
