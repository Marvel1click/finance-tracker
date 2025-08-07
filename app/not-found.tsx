export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-100 px-4">
      <div className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl p-10 md:p-16 flex flex-col items-center max-w-lg w-full">
        <svg width="80" height="80" fill="none" viewBox="0 0 24 24" className="mb-6 text-blue-600"><circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" /><path d="M9.09 9a3 3 0 0 1 5.82 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><circle cx="9.5" cy="13.5" r="1.5" fill="currentColor"/><circle cx="14.5" cy="13.5" r="1.5" fill="currentColor"/></svg>
        <h1 className="text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600 mb-2">404</h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-gray-800 mb-4">Oops! Page not found</h2>
        <p className="text-gray-500 mb-8 text-center">The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.</p>
        <a href="/" className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold rounded-xl shadow-lg hover:scale-105 hover:from-indigo-600 hover:to-blue-600 transition-transform duration-200">Go to Dashboard</a>
      </div>
      <div className="mt-10 text-gray-400 text-sm">&copy; {new Date().getFullYear()} Finance Tracker</div>
    </div>
  );
}