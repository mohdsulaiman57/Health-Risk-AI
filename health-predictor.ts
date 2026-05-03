import type {
  HealthInput,
  RiskPrediction,
  HealthRecommendation,
  HealthAssessment,
  DailyMealPlan,
  MealPlan,
} from "./health-types";

// Calculate BMI
export function calculateBMI(weight: number, height: number): number {
  const heightInMeters = height / 100;
  return weight / (heightInMeters * heightInMeters);
}

export function getBMICategory(bmi: number): string {
  if (bmi < 18.5) return "Underweight";
  if (bmi < 25) return "Normal";
  if (bmi < 30) return "Overweight";
  return "Obese";
}

// Feature Engineering
function engineerFeatures(input: HealthInput) {
  const bmi = calculateBMI(input.weight, input.height);
  const bloodPressureMean =
    (input.bloodPressureSystolic + input.bloodPressureDiastolic) / 2;
  const cholesterolRatio = input.cholesterolTotal / input.cholesterolHDL;

  // Age risk factor (increases with age)
  const ageRisk = Math.min(input.age / 100, 1);

  // Lifestyle score (0-1, lower is better)
  const smokingScore =
    input.smokingStatus === "current"
      ? 1
      : input.smokingStatus === "former"
        ? 0.3
        : 0;
  const alcoholScore =
    input.alcoholConsumption === "heavy"
      ? 1
      : input.alcoholConsumption === "moderate"
        ? 0.3
        : 0;
  const exerciseScore =
    input.exerciseFrequency === "sedentary"
      ? 1
      : input.exerciseFrequency === "light"
        ? 0.6
        : input.exerciseFrequency === "moderate"
          ? 0.3
          : 0;
  const sleepScore =
    input.sleepHours < 6 || input.sleepHours > 9
      ? 0.7
      : input.sleepHours < 7 || input.sleepHours > 8
        ? 0.3
        : 0;
  const stressScore =
    input.stressLevel === "high"
      ? 1
      : input.stressLevel === "moderate"
        ? 0.5
        : 0;
  const dietScore =
    input.dietType === "high-fat" || input.dietType === "high-sugar"
      ? 0.8
      : input.dietType === "balanced"
        ? 0.2
        : 0.1;

  const lifestyleRisk =
    (smokingScore +
      alcoholScore +
      exerciseScore +
      sleepScore +
      stressScore +
      dietScore) /
    6;

  // Family history risk
  const familyRisk =
    (Number(input.familyHeartDisease) +
      Number(input.familyDiabetes) +
      Number(input.familyHypertension)) /
    3;

  return {
    bmi,
    bloodPressureMean,
    cholesterolRatio,
    ageRisk,
    lifestyleRisk,
    familyRisk,
    smokingScore,
    alcoholScore,
    exerciseScore,
    sleepScore,
    stressScore,
    dietScore,
  };
}

