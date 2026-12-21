import { pageMetadata } from '@/lib/metadata';
import PageIntro from '@/components/PageIntro';
import BudgetClient from '@/components/BudgetClient';
import { money, totalPlan } from '@/lib/demoData';

export const metadata = pageMetadata('Spending plan', 'Explore an illustrative monthly spending plan in the Luma Ledger demo.', '/budget');
export default function BudgetPage() { return <><PageIntro eyebrow="Spending plan · illustrative data" title="Give every pound a little purpose." description="See what is planned, what has moved and where there is still room, using a fictional 30 day budget." aside={<div className="rounded-2xl border border-[#d5d8d0] bg-white/70 px-5 py-4"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#5f6a65]">30 day plan</p><p className="mt-1 text-2xl font-bold">{money.format(totalPlan)}</p></div>} /><BudgetClient /></>; }
