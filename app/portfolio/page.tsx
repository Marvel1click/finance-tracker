
'use client';

import PageShell from '@/components/PageShell';
import PortfolioAnalysis from './PortfolioAnalysis';

export default function PortfolioPage() {
  return (
    <PageShell
      title="Portfolio intelligence for allocation, risk, and returns."
      description="Monitor holdings, compare performance against benchmarks, and turn allocation data into a clearer long-term investment story."
      icon="ri-line-chart-line"
      actionLabel="Add Position"
    >
      <PortfolioAnalysis />
    </PageShell>
  );
}