// Heart Disease Risk Prediction (Simulated Logistic Regression)
function predictHeartDiseaseRisk(input: HealthInput): RiskPrediction {
  const features = engineerFeatures(input);
  const factors: string[] = [];

  // Weighted risk calculation (simulating trained model coefficients)
  let riskScore = 0;

  // Age factor
  riskScore += features.ageRisk * 15;
  if (input.age > 45) factors.push("Age above 45");

  // BMI factor
  if (features.bmi > 25) {
    riskScore += (features.bmi - 25) * 2;
    factors.push("Elevated BMI");
  }

  // Blood pressure
  if (input.bloodPressureSystolic > 130) {
    riskScore += (input.bloodPressureSystolic - 130) * 0.3;
    factors.push("High blood pressure");
  }

  // Cholesterol
  if (features.cholesterolRatio > 4) {
    riskScore += (features.cholesterolRatio - 4) * 5;
    factors.push("Poor cholesterol ratio");
  }
  if (input.cholesterolLDL > 130) {
    riskScore += (input.cholesterolLDL - 130) * 0.1;
    factors.push("High LDL cholesterol");
  }

  // Smoking
  if (input.smokingStatus === "current") {
    riskScore += 20;
    factors.push("Current smoker");
  } else if (input.smokingStatus === "former") {
    riskScore += 8;
    factors.push("Former smoker");
  }

  // Lifestyle factors
  riskScore += features.lifestyleRisk * 20;
  if (features.exerciseScore > 0.5) factors.push("Sedentary lifestyle");
  if (features.stressScore > 0.5) factors.push("High stress levels");

  // Family history
  if (input.familyHeartDisease) {
    riskScore += 15;
    factors.push("Family history of heart disease");
  }

  // Gender adjustment
  if (input.gender === "male") riskScore *= 1.1;

  riskScore = Math.min(Math.max(riskScore, 0), 100);

  return {
    condition: "Heart Disease",
    riskLevel: riskScore < 30 ? "low" : riskScore < 60 ? "medium" : "high",
    riskScore: Math.round(riskScore),
    confidence: 85 + Math.random() * 10,
    factors: factors.slice(0, 5),
  };
}

// Diabetes Risk Prediction (Simulated Random Forest)
function predictDiabetesRisk(input: HealthInput): RiskPrediction {
  const features = engineerFeatures(input);
  const factors: string[] = [];

  let riskScore = 0;

  // Blood sugar levels (most important for diabetes)
  if (input.bloodSugarFasting > 100) {
    riskScore += (input.bloodSugarFasting - 100) * 0.8;
    factors.push("Elevated fasting blood sugar");
  }
  if (input.bloodSugarHbA1c > 5.7) {
    riskScore += (input.bloodSugarHbA1c - 5.7) * 15;
    factors.push("Elevated HbA1c levels");
  }

  // BMI (strong predictor for Type 2)
  if (features.bmi > 25) {
    riskScore += (features.bmi - 25) * 3;
    factors.push("Overweight/Obese BMI");
  }

  // Age
  riskScore += features.ageRisk * 10;
  if (input.age > 40) factors.push("Age above 40");

  // Diet
  if (input.dietType === "high-sugar") {
    riskScore += 15;
    factors.push("High sugar diet");
  }

  // Physical activity
  if (input.exerciseFrequency === "sedentary") {
    riskScore += 12;
    factors.push("Lack of physical activity");
  }

  // Family history
  if (input.familyDiabetes) {
    riskScore += 20;
    factors.push("Family history of diabetes");
  }

  // Blood pressure (associated with metabolic syndrome)
  if (input.bloodPressureSystolic > 140) {
    riskScore += 5;
    factors.push("Hypertension");
  }

  riskScore = Math.min(Math.max(riskScore, 0), 100);

  return {
    condition: "Type 2 Diabetes",
    riskLevel: riskScore < 30 ? "low" : riskScore < 60 ? "medium" : "high",
    riskScore: Math.round(riskScore),
    confidence: 82 + Math.random() * 12,
    factors: factors.slice(0, 5),
  };
}

