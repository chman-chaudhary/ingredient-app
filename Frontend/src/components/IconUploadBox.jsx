import { GrGallery } from "react-icons/gr";

const IconUploadBox = ({ index, formulation, handleFormulationChange }) => {
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      handleFormulationChange(index, "icon", imageUrl);
    }
  };

  return (
    <label
      htmlFor={`upload-icon-${index}`}
      className="h-12 min-w-fit px-4 flex justify-center items-center font-semibold gap-x-2 border-2 border-dashed bg-[#eaf2ea] text-[#404240] border-[#404240] rounded-md cursor-pointer"
    >
      {formulation.icon ? (
        <img
          src={formulation.icon}
          alt="Icon"
          className="h-6 w-6 object-cover rounded"
        />
      ) : (
        <GrGallery />
      )}
      <span>{formulation.icon ? "Change Icon" : "Upload Icon"}</span>
      <input
        type="file"
        id={`upload-icon-${index}`}
        accept="image/*"
        onChange={handleImageChange}
        className="hidden"
      />
    </label>
  );
};

export default IconUploadBox;
