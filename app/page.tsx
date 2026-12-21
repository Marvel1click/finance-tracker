import DashboardClient from '@/components/DashboardClient';
import { pageMetadata } from '@/lib/metadata';

const title = 'Luma Ledger: a calmer money view';

export const metadata = {
  ...pageMetadata(title, 'A browser-only budgeting demo for reviewing spending, bills, goals and an illustrative investment snapshot.', '/'),
  title: { absolute: title },
};

export default function HomePage() { return <DashboardClient />; }