// Hypertension Risk Prediction
function predictHypertensionRisk(input: HealthInput): RiskPrediction {
  const features = engineerFeatures(input);
  const factors: string[] = [];

  let riskScore = 0;

  // Current blood pressure
  if (input.bloodPressureSystolic > 120) {
    riskScore += (input.bloodPressureSystolic - 120) * 1.2;
    factors.push("Elevated systolic pressure");
  }
  if (input.bloodPressureDiastolic > 80) {
    riskScore += (input.bloodPressureDiastolic - 80) * 1.5;
    factors.push("Elevated diastolic pressure");
  }

  // BMI
  if (features.bmi > 25) {
    riskScore += (features.bmi - 25) * 2;
    factors.push("Excess body weight");
  }

  // Sodium/diet
  if (input.dietType === "high-fat") {
    riskScore += 10;
    factors.push("Unhealthy diet patterns");
  }

  // Stress
  if (input.stressLevel === "high") {
    riskScore += 12;
    factors.push("High stress levels");
  }

  // Alcohol
  if (input.alcoholConsumption === "heavy") {
    riskScore += 15;
    factors.push("Heavy alcohol consumption");
  }

  // Age
  riskScore += features.ageRisk * 12;

  // Family history
  if (input.familyHypertension) {
    riskScore += 15;
    factors.push("Family history of hypertension");
  }

  // Exercise
  if (input.exerciseFrequency === "sedentary") {
    riskScore += 8;
    factors.push("Physical inactivity");
  }

  riskScore = Math.min(Math.max(riskScore, 0), 100);

  return {
    condition: "Hypertension",
    riskLevel: riskScore < 30 ? "low" : riskScore < 60 ? "medium" : "high",
    riskScore: Math.round(riskScore),
    confidence: 88 + Math.random() * 8,
    factors: factors.slice(0, 5),
  };
}

// Metabolic Syndrome Risk
function predictMetabolicSyndromeRisk(input: HealthInput): RiskPrediction {
  const features = engineerFeatures(input);
  const factors: string[] = [];

  let riskScore = 0;

  // Waist circumference approximation from BMI
  if (features.bmi > 25) {
    riskScore += (features.bmi - 25) * 3;
    factors.push("Abdominal obesity indicator");
  }

  // High triglycerides (approximated from cholesterol)
  if (input.cholesterolTotal > 200) {
    riskScore += 10;
    factors.push("Elevated lipid levels");
  }

  // Low HDL
  if (input.cholesterolHDL < 40) {
    riskScore += 15;
    factors.push("Low HDL cholesterol");
  }

  // Blood pressure
  if (input.bloodPressureSystolic > 130 || input.bloodPressureDiastolic > 85) {
    riskScore += 12;
    factors.push("Elevated blood pressure");
  }

  // Fasting glucose
  if (input.bloodSugarFasting > 100) {
    riskScore += 15;
    factors.push("Elevated fasting glucose");
  }

  // Lifestyle
  if (input.exerciseFrequency === "sedentary") {
    riskScore += 10;
    factors.push("Sedentary lifestyle");
  }

  riskScore = Math.min(Math.max(riskScore, 0), 100);

  return {
    condition: "Metabolic Syndrome",
    riskLevel: riskScore < 30 ? "low" : riskScore < 60 ? "medium" : "high",
    riskScore: Math.round(riskScore),
    confidence: 80 + Math.random() * 10,
    factors: factors.slice(0, 5),
  };
}

