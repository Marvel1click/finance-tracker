import { pageMetadata } from '@/lib/metadata';
import PageIntro from '@/components/PageIntro';
import PortfolioClient from '@/components/PortfolioClient';
import { holdingsTotal, money } from '@/lib/demoData';

export const metadata = pageMetadata('Investment snapshot', 'Explore fictional investment allocation data in the Luma Ledger product demo.', '/portfolio');
export default function PortfolioPage() { return <><PageIntro eyebrow="Investments · illustrative data" title="Long-term progress, kept in perspective." description="A simple allocation snapshot designed to sit beside everyday budgeting, not compete with it. Values are fictional and not market data." aside={<div className="rounded-2xl bg-[#29483f] px-5 py-4 text-white"><p className="text-xs font-bold uppercase tracking-[.14em] text-[#b7ccc3]">Demo portfolio</p><p className="mt-1 text-2xl font-bold">{money.format(holdingsTotal)}</p></div>} /><PortfolioClient /></>; }
