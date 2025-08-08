import { useState } from "react";
import StepNavigator from "../components/StepNavigator";
import GeneralInformation from "../components/AddIngredientForm/GeneralInformation";
import BenefitsForm from "../components/AddIngredientForm/BenefitsForm";
import PropertiesForm from "../components/AddIngredientForm/PropertiesForm";
import OtherSection from "../components/AddIngredientForm/OtherSection";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router-dom";
import View from "../components/View";
import { ChevronRight } from "lucide-react";
import axios from "axios";

const AddIngredient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    generalInformation: {
      ingredientName: "",
      scientificName: "",
      sanskritName: "",
      description: "",
      image: null,
      status: "active",
    },
    benefits: {
      whyToUse: [],
      prakritiImpact: {
        vata: "",
        vataReason: "",
        pitta: "",
        pittaReason: "",
        kapha: "",
        kaphaReason: "",
      },
      benefitsList: [],
    },
    properties: {
      ayurvedicProperties: {
        rasa: "",
        veerya: "",
        guna: "",
        vipaka: "",
      },
      importantFormulations: [],
      therapeuticUses: [],
    },
    other: {
      plantPartsPurpose: [],
      bestCombinedWith: "",
      geographicalLocations: "",
    },
  });

  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSave = async () => {
    try {
      setLoading(true);
      setError("");

      await axios.post("http://localhost:5000/api/ingredients/add", formData);

      navigate("/ingredients");
    } catch (err) {
      console.error(err);
      setError("Failed to save ingredient");
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 0:
        return (
          <GeneralInformation formData={formData} setFormData={setFormData} />
        );
      case 1:
        return <BenefitsForm formData={formData} setFormData={setFormData} />;
      case 2:
        return <PropertiesForm formData={formData} setFormData={setFormData} />;
      case 3:
        return <OtherSection formData={formData} setFormData={setFormData} />;
      case 4:
        return <View formData={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-col gap-y-8">
      <h4 className="text-primary font-semibold text-sm flex items-center px-8">
        <Link to="/ingredients">Ingredients</Link>&nbsp;&nbsp;
        <ChevronRight />
        &nbsp;&nbsp;Add Ingredient
      </h4>

      {/* Step Navigator */}
      <StepNavigator currentStep={step} />

      {/* Form Content */}
      <div className="py-2 px-8">
        {renderStepContent()}

        {error && <p className="text-red-500 mt-4 text-sm">{error}</p>}

        <div className="mt-6 flex justify-center items-center gap-x-8">
          <Button
            type="secondary"
            onClick={() => setStep((prev) => Math.max(prev - 1, 0))}
            disabled={step === 0 || loading}
            text="Back"
          />
          {step < 4 ? (
            <Button
              type="primary"
              onClick={() => setStep((prev) => Math.min(prev + 1, 4))}
              disabled={step === 4 || loading}
              text={"Next"}
            />
          ) : (
            <Button
              type="primary"
              onClick={handleSave}
              text={loading ? "Saving..." : "Save"}
              disabled={loading}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AddIngredient;