// Generate Personalized Recommendations
function generateRecommendations(
  input: HealthInput,
  predictions: RiskPrediction[]
): HealthRecommendation[] {
  const recommendations: HealthRecommendation[] = [];
  const features = engineerFeatures(input);

  // Diet Recommendations
  if (
    predictions.some((p) => p.riskLevel !== "low") ||
    features.bmi > 25 ||
    input.dietType !== "balanced"
  ) {
    const dietPriority =
      predictions.find((p) => p.condition === "Type 2 Diabetes")?.riskLevel ===
      "high"
        ? "high"
        : "medium";

    recommendations.push({
      category: "diet",
      priority: dietPriority,
      title: "Optimize Your Diet",
      description:
        "A balanced diet can significantly reduce your health risks and improve overall wellbeing.",
      actions: [
        "Increase fiber intake with whole grains and vegetables",
        "Limit processed foods and added sugars",
        "Include omega-3 rich foods like fish and walnuts",
        "Control portion sizes at each meal",
        "Stay hydrated with 8+ glasses of water daily",
      ],
      icon: "utensils",
    });
  }

  // Exercise Recommendations
  if (
    input.exerciseFrequency === "sedentary" ||
    input.exerciseFrequency === "light"
  ) {
    recommendations.push({
      category: "exercise",
      priority:
        predictions.find((p) => p.condition === "Heart Disease")?.riskLevel ===
        "high"
          ? "high"
          : "medium",
      title: "Increase Physical Activity",
      description:
        "Regular exercise strengthens your heart, improves blood sugar control, and reduces stress.",
      actions: [
        "Start with 30 minutes of brisk walking daily",
        "Gradually add strength training 2-3 times per week",
        "Take breaks from sitting every hour",
        "Consider activities you enjoy: swimming, cycling, dancing",
        "Set achievable weekly exercise goals",
      ],
      icon: "dumbbell",
    });
  }

  // Smoking Cessation
  if (input.smokingStatus === "current") {
    recommendations.push({
      category: "lifestyle",
      priority: "high",
      title: "Quit Smoking",
      description:
        "Smoking is a major risk factor for heart disease, stroke, and numerous cancers. Quitting now will immediately benefit your health.",
      actions: [
        "Set a quit date within the next two weeks",
        "Talk to your doctor about nicotine replacement therapy",
        "Identify triggers and develop coping strategies",
        "Join a support group or quit-smoking program",
        "Remove cigarettes and ashtrays from your environment",
      ],
      icon: "cigarette-off",
    });
  }

  // Stress Management
  if (input.stressLevel === "high") {
    recommendations.push({
      category: "lifestyle",
      priority: "medium",
      title: "Manage Stress Levels",
      description:
        "Chronic stress contributes to high blood pressure, heart disease, and mental health issues.",
      actions: [
        "Practice mindfulness meditation for 10 minutes daily",
        "Try deep breathing exercises when feeling stressed",
        "Maintain a consistent sleep schedule",
        "Consider yoga or tai chi for relaxation",
        "Talk to a mental health professional if needed",
      ],
      icon: "heart-pulse",
    });
  }

  // Sleep Recommendations
  if (input.sleepHours < 7 || input.sleepHours > 9) {
    recommendations.push({
      category: "lifestyle",
      priority: "medium",
      title: "Improve Sleep Quality",
      description:
        "Proper sleep is essential for metabolic health, immune function, and mental clarity.",
      actions: [
        "Aim for 7-8 hours of sleep per night",
        "Maintain a consistent sleep schedule",
        "Create a dark, quiet sleeping environment",
        "Avoid screens 1 hour before bedtime",
        "Limit caffeine after 2 PM",
      ],
      icon: "moon",
    });
  }

  // Medical Checkups
  const highRiskConditions = predictions.filter((p) => p.riskLevel === "high");
  if (highRiskConditions.length > 0 || input.age > 40) {
    recommendations.push({
      category: "medical",
      priority: "high",
      title: "Schedule Medical Checkups",
      description:
        "Regular medical monitoring is crucial for early detection and prevention of chronic diseases.",
      actions: [
        "Schedule an annual physical examination",
        "Get blood work done every 6-12 months",
        "Monitor blood pressure regularly at home",
        "Discuss your risk factors with your doctor",
        "Stay up to date on recommended screenings",
      ],
      icon: "stethoscope",
    });
  }

  // Alcohol Moderation
  if (input.alcoholConsumption === "heavy") {
    recommendations.push({
      category: "lifestyle",
      priority: "high",
      title: "Moderate Alcohol Intake",
      description:
        "Excessive alcohol consumption increases the risk of liver disease, hypertension, and other health issues.",
      actions: [
        "Limit to 1-2 drinks per day maximum",
        "Have alcohol-free days each week",
        "Choose lower-alcohol alternatives",
        "Never drink on an empty stomach",
        "Seek help if you struggle to cut back",
      ],
      icon: "wine-off",
    });
  }

  // Blood Pressure Control
  if (
    input.bloodPressureSystolic > 130 ||
    input.bloodPressureDiastolic > 85
  ) {
    recommendations.push({
      category: "medical",
      priority: "high",
      title: "Control Blood Pressure",
      description:
        "Managing blood pressure is crucial for preventing stroke, heart attack, and kidney disease.",
      actions: [
        "Reduce sodium intake to less than 2,300mg daily",
        "Increase potassium-rich foods in your diet",
        "Exercise regularly to strengthen your heart",
        "Monitor blood pressure at home weekly",
        "Take prescribed medications as directed",
      ],
      icon: "activity",
    });
  }

  // Weight Management
  if (features.bmi > 25) {
    recommendations.push({
      category: "lifestyle",
      priority:
        features.bmi > 30 ? "high" : "medium",
      title: "Achieve Healthy Weight",
      description:
        "Maintaining a healthy weight reduces risk for diabetes, heart disease, and joint problems.",
      actions: [
        "Set realistic weight loss goals (1-2 lbs/week)",
        "Track your food intake using an app",
        "Focus on whole, unprocessed foods",
        "Combine diet changes with regular exercise",
        "Consider working with a nutritionist",
      ],
      icon: "scale",
    });
  }

  return recommendations.slice(0, 8);
}

