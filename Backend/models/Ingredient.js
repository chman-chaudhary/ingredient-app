const mongoose = require("mongoose");

const IngredientSchema = new mongoose.Schema({
  generalInformation: {
    ingredientName: String,
    scientificName: String,
    sanskritName: String,
    description: String,
    image: String,
    status: String,
  },
  benefits: {
    whyToUse: [String],
    prakritiImpact: {
      vata: String,
      vataReason: String,
      kapha: String,
      kaphaReason: String,
      pitta: String,
      pittaReason: String,
    },
    benefitsList: [{ icon: String, text: String }],
  },
  properties: {
    ayurvedicProperties: {
      rasa: String,
      veerya: String,
      guna: String,
      vipaka: String,
    },
    importantFormulations: [{ icon: String, text: String }],
    therapeuticUses: [String],
  },
  other: {
    plantPartsPurpose: [
      {
        plantPart: String,
        description: String,
      },
    ],
    bestCombinedWith: String,
    geographicalLocations: String,
  },
});

module.exports = mongoose.model("Ingredient", IngredientSchema);
