import React from "react";

// A reusable select box component with a floating label that "cuts" into the border.
const SelectBox = ({
  label,
  name,
  value,
  onChange,
  options,
  className = "",
}) => {
  return (
    <div className={`relative ${className}`}>
      {/* The label that acts as the floating label. It's always at the top for select boxes. */}
      <label
        htmlFor={name}
        className="absolute z-10 -top-2.5 left-2.5 px-1 bg-white text-black font-semibold text-sm transition-all capitalize"
      >
        {label}
        <span className="text-red-500">*</span>
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        // Tailwind classes for styling the select element
        className="w-full h-12 text-sm text-gray-700 p-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-[#3a643b] transition-colors"
      >
        {/* The default, placeholder option */}
        <option value="">Select</option>
        {/* Map through the options prop to create the rest of the options */}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectBox;