// Generate AI Meal Plan
function generateMealPlan(
  input: HealthInput,
  predictions: RiskPrediction[]
): DailyMealPlan {
  const features = engineerFeatures(input);
  const hasDiabetesRisk =
    predictions.find((p) => p.condition === "Type 2 Diabetes")?.riskLevel !==
    "low";
  const hasHeartRisk =
    predictions.find((p) => p.condition === "Heart Disease")?.riskLevel !==
    "low";

  // Calculate target calories based on goals
  const baseCalories = input.gender === "male" ? 2200 : 1800;
  const calorieAdjustment = features.bmi > 25 ? -300 : 0;
  const targetCalories = baseCalories + calorieAdjustment;

  const breakfast: MealPlan = hasDiabetesRisk
    ? {
        name: "Low-Glycemic Power Bowl",
        calories: Math.round(targetCalories * 0.25),
        protein: 20,
        carbs: 35,
        fat: 12,
        ingredients: [
          "Steel-cut oatmeal",
          "Mixed berries",
          "Chia seeds",
          "Almonds",
          "Cinnamon",
          "Unsweetened almond milk",
        ],
        benefits: [
          "Stabilizes blood sugar",
          "High fiber content",
          "Antioxidant-rich",
        ],
      }
    : {
        name: "Mediterranean Breakfast",
        calories: Math.round(targetCalories * 0.25),
        protein: 18,
        carbs: 40,
        fat: 15,
        ingredients: [
          "Whole grain toast",
          "Avocado",
          "Poached eggs",
          "Cherry tomatoes",
          "Olive oil",
          "Fresh herbs",
        ],
        benefits: ["Heart-healthy fats", "Complete protein", "Anti-inflammatory"],
      };

  const lunch: MealPlan = hasHeartRisk
    ? {
        name: "Heart-Healthy Salmon Salad",
        calories: Math.round(targetCalories * 0.35),
        protein: 35,
        carbs: 25,
        fat: 18,
        ingredients: [
          "Grilled salmon",
          "Mixed greens",
          "Quinoa",
          "Walnuts",
          "Olive oil dressing",
          "Lemon",
        ],
        benefits: ["Omega-3 fatty acids", "Lean protein", "Heart-protective"],
      }
    : {
        name: "Grilled Chicken Buddha Bowl",
        calories: Math.round(targetCalories * 0.35),
        protein: 32,
        carbs: 45,
        fat: 14,
        ingredients: [
          "Grilled chicken breast",
          "Brown rice",
          "Roasted vegetables",
          "Chickpeas",
          "Tahini dressing",
          "Fresh spinach",
        ],
        benefits: ["Balanced macros", "Fiber-rich", "Sustained energy"],
      };

  const dinner: MealPlan = {
    name:
      features.bmi > 25
        ? "Light Mediterranean Dinner"
        : "Balanced Protein Dinner",
    calories: Math.round(targetCalories * 0.3),
    protein: 28,
    carbs: features.bmi > 25 ? 20 : 35,
    fat: 12,
    ingredients:
      features.bmi > 25
        ? [
            "Grilled fish",
            "Steamed vegetables",
            "Cauliflower rice",
            "Lemon herb sauce",
            "Side salad",
          ]
        : [
            "Lean beef or tofu",
            "Sweet potato",
            "Steamed broccoli",
            "Olive oil",
            "Garlic herbs",
          ],
    benefits:
      features.bmi > 25
        ? ["Low calorie", "High protein", "Weight management"]
        : ["Muscle recovery", "Complex carbs", "Nutrient dense"],
  };

  const snacks: MealPlan[] = [
    {
      name: "Mid-Morning Snack",
      calories: Math.round(targetCalories * 0.05),
      protein: 5,
      carbs: 15,
      fat: 8,
      ingredients: ["Greek yogurt", "Handful of almonds", "Fresh berries"],
      benefits: ["Protein boost", "Healthy fats", "Antioxidants"],
    },
    {
      name: "Afternoon Snack",
      calories: Math.round(targetCalories * 0.05),
      protein: 4,
      carbs: 12,
      fat: 6,
      ingredients: ["Apple slices", "Almond butter", "Celery sticks"],
      benefits: ["Fiber", "Sustained energy", "Natural sugars"],
    },
  ];

  return { breakfast, lunch, dinner, snacks };
}

