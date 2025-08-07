import LoadingSpinner from '@/components/LoadingSpinner';

export default function Loading() {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <div className="w-16 h-16 flex items-center justify-center bg-blue-600 rounded-full mx-auto mb-4">
            <i className="ri-funds-line text-white text-3xl"></i>
          </div>
          <LoadingSpinner size="lg" className="mx-auto" />
        </div>
        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">Loading your financial data</h2>
        <p className="text-gray-400 text-sm sm:text-base">Please wait while we prepare your dashboard...</p>
      </div>
    </div>
  );
}
