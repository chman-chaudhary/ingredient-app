import { Check } from "lucide-react"; // You can use any check icon, or SVG

const steps = [
  { label: "General information" },
  { label: "Benefits" },
  { label: "Properties" },
  { label: "Other" },
  { label: "Overview" },
];

const StepNavigator = ({ currentStep }) => {
  return (
    <div className="flex justify-between items-center px-40 py-2 z-10 relative">
      {steps.map((step, index) => {
        const isVisited = index < currentStep;
        const isCurrent = index === currentStep;

        return (
          <div key={index} className="flex-1 flex items-center relative">
            {/* Step Circle */}
            <div className="flex flex-col items-center w-full text-center">
              <div
                className={`
                  w-10 h-10 flex items-center justify-center rounded-full font-semibold text-base
                  ${
                    isVisited
                      ? "bg-[#3a643b] text-white"
                      : isCurrent
                      ? "border-2 border-[#3a643b] text-[#3a643b] bg-white"
                      : "border-2 border-gray-300 text-gray-400 bg-white"
                  }
                `}
              >
                {isVisited ? <Check className="w-5 h-5" /> : index + 1}
              </div>
              <p
                className={`text-sm mt-2 font-medium ${
                  isVisited || isCurrent ? "text-[#3a643b]" : "text-gray-400"
                }`}
              >
                {step.label}
              </p>
            </div>

            {/* Connector Line */}
            {index !== steps.length - 1 && (
              <div
                className={`
                  absolute top-5 left-1/2 w-full h-0.5 -z-10
                  ${
                    isVisited
                      ? "bg-[#3a643b]"
                      : currentStep > index && currentStep <= index + 1
                      ? "bg-[#3a643b]" // current connecting to next
                      : "bg-gray-300"
                  }
                `}
              ></div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default StepNavigator;
