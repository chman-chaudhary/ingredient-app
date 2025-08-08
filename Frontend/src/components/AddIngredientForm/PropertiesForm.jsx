import React from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import InputBox from "../InputBox";
import Input from "../Input";
import IconUploadBox from "../IconUploadBox";
import Button from "../Button";

// This component handles the form for the "Properties" section of the ingredient form.
const PropertiesForm = ({ formData, setFormData }) => {
  // Destructure the properties from the formData for easier access.
  const { properties } = formData;

  // Handler for input changes in the Ayurvedic Properties section.
  const handleAyurvedicPropertyChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      properties: {
        ...prev.properties,
        ayurvedicProperties: {
          ...prev.properties.ayurvedicProperties,
          [field]: value,
        },
      },
    }));
  };

  // Handler for adding a new item to a dynamic list.
  const handleAddListItem = (listName, newItem) => {
    setFormData((prev) => ({
      ...prev,
      properties: {
        ...prev.properties,
        [listName]: [...prev.properties[listName], newItem],
      },
    }));
  };

  // Handler for deleting an item from a dynamic list.
  // Deletion is prevented if there is only one item left.
  const handleDeleteListItem = (listName, index) => {
    const list = properties[listName];
    if (list.length > 1) {
      const updatedList = list.filter((_, i) => i !== index);
      setFormData((prev) => ({
        ...prev,
        properties: {
          ...prev.properties,
          [listName]: updatedList,
        },
      }));
    }
  };

  // Handler for changes in the importantFormulations list.
  const handleFormulationChange = (index, field, value) => {
    const updatedFormulations = properties.importantFormulations.map(
      (formulation, i) =>
        i === index ? { ...formulation, [field]: value } : formulation
    );
    setFormData((prev) => ({
      ...prev,
      properties: {
        ...prev.properties,
        importantFormulations: updatedFormulations,
      },
    }));
  };

  // Handler for changes in the therapeuticUses list.
  const handleTherapeuticUseChange = (index, value) => {
    const updatedUses = properties.therapeuticUses.map((use, i) =>
      i === index ? value : use
    );
    setFormData((prev) => ({
      ...prev,
      properties: {
        ...prev.properties,
        therapeuticUses: updatedUses,
      },
    }));
  };

  // Ensure the importantFormulations and therapeuticUses arrays always have at least one item
  // when the component renders. This handles the initial state.
  React.useEffect(() => {
    if (
      !properties.importantFormulations ||
      properties.importantFormulations.length === 0
    ) {
      setFormData((prev) => ({
        ...prev,
        properties: {
          ...prev.properties,
          importantFormulations: [{ icon: null, name: "" }],
        },
      }));
    }
    if (
      !properties.therapeuticUses ||
      properties.therapeuticUses.length === 0
    ) {
      setFormData((prev) => ({
        ...prev,
        properties: {
          ...prev.properties,
          therapeuticUses: [""],
        },
      }));
    }
  }, [
    properties.importantFormulations,
    properties.therapeuticUses,
    setFormData,
  ]);

  return (
    <div className="space-y-8 p-6 bg-white rounded-lg shadow-md">
      {/* Ayurvedic Properties Section */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Ayurvedic Properties
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {["rasa", "veerya", "guna", "vipaka"].map((prop) => (
            <InputBox
              label={prop}
              name={prop}
              value={properties.ayurvedicProperties[prop]}
              onChange={(e) =>
                handleAyurvedicPropertyChange(prop, e.target.value)
              }
            />
          ))}
        </div>
      </div>
      {/* Important Formulations Section */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Important Formulations
        </h2>
        <div className="space-y-4">
          {properties.importantFormulations.map((formulation, index) => (
            <div key={index} className="flex items-center space-x-4">
              <IconUploadBox
                index={index}
                formulation={formulation}
                handleFormulationChange={handleFormulationChange}
              />
              <Input
                placeholder="Name of formulation"
                value={formulation.text}
                onChange={(e) =>
                  handleFormulationChange(index, "text", e.target.value)
                }
              />
              {properties.importantFormulations.length > 1 && (
                <Button
                  type="delete"
                  onClick={() =>
                    handleDeleteListItem("importantFormulations", index)
                  }
                />
              )}
            </div>
          ))}
          <Button
            type="add"
            onClick={() =>
              handleAddListItem("importantFormulations", {
                icon: null,
                name: "",
              })
            }
          />
        </div>
      </div>

      {/* Therapeutic Uses Section */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">
          Therapeutic Uses
        </h2>
        <div className="space-y-4">
          {properties.therapeuticUses.map((use, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                value={use}
                onChange={(e) =>
                  handleTherapeuticUseChange(index, e.target.value)
                }
                placeholder="Enter therapeutic use"
              />
              {properties.therapeuticUses.length > 1 && (
                <Button
                  type="delete"
                  onClick={() => handleDeleteListItem("therapeuticUses", index)}
                />
              )}
            </div>
          ))}

          <Button
            type="add"
            onClick={() => handleAddListItem("therapeuticUses", "")}
          />
        </div>
      </div>
    </div>
  );
};

export default PropertiesForm;
