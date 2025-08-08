import { useRef } from "react";

export default function UploadBox({ formData, setFormData }) {
  const inputRef = useRef(null);

  const handleDivClick = () => {
    inputRef.current.click();
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const image = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        generalInformation: {
          ...prev.generalInformation,
          image: image,
        },
      }));
    }
  };

  return (
    <div
      className="h-40 w-40 border-2 border-dashed border-gray-300 rounded flex items-center justify-center cursor-pointer overflow-hidden"
      onClick={handleDivClick}
    >
      <input
        type="file"
        ref={inputRef}
        className="hidden"
        accept="image/*"
        onChange={handleImageChange}
      />

      {formData.generalInformation.image ? (
        <img
          src={formData.generalInformation.image}
          alt="Uploaded"
          className="h-full w-full object-cover"
        />
      ) : (
        <p className="text-gray-500 text-center">Upload Image</p>
      )}
    </div>
  );
}
