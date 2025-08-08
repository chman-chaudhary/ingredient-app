import { useState } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import SelectBox from "../SelectBox";
import Input from "../Input";
import InputBox from "../InputBox";
import Button from "../Button";

// This component handles the form for the "Other" section of the ingredient form.
const OtherSection = ({ formData, setFormData }) => {
  const { other } = formData;

  // State to hold the values of the new plant part and description before adding to the list.
  const [newPlantPart, setNewPlantPart] = useState("Root");
  const [newDescription, setNewDescription] = useState("");

  // Predefined list of plant parts for the select dropdown.
  const plantPartOptions = [
    "Leaf",
    "Root",
    "Root Bark",
    "Bark",
    "Fruit",
    "Juice/Extract",
    "Stem",
    "Flower",
    "Seed",
  ];

  // Handler for changes in the bestCombinedWith and geographicalLocations input fields.
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      other: {
        ...prev.other,
        [field]: value,
      },
    }));
  };

  // Handler for adding a new plant part and purpose to the list.
  const handleAddPlantPart = () => {
    if (newPlantPart && newDescription.trim() !== "") {
      const newEntry = {
        plantPart: newPlantPart,
        description: newDescription.trim(),
      };
      setFormData((prev) => ({
        ...prev,
        other: {
          ...prev.other,
          plantPartsPurpose: [...prev.other.plantPartsPurpose, newEntry],
        },
      }));
      // Reset local state after adding the new item.
      setNewDescription("");
    }
  };

  // Handler for deleting a plant part purpose from the list.
  const handleDeletePlantPart = (index) => {
    const updatedList = other.plantPartsPurpose.filter((_, i) => i !== index);
    setFormData((prev) => ({
      ...prev,
      other: {
        ...prev.other,
        plantPartsPurpose: updatedList,
      },
    }));
  };

  return (
    <div className="space-y-8 p-6 bg-white rounded-lg shadow-md">
      {/* Plant Parts & Purpose Section */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Plant Parts & Purpose
        </h2>
        <div className="flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-4 mb-6">
          <SelectBox
            label={"Plant Part"}
            name="plantPart"
            value={newPlantPart}
            onChange={(e) => setNewPlantPart(e.target.value)}
            options={plantPartOptions.map((part) => ({
              value: part,
              label: part,
            }))}
            className="w-2/5"
          />
          <Input
            placeholder="Description of purpose..."
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
          />
        </div>
        <Button type="add" onClick={handleAddPlantPart} />

        {/* Table to display plant parts and their purposes */}
        {other.plantPartsPurpose.length > 0 && (
          <div className="overflow-x-auto mt-10">
            <table className="min-w-full bg-white border border-gray-200 rounded-lg">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Plant Part
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {other.plantPartsPurpose.map((item, index) => (
                  <tr key={index} className="border-t border-gray-200">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.plantPart}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {item.description}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <button
                        onClick={() => handleDeletePlantPart(index)}
                        className="text-red-500 hover:text-red-700 transition-colors duration-200"
                      >
                        <FaTimes />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <InputBox
        label={"Best Combined With"}
        name={"bestCombinedWith"}
        value={other.bestUsedWith}
        onChange={(e) => handleInputChange("bestCombinedWith", e.target.value)}
      />

      <InputBox
        label={"Geographical Locations"}
        name={"geographicalLocations"}
        value={other.geographicalLocations}
        onChange={(e) =>
          handleInputChange("geographicalLocations", e.target.value)
        }
      />
    </div>
  );
};

export default OtherSection;
