const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Ingredient = require("./models/Ingredient");

dotenv.config();

// Sample data (paste your array here)
const ingredients = [
  {
    generalInformation: {
      ingredientName: "Chitrak",
      scientificName: "Plumbago zeylanica",
      sanskritName: "चित्रक",
      description:
        "Nestled in the serene foothills of the Himalayas, our Ayurvedic Healing Retreat offers a perfect blend of ancient traditions and modern wellness practices. Guests will enjoy personalized Ayurvedic treatments, guided meditation sessions, and expert-led yoga classes.",
      image: "/images/chitrak.png",
      status: "active",
    },
    benefits: {
      whyToUse: [
        "Helps lower blood sugar, boosts digestion, and reduces anxiety.",
        "Protects the skin and speeds up wound healing.",
        "Used in Ayurvedic medicines for indigestion.",
      ],
      prakritiImpact: {
        vata: "Balanced",
        vataReason: "none",
        kapha: "Balanced",
        kaphaReason: "none",
        pitta: "Unbalanced",
        pittaReason: "if taken in excessive amount",
      },
      benefitsList: [
        { icon: "🧘", text: "Calms The Nervous System And Reduces Anxiety." },
        { icon: "💪", text: "Reduces Cholesterol And Supports Weight Loss." },
        {
          icon: "🩸",
          text: "Manages Diabetes By Lowering Blood Sugar Levels.",
        },
        { icon: "🔥", text: "Beneficial in Hemorrhoids Of Vata Origin." },
      ],
    },
    properties: {
      ayurvedicProperties: {
        rasa: "Katu (Pungent)",
        veerya: "Ushna (Hot)",
        guna: "Laghu (Light), Ruksha (Dry), Tikshna (Sharp)",
        vipaka: "Katu (Pungent)",
      },
      importantFormulations: [
        {
          icon: "/icon1.png",
          text: "Chitrak Haritaki",
        },
        {
          icon: "/icon2.png",
          text: "Chitrakadi Vati",
        },
        {
          icon: "/icon3.png",
          text: "Kalyanagulam",
        },
        {
          icon: "/icon1.png",
          text: "Chitrakadi Churna",
        },
      ],
      therapeuticUses: ["Agnimandhya", "Grahani Roga", "Udara Shula", "Gulma"],
    },
    other: {
      plantPartsPurpose: [
        {
          plantPart: "Root",
          description: "Digestion, skin conditions, manage blood sugar level.",
        },
        {
          plantPart: "Root Bark",
          description: "Manage obesity, metabolism and assist in weight loss.",
        },
        {
          plantPart: "Leaves",
          description: "Used externally for skin conditions and wounds.",
        },
      ],
      bestCombinedWith: "Pippali, Haritaki, Guggulu, Punarnava, Amla, Giloy",
      geographicalLocations:
        "It is native to tropical and subtropical regions worldwide, including India and Sri Lanka.",
    },
  },
  {
    generalInformation: {
      ingredientName: "Ashwagandha",
      scientificName: "Withania somnifera",
      sanskritName: "अश्वगंधा",
      description:
        "Ashwagandha is a rejuvenating herb traditionally used in Ayurveda to strengthen the immune system after illness and promote overall vitality.",
      image: "/images/ashwagandha.png",
      status: "active",
    },
    benefits: {
      whyToUse: [
        "Reduces stress and anxiety.",
        "Enhances stamina and strength.",
        "Improves memory and concentration.",
      ],
      prakritiImpact: {
        vata: "Balanced",
        vataReason: "helps stabilize nervous system",
        kapha: "Mildly Increasing",
        kaphaReason: "nourishing and heavy",
        pitta: "Balanced",
        pittaReason: "cooling nature helps balance pitta",
      },
      benefitsList: [
        { icon: "🧠", text: "Boosts Memory And Focus." },
        { icon: "💤", text: "Promotes Better Sleep." },
        { icon: "💪", text: "Improves Muscle Strength And Energy." },
        { icon: "🧘", text: "Reduces Cortisol Levels And Anxiety." },
      ],
    },
    properties: {
      ayurvedicProperties: {
        rasa: "Madhura (Sweet), Tikta (Bitter)",
        veerya: "Ushna (Hot)",
        guna: "Guru (Heavy), Snigdha (Unctuous)",
        vipaka: "Madhura (Sweet)",
      },
      importantFormulations: [
        {
          icon: "/icon2.png",
          text: "Ashwagandha Churna",
        },
        {
          icon: "/icon3.png",
          text: "Stress Guard",
        },
      ],
      therapeuticUses: ["Anxiety", "Fatigue", "Insomnia", "Low libido"],
    },
    other: {
      plantPartsPurpose: [
        {
          plantPart: "Root",
          description: "Used for vitality, stress, and immune support.",
        },
      ],
      bestCombinedWith: "Shatavari, Brahmi, Ghee",
      geographicalLocations:
        "Native to India, Nepal, and parts of the Middle East and Africa.",
    },
  },
  {
    generalInformation: {
      ingredientName: "Haritaki",
      scientificName: "Terminalia chebula",
      sanskritName: "हरितकी",
      description:
        "Known as the 'king of medicines' in Ayurveda, Haritaki supports digestion, detoxification, and longevity.",
      image: "/images/haritaki.png",
      status: "inactive",
    },
    benefits: {
      whyToUse: [
        "Improves digestion and relieves constipation.",
        "Acts as a natural detoxifier.",
        "Strengthens immune function.",
      ],
      prakritiImpact: {
        vata: "Balanced",
        vataReason: "lubricating effect helps balance dryness",
        kapha: "Balanced",
        kaphaReason: "removes excess mucus",
        pitta: "Balanced",
        pittaReason: "clears toxins without heating",
      },
      benefitsList: [
        { icon: "🍃", text: "Natural Detox Agent." },
        { icon: "🚽", text: "Relieves Constipation." },
        { icon: "🛡️", text: "Boosts Immunity." },
        { icon: "💨", text: "Improves Digestive Fire (Agni)." },
      ],
    },
    properties: {
      ayurvedicProperties: {
        rasa: "All except Lavana (Salty)",
        veerya: "Ushna (Hot)",
        guna: "Laghu (Light), Ruksha (Dry)",
        vipaka: "Madhura (Sweet)",
      },
      importantFormulations: [
        { icon: "/icon1.png", text: "Triphala" },
        {
          icon: "/icon2.png",
          text: "Haritaki Churna",
        },
      ],
      therapeuticUses: [
        "Constipation",
        "Digestive issues",
        "Skin diseases",
        "Weak immunity",
      ],
    },
    other: {
      plantPartsPurpose: [
        {
          plantPart: "Fruits",
          description: "Supports digestion and detoxification.",
        },
      ],
      bestCombinedWith: "Triphala, Guggulu, Amla",
      geographicalLocations:
        "Found across India, especially in sub-Himalayan regions.",
    },
  },
  {
    generalInformation: {
      ingredientName: "Guduchi",
      scientificName: "Tinospora cordifolia",
      sanskritName: "गुडूची",
      description:
        "Guduchi is a powerful adaptogen and immunity booster in Ayurveda known for detoxifying blood and liver.",
      image: "/images/guduchi.png",
      status: "active",
    },
    benefits: {
      whyToUse: [
        "Enhances immunity and resistance to infections.",
        "Reduces fever and inflammation.",
        "Detoxifies liver and blood.",
      ],
      prakritiImpact: {
        vata: "Balanced",
        vataReason: "strengthens immune system",
        kapha: "Balanced",
        kaphaReason: "light and dry in nature",
        pitta: "Balanced",
        pittaReason: "cooling and detoxifying",
      },
      benefitsList: [
        { icon: "🛡️", text: "Boosts Immunity And Detoxifies Blood." },
        { icon: "🌿", text: "Reduces Fever Naturally." },
        { icon: "🔥", text: "Anti-inflammatory Properties." },
        { icon: "🧬", text: "Adaptogenic And Stress-Relieving." },
      ],
    },
    properties: {
      ayurvedicProperties: {
        rasa: "Tikta (Bitter)",
        veerya: "Ushna (Hot)",
        guna: "Laghu (Light), Snigdha (Oily)",
        vipaka: "Madhura (Sweet)",
      },
      importantFormulations: [
        {
          icon: "/icon3.png",
          text: "Guduchi Ghanvati",
        },
        {
          icon: "/icon1.png",
          text: "Sudarsana Churna",
        },
      ],
      therapeuticUses: ["Fever", "Diabetes", "Liver disorders", "Joint pain"],
    },
    other: {
      plantPartsPurpose: [
        {
          plantPart: "Stem",
          description:
            "Used to prepare decoctions for immune and liver health.",
        },
      ],
      bestCombinedWith: "Neem, Amla, Tulsi",
      geographicalLocations: "Widely found in tropical regions across India.",
    },
  },
  {
    generalInformation: {
      ingredientName: "Triphala",
      scientificName: "Combination of three fruits (Amla, Haritaki, Bibhitaki)",
      sanskritName: "त्रिफला",
      description:
        "Triphala is a traditional herbal formulation combining three fruits that promote internal cleansing, digestion, and rejuvenation.",
      image: "/images/triphala.png",
      status: "inactive",
    },
    benefits: {
      whyToUse: [
        "Cleanses and detoxifies the colon.",
        "Improves digestion and absorption.",
        "Supports vision, immunity, and longevity.",
      ],
      prakritiImpact: {
        vata: "Balanced",
        vataReason: "improves lubrication and elimination",
        kapha: "Balanced",
        kaphaReason: "removes excess mucus and toxins",
        pitta: "Balanced",
        pittaReason: "has cooling effect to balance heat",
      },
      benefitsList: [
        { icon: "🧽", text: "Cleanses Digestive Tract." },
        { icon: "🔍", text: "Improves Eye Health." },
        { icon: "💩", text: "Eases Bowel Movements." },
        { icon: "🧬", text: "Antioxidant And Anti-aging." },
      ],
    },
    properties: {
      ayurvedicProperties: {
        rasa: "All except Lavana (Salty)",
        veerya: "Shita (Cool)",
        guna: "Laghu (Light), Ruksha (Dry)",
        vipaka: "Madhura (Sweet)",
      },
      importantFormulations: [
        {
          icon: "/icon2.png",
          text: "Triphala Churna",
        },
        {
          icon: "/icon3.png",
          text: "Triphala Tablet",
        },
      ],
      therapeuticUses: [
        "Constipation",
        "Poor vision",
        "Indigestion",
        "Obesity",
      ],
    },
    other: {
      plantPartsPurpose: [
        {
          plantPart: "Fruits",
          description: "Used to support digestion and detoxification.",
        },
      ],
      bestCombinedWith: "Ghee, Honey, Warm Water",
      geographicalLocations: "India, Nepal, and parts of Southeast Asia.",
    },
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    await Ingredient.deleteMany(); // Clear old data
    console.log("Old data removed");

    await Ingredient.insertMany(ingredients);
    console.log("Data seeded successfully");

    process.exit(); // Exit after finish
  } catch (error) {
    console.error("Seeding failed:", error);
    process.exit(1);
  }
};

seedDB();
