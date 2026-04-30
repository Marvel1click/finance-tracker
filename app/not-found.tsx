import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="finance-grid flex min-h-screen items-center justify-center bg-[#05070a] px-4 py-16 text-slate-100">
      <div className="surface-panel-strong flex w-full max-w-lg flex-col items-center rounded-[2rem] p-8 text-center shadow-[0_28px_90px_rgba(0,0,0,0.4)] sm:p-12">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl border border-blue-300/20 bg-blue-500/15 text-blue-300">
          <i className="ri-compass-3-line text-4xl" />
        </div>
        <h1 className="text-6xl font-semibold tracking-tight text-white">404</h1>
        <h2 className="mt-3 text-2xl font-semibold text-white">Page not found</h2>
        <p className="mt-4 text-pretty text-sm leading-6 text-slate-400">
          The finance view you are looking for is not available. Return to the main dashboard to continue exploring the project.
        </p>
        <Link href="/" className="btn-primary mt-8">
          <span>Go to Dashboard</span>
          <i className="ri-arrow-right-line text-base" />
        </Link>
      </div>
    </div>
  );
}
