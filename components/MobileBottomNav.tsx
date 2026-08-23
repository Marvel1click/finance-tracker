'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navItems } from './Header';
import Icon from './Icon';

export default function MobileBottomNav() {
  const path = usePathname();
  return <nav aria-label="Quick navigation" className="fixed inset-x-0 bottom-0 z-30 border-t border-[#dadbd2] bg-[#fffefa]/95 px-2 pb-[max(.45rem,env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-xl lg:hidden"><div className="grid grid-cols-4">{navItems.map(item => { const active = item.href === '/' ? path === '/' : path.startsWith(item.href); return <Link key={item.href} href={item.href} aria-current={active ? 'page' : undefined} className={`flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl text-[10px] font-bold ${active ? 'bg-[#e4eee8] text-[#29483f]' : 'text-[#78827d]'}`}><Icon name={item.icon} className="h-5 w-5" />{item.label.split(' ')[0]}</Link>; })}</div></nav>;
}
