const Select = ({
  label,
  error,
  options = [],
  className = '',
  required = false,
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-900 mb-2 font-semibold">
          {label}
          {required && <span className="text-primary-600 ml-1">*</span>}
        </label>
      )}
      <select
        className={`
          w-full px-4 py-2 border-2 border-primary-200 rounded-lg
          focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500
          disabled:bg-gray-100 disabled:cursor-not-allowed
          transition duration-200 bg-white text-gray-900
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}
          ${className}
        `}
        {...props}
      >
        <option value="">Select an option</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="text-red-500 text-sm mt-1 font-medium">{error}</p>}
    </div>
  );
};

export default Select;
