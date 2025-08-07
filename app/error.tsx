'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 flex items-center justify-center bg-red-600 rounded-full mx-auto mb-6">
          <i className="ri-error-warning-line text-white text-3xl"></i>
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Something went wrong</h2>
        <p className="text-gray-300 mb-6 text-sm sm:text-base">
          We encountered an error while loading your financial data. Please try again.
        </p>
        <div className="space-y-3">
          <button
            onClick={reset}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Try again
          </button>
          <button
            onClick={() => window.location.href = '/'}
            className="w-full px-6 py-3 border border-gray-600 text-gray-300 rounded-lg hover:bg-gray-700 transition-colors font-medium"
          >
            Go to Dashboard
          </button>
        </div>
        {process.env.NODE_ENV === 'development' && (
          <details className="mt-6 text-left">
            <summary className="text-sm text-gray-400 cursor-pointer mb-2">Error Details</summary>
            <pre className="text-xs bg-gray-800 p-3 rounded border border-gray-700 overflow-auto">
              {error.message}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}
