'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

export const navItems = [
  { label: 'Overview', href: '/', icon: 'home' as const },
  { label: 'Spending plan', href: '/budget', icon: 'wallet' as const },
  { label: 'Investments', href: '/portfolio', icon: 'chart' as const },
  { label: 'Planning', href: '/analytics', icon: 'spark' as const },
];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const active = (href: string) => href === '/' ? path === '/' : path.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-[#deded5] bg-[#f6f4ee]/90 backdrop-blur-xl">
      <div className="shell flex min-h-[72px] items-center justify-between gap-4">
        <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-lg" aria-label="Luma Ledger overview">
          <span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#29483f] text-white shadow-sm"><Icon name="leaf" className="h-5 w-5" /></span>
          <span><span className="block text-[17px] font-bold tracking-[-0.025em]">Luma Ledger</span><span className="block text-[10px] font-bold uppercase tracking-[0.15em] text-[#5f6a65]">A calmer money view</span></span>
        </Link>
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 rounded-full border border-[#deded5] bg-white/60 p-1 lg:flex">
          {navItems.map(item => <Link key={item.href} href={item.href} aria-current={active(item.href) ? 'page' : undefined} className={`nav-link ${active(item.href) ? 'nav-link-active' : ''}`}>{item.label}</Link>)}
        </nav>
        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-[#e4eee8] px-3 py-2 text-xs font-bold text-[#36584d] sm:inline-flex">Demo mode</span>
          <button ref={toggle} type="button" aria-label="Toggle navigation" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(value => !value)} className="grid h-11 w-11 place-items-center rounded-full border border-[#d7d7ce] bg-white lg:hidden"><Icon name={open ? 'close' : 'menu'} className="h-5 w-5" /></button>
        </div>
      </div>
      <div id="mobile-menu" className={`shell grid overflow-hidden transition-[grid-template-rows,opacity] lg:hidden ${open ? 'grid-rows-[1fr] pb-4 opacity-100' : 'invisible grid-rows-[0fr] opacity-0'}`}>
        <nav aria-label="Mobile navigation" className="min-h-0 overflow-hidden"><div className="grid gap-1 rounded-2xl border border-[#deded5] bg-[#fffefa] p-2 shadow-lg">{navItems.map(item => <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-semibold ${active(item.href) ? 'bg-[#e4eee8] text-[#29483f]' : 'text-[#65706b]'}`}><Icon name={item.icon} className="h-[18px] w-[18px]" />{item.label}</Link>)}</div></nav>
      </div>
    </header>
  );
}
