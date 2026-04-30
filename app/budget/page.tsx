
'use client';

import PageShell from '@/components/PageShell';
import BudgetTracker from './BudgetTracker';

export default function BudgetPage() {
  return (
    <PageShell
      title="Budget planning that makes spending decisions obvious."
      description="Set category budgets, track burn rate, and surface early warnings before small spending shifts become expensive habits."
      icon="ri-pie-chart-line"
      actionLabel="Add Budget"
    >
      <BudgetTracker />
    </PageShell>
  );
}
