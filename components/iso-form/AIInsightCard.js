export default function AIInsightCard({ sectionId, completedCount, totalCount }) {
  const isComplete = completedCount === totalCount;
  
  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg p-6 text-white">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center flex-shrink-0">
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-2">AI-Powered Insight</h3>
          <p className="text-blue-100 leading-relaxed">
            You've completed Section {sectionId} with {completedCount} out of {totalCount} requirements assessed.
            {isComplete 
              ? ' Great job! All requirements have been evaluated.'
              : ` ${totalCount - completedCount} requirements still need assessment.`}
          </p>
          <p className="text-blue-100 mt-3 text-sm">
            💡 <strong>Tip:</strong> Our AI will analyze your responses to provide personalized recommendations once all sections are complete.
          </p>
          
          {isComplete && (
            <div className="mt-4 p-3 bg-white/10 rounded-lg backdrop-blur-sm">
              <p className="text-sm">
                <strong>🎯 Section Summary:</strong> This section covers critical aspects of {sectionId.startsWith('A.') ? 'security controls' : 'organizational context'}. 
                Your responses indicate {completedCount === totalCount ? 'full assessment completion' : 'partial progress'}. 
                Consider reviewing any non-compliant areas for action planning.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}