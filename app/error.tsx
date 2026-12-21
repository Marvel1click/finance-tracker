'use client';

import Link from 'next/link';
import Icon from '@/components/Icon';

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <div className="grid min-h-[65vh] place-items-center px-4 py-16"><div className="panel max-w-lg p-8 text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#f1e6d7] text-[#a5622f]"><Icon name="spark" className="h-6 w-6"/></span><h2 className="mt-5 text-2xl font-bold">This demo view paused</h2><p className="mt-3 text-sm leading-6 text-[#535d58]">Your browser-only data has not been sent anywhere. Try loading the view again.</p><div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row"><button type="button" onClick={reset} className="btn-primary">Try again</button><Link href="/" className="btn-secondary">Return to overview</Link></div></div></div>; }
