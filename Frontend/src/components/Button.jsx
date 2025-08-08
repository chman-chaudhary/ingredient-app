import { FaTimes } from "react-icons/fa";

const Button = ({ type = "primary", onClick, text = "", disabled = false }) => {
  const renderButton = () => {
    switch (type) {
      case "primary":
        return (
          <button
            type="button"
            onClick={onClick}
            className="text-white bg-primary font-semibold text-center rounded-md text-sm px-14 py-2"
            disabled={disabled}
          >
            {text || "Button name"}
          </button>
        );
      case "secondary":
        return (
          <button
            type="button"
            onClick={onClick}
            className="text-primary bg-white text-center rounded-md text-sm font-semibold px-14 py-2"
            disabled={disabled}
          >
            {text || "Button name"}
          </button>
        );
      case "add":
        return (
          <button
            type="button"
            onClick={onClick}
            className="text-primary text-sm font-semibold"
            disabled={disabled}
          >
            <span>Add Another Item</span>
          </button>
        );
      case "delete":
        return (
          <button
            type="button"
            onClick={onClick}
            className="text-primary p-2 rounded-full hover:bg-gray-100 transition-colors"
            disabled={disabled}
          >
            <FaTimes />
          </button>
        );
      default:
        return (
          <button
            type="button"
            onClick={onClick}
            className="text-primary border-2 border-primary font-semibold text-center rounded-sm px-5 py-2"
            disabled={disabled}
          >
            {text || "Button Name"}
          </button>
        );
    }
  };

  return renderButton();
};

export default Button;
