import type { Metadata } from 'next';
import PageIntro from '@/components/PageIntro';
import BudgetClient from '@/components/BudgetClient';

export const metadata: Metadata = { title: 'Spending plan', description: 'Explore an illustrative monthly spending plan in the Luma Ledger demo.' };
export default function BudgetPage() { return <><PageIntro eyebrow="Spending plan · illustrative data" title="Give every pound a little purpose." description="See what is planned, what has moved and where there is still room—using a fictional monthly budget." aside={<div className="rounded-2xl border border-[#d5d8d0] bg-white/70 px-5 py-4"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#78827d]">August plan</p><p className="mt-1 text-2xl font-bold">£4,310</p></div>} /><BudgetClient /></>; }
