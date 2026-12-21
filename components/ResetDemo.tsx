'use client';

import { useState } from 'react';
import { resetDemoData } from '@/hooks/useLedger';

export default function ResetDemo() {
  const [done, setDone] = useState(false);
  return (
    <>
      <button type="button" onClick={() => { resetDemoData(); setDone(true); }} className="min-h-6 font-semibold text-[#29483f] underline">
        Reset demo data
      </button>
      <span role="status" className={done ? 'text-xs' : 'sr-only'}>{done ? 'Your additions were removed.' : ''}</span>
    </>
  );
}
