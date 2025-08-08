const View = ({ formData }) => {
  return (
    <div className="space-y-4 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-lg font-semibold mb-4">General Information</h2>
      {formData.generalInformation.image && (
        <div className="flex justify-center">
          <img
            src={formData.generalInformation.image}
            alt="Ingredient"
            className="h-80 object-cover mb-4"
          />
        </div>
      )}
      <h2 className="text-lg font-semibold mb-4">
        {formData.generalInformation.ingredientName} -{" "}
        {formData.generalInformation.scientificName} (Sanskrit -{" "}
        {formData.generalInformation.sanskritName} )
      </h2>
      <div>
        <h2 className="text-lg font-semibold mb-4">Description</h2>
        <p>{formData.generalInformation.description}</p>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">
          Why {formData.generalInformation.ingredientName}?
        </h2>
        <ul className="list-disc pl-8">
          {formData.benefits.whyToUse.map((item, index) => (
            <li key={index} className="mb-2">
              {item}
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Prakirti Impact</h2>
        <ul className="list-disc pl-8">
          <li>
            Vata: {formData.benefits.prakritiImpact.vata} -{" "}
            {formData.benefits.prakritiImpact.vataReason}
          </li>
          <li>
            Pitta: {formData.benefits.prakritiImpact.pitta} -{" "}
            {formData.benefits.prakritiImpact.pittaReason}
          </li>
          <li>
            Kapha: {formData.benefits.prakritiImpact.kapha} -{" "}
            {formData.benefits.prakritiImpact.kaphaReason}
          </li>
        </ul>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Benefits</h2>
        <ul className="list-none pl-2">
          {formData.benefits.benefitsList.map((benefit, index) => (
            <li key={index} className="mb-2">
              {benefit.icon} {benefit.text}
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Ayurvedic Properties</h2>
        <ul className="list-disc pl-8">
          <li>Rasa: {formData.properties.ayurvedicProperties.rasa}</li>
          <li>Veerya: {formData.properties.ayurvedicProperties.veerya}</li>
          <li>Guna: {formData.properties.ayurvedicProperties.guna}</li>
          <li>Vipaka: {formData.properties.ayurvedicProperties.vipaka}</li>
        </ul>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Important Formulations</h2>
        <ul className="list-none pl-2">
          {formData.properties.importantFormulations.map(
            (formulation, index) => (
              <li key={index} className="flex items-center gap-2 mb-2">
                <img src={formulation.icon} className="h-5" />{" "}
                {formulation.text}
              </li>
            )
          )}
        </ul>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Therapeutic Uses</h2>
        <ul className="list-disc pl-8">
          {formData.properties.therapeuticUses.map((use, index) => (
            <li key={index} className="mb-2">
              {use}
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Plant Parts & Purpose</h2>
        <ul className="list-disc pl-8">
          {formData.other.plantPartsPurpose.map((item, index) => (
            <li key={index} className="mb-2">
              {item.plantPart} - {item.description}
            </li>
          ))}
        </ul>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Best Combined With</h2>
        <p>{formData.other.bestCombinedWith}</p>
      </div>
      <hr />
      <div>
        <h2 className="text-lg font-semibold mb-4">Geographical Locations</h2>
        <p>{formData.other.geographicalLocations}</p>
      </div>
    </div>
  );
};

export default View;
