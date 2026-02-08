export default function RequirementSidebar({ 
  requirements, 
  currentIndex, 
  formData, 
  onRequirementClick,
  isAnnex 
}) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 sticky top-28">
      <h3 className="font-semibold text-gray-900 mb-3 text-sm">All Requirements</h3>
      <div className="space-y-2 max-h-[calc(100vh-250px)] overflow-y-auto">
        {requirements.map((req, idx) => (
          <button
            key={req.id}
            onClick={() => onRequirementClick(idx)}
            className={`w-full text-left px-3 py-2 rounded-lg transition-all text-sm cursor-pointer ${
              idx === currentIndex
                ? isAnnex
                  ? 'bg-purple-600 text-white'
                  : 'bg-blue-600 text-white'
                : formData[req.id]?.status
                ? 'bg-green-100 text-green-800 hover:bg-green-200'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <span className="font-semibold">{idx + 1}.</span>
              {formData[req.id]?.status && (
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}