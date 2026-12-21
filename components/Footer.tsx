import Link from 'next/link';
import Icon from './Icon';
import ResetDemo from './ResetDemo';

export default function Footer() {
  return <footer className="mb-20 border-t border-[#dddcd3] bg-[#f0eee7] py-10 lg:mb-0"><div className="shell flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#29483f] text-white"><Icon name="leaf" className="h-4 w-4" /></span><div><p className="text-sm font-bold">Luma Ledger</p><p className="text-xs text-[#535d58]">A fictional, browser-only product demonstration.</p></div></div><div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#535d58]"><Link href="/" className="inline-flex min-h-6 items-center hover:text-[#29483f]">Overview</Link><Link href="/budget" className="inline-flex min-h-6 items-center hover:text-[#29483f]">Spending plan</Link><ResetDemo /><a href="https://www.digitalmarvels.tech" target="_blank" rel="noopener noreferrer" className="font-semibold text-[#29483f] hover:underline">Built by Digital Marvels</a></div></div></footer>;
}