// Main Assessment Function
export function assessHealth(input: HealthInput): HealthAssessment {
  const bmi = calculateBMI(input.weight, input.height);
  const bmiCategory = getBMICategory(bmi);

  // Run all prediction models
  const predictions: RiskPrediction[] = [
    predictHeartDiseaseRisk(input),
    predictDiabetesRisk(input),
    predictHypertensionRisk(input),
    predictMetabolicSyndromeRisk(input),
  ];

  // Calculate overall risk
  const avgScore =
    predictions.reduce((sum, p) => sum + p.riskScore, 0) / predictions.length;
  const highRiskCount = predictions.filter((p) => p.riskLevel === "high").length;

  const overallRisk: "low" | "medium" | "high" =
    highRiskCount >= 2 || avgScore >= 60
      ? "high"
      : highRiskCount >= 1 || avgScore >= 35
        ? "medium"
        : "low";

  // Generate recommendations and meal plan
  const recommendations = generateRecommendations(input, predictions);
  const mealPlan = generateMealPlan(input, predictions);

  // Generate summary
  const summary = generateSummary(input, predictions, overallRisk, bmi);

  return {
    overallRisk,
    overallScore: Math.round(avgScore),
    predictions,
    recommendations,
    mealPlan,
    bmi: Math.round(bmi * 10) / 10,
    bmiCategory,
    summary,
  };
}

function generateSummary(
  input: HealthInput,
  predictions: RiskPrediction[],
  overallRisk: string,
  bmi: number
): string {
  const highRisks = predictions.filter((p) => p.riskLevel === "high");
  const mediumRisks = predictions.filter((p) => p.riskLevel === "medium");

  let summary = `Based on your health profile, your overall health risk is ${overallRisk}. `;

  if (highRisks.length > 0) {
    summary += `You have elevated risk for ${highRisks.map((p) => p.condition).join(" and ")}. `;
  }

  if (bmi > 25) {
    summary += `Your BMI of ${bmi.toFixed(1)} indicates you are ${getBMICategory(bmi).toLowerCase()}, which contributes to several risk factors. `;
  }

  if (input.smokingStatus === "current") {
    summary += "Smoking cessation should be a top priority. ";
  }

  if (overallRisk === "low") {
    summary +=
      "Continue maintaining your healthy lifestyle to keep your risk low.";
  } else {
    summary +=
      "Following the personalized recommendations can help reduce your health risks significantly.";
  }

  return summary;
}
