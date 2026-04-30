
'use client';

import PageShell from '@/components/PageShell';
import PredictiveAnalytics from './PredictiveAnalytics';

export default function AnalyticsPage() {
  return (
    <PageShell
      title="Predictive finance insights built for proactive planning."
      description="Forecast savings, identify risk signals, and show the next best actions with analytics that feel useful instead of abstract."
      icon="ri-brain-line"
      actionLabel="Add Goal"
    >
      <PredictiveAnalytics />
    </PageShell>
  );
}
