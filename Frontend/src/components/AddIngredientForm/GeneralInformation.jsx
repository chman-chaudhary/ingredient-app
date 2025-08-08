import InputBox from "../InputBox";
import UploadBox from "../UploadBox";

const GeneralInformation = ({ formData, setFormData }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      generalInformation: {
        ...prev.generalInformation,
        [name]: value,
      },
    }));
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-4">General Information</h2>

      <div className="space-y-5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          <InputBox
            label="Ingredient Name"
            name="ingredientName"
            value={formData.generalInformation.ingredientName}
            onChange={handleChange}
          />
          <InputBox
            label="Scientific Name"
            name="scientificName"
            value={formData.generalInformation.scientificName}
            onChange={handleChange}
          />
          <InputBox
            label="Sanskrit Name"
            name="sanskritName"
            value={formData.generalInformation.sanskritName}
            onChange={handleChange}
          />
        </div>

        <InputBox
          label="Description Name"
          name="description"
          value={formData.generalInformation.description}
          onChange={handleChange}
        />

        <UploadBox formData={formData} setFormData={setFormData} />
      </div>
    </div>
  );
};

export default GeneralInformation;
