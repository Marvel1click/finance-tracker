import type { ReactNode } from 'react';

export default function PageIntro({ eyebrow, title, description, aside }: { eyebrow: string; title: string; description: string; aside?: ReactNode }) {
  return <section className="border-b border-[#dddcd3] bg-[#efece4]"><div className="shell grid gap-8 py-10 sm:py-14 lg:grid-cols-[1fr_auto] lg:items-end"><div className="max-w-3xl"><p className="eyebrow">{eyebrow}</p><h1 className="mt-3 text-4xl font-bold leading-[1.05] tracking-[-.05em] sm:text-5xl">{title}</h1><p className="mt-4 max-w-2xl text-base leading-7 text-[#66706b] sm:text-lg">{description}</p></div>{aside}</div></section>;
}
