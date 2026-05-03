// Health Risk Predictor Types

export interface HealthInput {
  // Demographics
  age: number;
  gender: "male" | "female" | "other";
  height: number; // cm
  weight: number; // kg

  // Blood Reports
  bloodPressureSystolic: number;
  bloodPressureDiastolic: number;
  cholesterolTotal: number;
  cholesterolHDL: number;
  cholesterolLDL: number;
  bloodSugarFasting: number;
  bloodSugarHbA1c: number;

  // Lifestyle Factors
  smokingStatus: "never" | "former" | "current";
  alcoholConsumption: "none" | "moderate" | "heavy";
  exerciseFrequency: "sedentary" | "light" | "moderate" | "active";
  sleepHours: number;
  stressLevel: "low" | "moderate" | "high";
  dietType: "balanced" | "high-fat" | "high-sugar" | "vegetarian" | "vegan";

  // Family History
  familyHeartDisease: boolean;
  familyDiabetes: boolean;
  familyHypertension: boolean;
}

export interface RiskPrediction {
  condition: string;
  riskLevel: "low" | "medium" | "high";
  riskScore: number; // 0-100
  confidence: number; // 0-100
  factors: string[];
}

export interface HealthRecommendation {
  category: "diet" | "exercise" | "lifestyle" | "medical";
  priority: "low" | "medium" | "high";
  title: string;
  description: string;
  actions: string[];
  icon: string;
}

export interface MealPlan {
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: string[];
  benefits: string[];
}

export interface DailyMealPlan {
  breakfast: MealPlan;
  lunch: MealPlan;
  dinner: MealPlan;
  snacks: MealPlan[];
}

export interface HealthAssessment {
  overallRisk: "low" | "medium" | "high";
  overallScore: number;
  predictions: RiskPrediction[];
  recommendations: HealthRecommendation[];
  mealPlan?: DailyMealPlan;
  bmi: number;
  bmiCategory: string;
  summary: string;
}
