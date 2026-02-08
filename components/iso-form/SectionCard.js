export default function SectionCard({ section, progress, onClick, isAnnex }) {
  return (
    <button
      onClick={onClick}
      className={`bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-200 p-6 text-left border-2 border-transparent hover:scale-105 group cursor-pointer ${
        isAnnex ? 'hover:border-purple-500' : 'hover:border-blue-500'
      }`}
    >
      {/* Section Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:brightness-110 transition-all ${
            isAnnex ? 'bg-purple-600' : 'bg-blue-600'
          }`}>
            {section.id}
          </div>
        </div>
        {progress.completed === progress.total && progress.total > 0 && (
          <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Section Title */}
      <h4 className="text-base font-medium text-gray-800 mb-4 line-clamp-2 min-h-12">
        {section.title}
      </h4>

      {/* Progress */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Progress</span>
          <span className="font-semibold text-gray-900">
            {progress.completed}/{progress.total}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div 
            className={`h-full rounded-full transition-all duration-500 ${
              progress.percentage === 100 
                ? 'bg-green-500' 
                : isAnnex 
                ? 'bg-purple-500' 
                : 'bg-blue-500'
            }`}
            style={{ width: `${progress.percentage}%` }}
          ></div>
        </div>
        <div className="text-xs text-gray-500">
          {progress.total} {isAnnex ? 'controls' : 'requirements'}
        </div>
      </div>
    </button>
  );
}