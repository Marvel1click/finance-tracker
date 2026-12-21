import Link from 'next/link';
import Icon from '@/components/Icon';

export default function NotFound() { return <div className="grid-faint grid min-h-[65vh] place-items-center px-4 py-16"><div className="panel max-w-lg p-8 text-center sm:p-10"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#e4eee8] text-[#42655a]"><Icon name="leaf" className="h-6 w-6"/></span><p className="eyebrow mt-5">404</p><h1 className="mt-2 text-3xl font-bold">That view is not in this ledger.</h1><p className="mt-3 text-sm leading-6 text-[#535d58]">Return to the illustrative overview and keep exploring from there.</p><Link href="/" className="btn-primary mt-6">Go to overview <Icon name="arrow" className="h-4 w-4"/></Link></div></div>; }
