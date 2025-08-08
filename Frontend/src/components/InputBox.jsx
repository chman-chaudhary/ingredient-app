import React from "react";

// Reusable InputBox with "cut-off line" label effect
const InputBox = ({
  label,
  type = "text",
  name,
  value,
  onChange,
  className = "",
}) => {
  return (
    <div className={`relative ${className}`}>
      {/* Label */}
      <label
        htmlFor={name}
        className="absolute font-semibold -top-2 left-3 px-1 bg-white text-sm text-black z-10 capitalize"
      >
        {label} <span className="text-red-500">*</span>
      </label>

      {/* Input */}
      <input
        type={type}
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label.toLowerCase()}`}
        className="w-full h-12 text-sm p-3 border-2 border-gray-300 rounded-md focus:border-[#3a643b] focus:outline-none transition-colors"
      />
    </div>
  );
};

export default InputBox;
