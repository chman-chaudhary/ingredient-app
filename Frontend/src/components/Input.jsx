const Input = ({
  type = "text",
  placeholder,
  value,
  onChange,
  name = "",
  className = "",
}) => {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={`h-12 w-full text-sm p-3 border-2 border-gray-300 rounded-lg focus:border-[#3a643b] focus:outline-none transition-colors ${className}`}
    />
  );
};

export default Input;
