import Icon from '@/components/Icon';

export default function Loading() { return <div className="grid min-h-[65vh] place-items-center px-4"><div className="text-center"><span className="mx-auto grid h-14 w-14 animate-pulse place-items-center rounded-2xl bg-[#29483f] text-white"><Icon name="leaf" className="h-6 w-6"/></span><h2 className="mt-5 text-xl font-bold">Opening your demo view</h2><p className="mt-2 text-sm text-[#535d58]">No accounts are being contacted.</p></div></div>; }
