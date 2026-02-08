export default function CommentBox({ value, onChange, requirementId }) {
  return (
    <div>
      <label htmlFor={`comment-${requirementId}`} className="block text-lg font-semibold text-gray-900 mb-3">
        Notes & Evidence
      </label>
      <textarea
        id={`comment-${requirementId}`}
        rows="5"
        placeholder="Document your compliance evidence, implementation details, action plans, or reasons for non-compliance..."
        value={value || ''}
        onChange={onChange}
        className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none resize-none transition-all"
      ></textarea>
      <p className="text-xs text-gray-500 mt-2">
        💡 Tip: Be specific about your implementation, policies, or gaps to help with future audits
      </p>
    </div>
  );
}