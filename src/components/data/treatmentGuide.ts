export interface TreatmentInfo {
  disease: string;
  category: "Fungal" | "Bacterial" | "Viral" | "Pest";
  recommendation: string;
  products: string[];
  prevention: string[];
}

export const treatmentData: Record<string, TreatmentInfo> = {
  "Late Blight": {
    disease: "Late Blight",
    category: "Fungal",
    recommendation: "Remove infected leaves immediately. Improve air circulation. Avoid overhead watering.",
    products: ["Copper-based fungicides", "Chlorothalonil", "Mancozeb"],
    prevention: ["Plant resistant varieties", "Crop rotation", "Proper spacing"]
  },
  "Early Blight": {
    disease: "Early Blight",
    category: "Fungal",
    recommendation: "Prune lower leaves to prevent soil splash. Apply mulch around the base of the plant.",
    products: ["Fungicides containing Chlorothalonil", "Copper Soap"],
    prevention: ["Drip irrigation", "Remove garden debris", "3-year crop rotation"]
  },
  "Tomato Leaf Mold": {
    disease: "Tomato Leaf Mold",
    category: "Fungal",
    recommendation: "Reduce humidity in greenhouses. Increase ventilation.",
    products: ["Calcium chloride sprays", "Fungicides with Difenoconazole"],
    prevention: ["Use fans for air movement", "Keep foliage dry", "Resistant hybrids"]
  },
  "Bacterial Spot": {
    disease: "Bacterial Spot",
    category: "Bacterial",
    recommendation: "Avoid working in the garden when plants are wet. Remove and destroy infected plants.",
    products: ["Fixed copper fungicides", "Streptomycin (where permitted)"],
    prevention: ["Pathogen-free seeds", "Avoid overhead irrigation", "Sanitize tools"]
  },
  "Powdery Mildew": {
    disease: "Powdery Mildew",
    category: "Fungal",
    recommendation: "Increase sunlight exposure. Remove heavily infected parts.",
    products: ["Sulfur-based fungicides", "Neem oil", "Potassium bicarbonate"],
    prevention: ["Space plants for airflow", "Avoid excess nitrogen", "Morning watering"]
  },
  "Aphids": {
    disease: "Aphids",
    category: "Pest",
    recommendation: "Blast with a strong stream of water. Introduce natural predators like ladybugs.",
    products: ["Insecticidal soap", "Neem oil", "Pyrethrin"],
    prevention: ["Reflective mulches", "Companion planting (marigolds)", "Monitor regularly"]
  }
};
