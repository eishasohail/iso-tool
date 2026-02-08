export default function NavigationButtons({ 
  onPrevious, 
  onNext, 
  isFirst, 
  isLast, 
  isAnnex,
  showKeyboardHint = true 
}) {
  return (
    <div className="p-6 bg-gray-50 border-t flex items-center justify-between">
      <button
        onClick={onPrevious}
        disabled={isFirst}
        className="px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Previous
      </button>

      {showKeyboardHint && (
        <div className="text-sm text-gray-600">
          Use keyboard: <kbd className="px-2 py-1 bg-gray-200 rounded">←</kbd> <kbd className="px-2 py-1 bg-gray-200 rounded">→</kbd>
        </div>
      )}

      {isLast ? (
        <button
          onClick={onNext}
          className="px-6 py-3 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-all shadow-lg cursor-pointer flex items-center gap-2"
        >
          Complete Section
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </button>
      ) : (
        <button
          onClick={onNext}
          className={`px-6 py-3 text-white rounded-lg font-semibold hover:shadow-lg transition-all cursor-pointer flex items-center gap-2 ${
            isAnnex ? 'bg-purple-600 hover:bg-purple-700' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          Next
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}
    </div>
  );
}