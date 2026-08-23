import Icon from './Icon';

export default function DemoNotice() {
  return <div className="border-b border-[#d7dfda] bg-[#e7efe9] text-[#36564c]"><div className="shell flex min-h-10 items-center justify-center gap-2 py-2 text-center text-xs font-semibold sm:text-sm"><Icon name="spark" className="h-4 w-4 shrink-0" /><span>Illustrative demo — no accounts are connected and nothing is saved beyond this browser.</span></div></div>;
}
