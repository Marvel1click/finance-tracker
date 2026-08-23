'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import Icon from './Icon';

export default function Modal({ open, onClose, title, description, children }: { open: boolean; onClose: () => void; title: string; description?: string; children: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const frame = window.requestAnimationFrame(() => {
      const field = panel.current?.querySelector<HTMLElement>('input, select, textarea');
      const fallback = panel.current?.querySelector<HTMLElement>('button');
      (field ?? fallback)?.focus();
    });
    const keydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key !== 'Tab' || !panel.current) return;
      const focusable = [...panel.current.querySelectorAll<HTMLElement>('button, input, select, textarea, a[href]')].filter(el => !el.hasAttribute('disabled'));
      if (!focusable.length) return;
      const first = focusable[0]; const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', keydown);
    document.body.style.overflow = 'hidden';
    return () => { window.cancelAnimationFrame(frame); document.removeEventListener('keydown', keydown); document.body.style.overflow = ''; previous?.focus(); };
  }, [open, onClose]);
  if (!open) return null;
  return <div className="fixed inset-0 z-[70] grid place-items-center bg-[#15231e]/55 p-4 backdrop-blur-sm" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><div ref={panel} role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby={description ? 'modal-description' : undefined} className="w-full max-w-lg rounded-[1.75rem] border border-white/30 bg-[#fffefa] p-5 shadow-2xl sm:p-7"><div className="flex items-start justify-between gap-4"><div><p className="eyebrow">Demo interaction</p><h2 id="modal-title" className="mt-2 text-2xl font-bold tracking-[-.03em]">{title}</h2>{description ? <p id="modal-description" className="mt-2 text-sm leading-6 text-[#66706b]">{description}</p> : null}</div><button type="button" onClick={onClose} aria-label="Close dialog" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[#dddcd3] bg-white"><Icon name="close" className="h-4 w-4" /></button></div><div className="mt-6">{children}</div></div></div>;
}
