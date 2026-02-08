export default function StatusSelector({ value, onChange, requirementId }) {
  const statuses = [
    {
      value: 'compliant',
      label: 'Compliant',
      icon: '✓',
      description: 'Fully meets requirements',
      color: 'green'
    },
    {
      value: 'non-compliant',
      label: 'Non-Compliant',
      icon: '✗',
      description: 'Does not meet requirements',
      color: 'red'
    },
    {
      value: 'partial',
      label: 'Partially',
      icon: '⚠',
      description: 'Partially meets requirements',
      color: 'yellow'
    },
    {
      value: 'na',
      label: 'N/A',
      icon: '—',
      description: 'Not applicable',
      color: 'gray'
    }
  ];

  const getColorClasses = (status, isSelected) => {
    const colors = {
      green: isSelected 
        ? 'border-green-500 bg-green-50 shadow-lg ring-2 ring-green-200' 
        : 'border-gray-200 bg-white hover:border-green-400 hover:shadow-md',
      red: isSelected 
        ? 'border-red-500 bg-red-50 shadow-lg ring-2 ring-red-200' 
        : 'border-gray-200 bg-white hover:border-red-400 hover:shadow-md',
      yellow: isSelected 
        ? 'border-yellow-500 bg-yellow-50 shadow-lg ring-2 ring-yellow-200' 
        : 'border-gray-200 bg-white hover:border-yellow-400 hover:shadow-md',
      gray: isSelected 
        ? 'border-gray-400 bg-gray-50 shadow-lg ring-2 ring-gray-200' 
        : 'border-gray-200 bg-white hover:border-gray-400 hover:shadow-md'
    };
    return colors[status];
  };

  return (
    <div>
      <label className="block text-lg font-semibold text-gray-900 mb-4">
        Compliance Status *
      </label>
      <div className="grid grid-cols-2 gap-4">
        {statuses.map((status) => (
          <label 
            key={status.value}
            className={`relative flex items-center gap-4 p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
              getColorClasses(status.color, value === status.value)
            }`}
          >
            <input
              type="radio"
              name={`status-${requirementId}`}
              value={status.value}
              checked={value === status.value}
              onChange={() => onChange(status.value)}
              className={`w-5 h-5 text-${status.color}-600`}
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-2xl">{status.icon}</span>
                <span className="font-bold text-gray-900">{status.label}</span>
              </div>
              <p className="text-xs text-gray-600">{status.description}</p>
            </div>
          </label>
        ))}
      </div>
    </div>
  );
}