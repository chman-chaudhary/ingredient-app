import React, { useEffect } from "react";
import { FaPlus, FaTimes } from "react-icons/fa";
import SelectBox from "../SelectBox";
import Input from "../Input";
import Button from "../Button";

// This component handles the form for the "Benefits" section.
const BenefitsForm = ({ formData, setFormData }) => {
  // Destructure the benefits from the formData for easier access.
  const { benefits } = formData;

  // Handler for input changes in the Prakriti Impact section.
  const handlePrakritiImpactChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      benefits: {
        ...prev.benefits,
        prakritiImpact: {
          ...prev.benefits.prakritiImpact,
          [field]: value,
        },
      },
    }));
  };

  // Handler for changes in the 'Why to Use' list.
  const handleWhyToUseChange = (index, value) => {
    const updatedWhyToUse = benefits.whyToUse.map((reason, i) =>
      i === index ? value : reason
    );
    setFormData((prev) => ({
      ...prev,
      benefits: {
        ...prev.benefits,
        whyToUse: updatedWhyToUse,
      },
    }));
  };

  // Handler for adding a new reason to the 'Why to Use' list.
  const handleAddWhyToUse = () => {
    setFormData((prev) => ({
      ...prev,
      benefits: {
        ...prev.benefits,
        whyToUse: [...prev.benefits.whyToUse, ""],
      },
    }));
  };

  // Handler for deleting a reason from the 'Why to Use' list.
  // Deletion is prevented if there is only one item left.
  const handleDeleteWhyToUse = (index) => {
    if (benefits.whyToUse.length > 1) {
      const updatedWhyToUse = benefits.whyToUse.filter((_, i) => i !== index);
      setFormData((prev) => ({
        ...prev,
        benefits: {
          ...prev.benefits,
          whyToUse: updatedWhyToUse,
        },
      }));
    }
  };

  // Handler for changes in the 'Benefits' list.
  const handleBenefitChange = (index, field, value) => {
    const updatedBenefits = benefits.benefitsList.map((benefit, i) =>
      i === index ? { ...benefit, [field]: value } : benefit
    );
    setFormData((prev) => ({
      ...prev,
      benefits: {
        ...prev.benefits,
        benefitsList: updatedBenefits,
      },
    }));
  };

  // Handler for adding a new benefit to the 'Benefits' list.
  const handleAddBenefit = () => {
    setFormData((prev) => ({
      ...prev,
      benefits: {
        ...prev.benefits,
        benefitsList: [
          ...prev.benefits.benefitsList,
          { icon: "", description: "" },
        ],
      },
    }));
  };

  // Handler for deleting a benefit from the 'Benefits' list.
  // Deletion is prevented if there is only one item left.
  const handleDeleteBenefit = (index) => {
    if (benefits.benefitsList.length > 1) {
      const updatedBenefits = benefits.benefitsList.filter(
        (_, i) => i !== index
      );
      setFormData((prev) => ({
        ...prev,
        benefits: {
          ...prev.benefits,
          benefitsList: updatedBenefits,
        },
      }));
    }
  };

  // Ensure the whyToUse and benefitsList arrays always have at least one item
  // when the component renders. This handles the initial state.
  useEffect(() => {
    if (benefits.whyToUse.length === 0) {
      setFormData((prev) => ({
        ...prev,
        benefits: {
          ...prev.benefits,
          whyToUse: [""],
        },
      }));
    }
    if (benefits.benefitsList.length === 0) {
      setFormData((prev) => ({
        ...prev,
        benefits: {
          ...prev.benefits,
          benefitsList: [{ icon: "", description: "" }],
        },
      }));
    }
  }, [benefits.whyToUse, benefits.benefitsList, setFormData]);

  return (
    <div className="space-y-8 p-6 bg-white rounded-lg shadow-md">
      {/* Why to Use Section */}
      <div>
        <h2 className="text-lg font-bold mb-4 text-gray-800">
          Why to Use&#63;
        </h2>
        <div className="space-y-3">
          {/* Map through the whyToUse array to create input fields */}
          {benefits.whyToUse.map((reason, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Input
                value={reason}
                onChange={(e) => handleWhyToUseChange(index, e.target.value)}
                placeholder="Reason to use..."
              />
              {/* Only show the delete button if there is more than one reason */}
              {benefits.whyToUse.length > 1 && (
                <Button
                  type="delete"
                  onClick={() => handleDeleteWhyToUse(index)}
                />
              )}
            </div>
          ))}
          <Button onClick={handleAddWhyToUse} type="add" />
        </div>
      </div>

      {/* Prakriti Impact Section */}
      <div>
        <h2 className="text-lg font-bold mb-4 text-gray-800">
          Prakriti Impact
        </h2>
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          {["vata", "pitta", "kapha"].map((dosha) => (
            <div
              key={dosha}
              className="flex lg:flex-col flex-row w-full space-x-3 lg:space-y-3 space-y-0"
            >
              <SelectBox
                className="w-full"
                label={dosha}
                name={dosha}
                value={benefits.prakritiImpact[dosha]}
                onChange={(e) =>
                  handlePrakritiImpactChange(dosha, e.target.value)
                }
                options={[
                  { label: "Balanced", value: "balanced" },
                  { label: "Mildly Balanced", value: "mildly_balanced" },
                  { label: "Unbalanced", value: "unbalanced" },
                  { label: "Aggravate", value: "aggravate" },
                ]}
              />
              <Input
                value={benefits.prakritiImpact[`${dosha}Reason`]}
                onChange={(e) =>
                  handlePrakritiImpactChange(`${dosha}Reason`, e.target.value)
                }
                placeholder={`Reason for ${dosha} impact...`}
              />
            </div>
          ))}
        </div>
      </div>
      {/* Benefits Section */}
      <div>
        <h2 className="text-xl font-bold mb-4 text-gray-800">Benefits</h2>
        <div className="space-y-4">
          {/* Map through the benefitsList array to create input fields */}
          {benefits.benefitsList.map((benefit, index) => (
            <div key={index} className="w-full flex items-center space-x-3">
              <input
                className="w-32 h-12 text-center border-2 rounded-lg bg-[#eaf2ea] text-[#404240] border-[#404240] border-dashed"
                placeholder="😊 Add Emoji"
                value={benefit.icon}
                onChange={(e) =>
                  handleBenefitChange(index, "icon", e.target.value)
                }
              />
              <Input
                className="w-full"
                placeholder="Description of the benefit"
                value={benefit.text}
                onChange={(e) =>
                  handleBenefitChange(index, "text", e.target.value)
                }
              />
              {/* Only show the delete button if there is more than one benefit */}
              {benefits.benefitsList.length > 1 && (
                <Button
                  type="delete"
                  onClick={() => handleDeleteBenefit(index)}
                />
              )}
            </div>
          ))}
          <Button type="add" onClick={handleAddBenefit} />
        </div>
      </div>
    </div>
  );
};

export default BenefitsForm;
