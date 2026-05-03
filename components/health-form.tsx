"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import {
  User,
  Heart,
  Activity,
  Utensils,
  Users,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";
import type { HealthInput, HealthAssessment } from "@/lib/health-types";

interface HealthFormProps {
  onAssessment: (assessment: HealthAssessment) => void;
}

const steps = [
  { id: 1, title: "Demographics", icon: User },
  { id: 2, title: "Blood Reports", icon: Heart },
  { id: 3, title: "Lifestyle", icon: Activity },
  { id: 4, title: "Diet & Habits", icon: Utensils },
  { id: 5, title: "Family History", icon: Users },
];

export function HealthForm({ onAssessment }: HealthFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<Partial<HealthInput>>({
    age: 35,
    gender: "male",
    height: 170,
    weight: 70,
    bloodPressureSystolic: 120,
    bloodPressureDiastolic: 80,
    cholesterolTotal: 200,
    cholesterolHDL: 50,
    cholesterolLDL: 120,
    bloodSugarFasting: 90,
    bloodSugarHbA1c: 5.5,
    smokingStatus: "never",
    alcoholConsumption: "none",
    exerciseFrequency: "moderate",
    sleepHours: 7,
    stressLevel: "moderate",
    dietType: "balanced",
    familyHeartDisease: false,
    familyDiabetes: false,
    familyHypertension: false,
  });

  const updateField = <K extends keyof HealthInput>(
    field: K,
    value: HealthInput[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Assessment failed");
      }

      const assessment = await response.json();
      onAssessment(assessment);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const nextStep = () => setCurrentStep((s) => Math.min(s + 1, 5));
  const prevStep = () => setCurrentStep((s) => Math.max(s - 1, 1));

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((step, index) => {
          const Icon = step.icon;
          const isActive = currentStep === step.id;
          const isCompleted = currentStep > step.id;
          return (
            <div key={step.id} className="flex items-center">
              <div
                className={`flex items-center justify-center w-10 h-10 rounded-full transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : isCompleted
                      ? "bg-emerald-500 text-white"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                <Icon className="w-5 h-5" />
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`w-12 sm:w-20 h-1 mx-2 rounded ${
                    isCompleted ? "bg-emerald-500" : "bg-muted"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <Card className="border-2">
        <CardHeader className="bg-muted/50 border-b">
          <CardTitle className="flex items-center gap-2">
            {(() => {
              const Icon = steps[currentStep - 1].icon;
              return <Icon className="w-5 h-5 text-primary" />;
            })()}
            {steps[currentStep - 1].title}
          </CardTitle>
          <CardDescription>
            Step {currentStep} of {steps.length}
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6">
          {/* Step 1: Demographics */}
          {currentStep === 1 && (
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="age">Age (years)</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => updateField("age", Number(e.target.value))}
                  min={18}
                  max={100}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="gender">Gender</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(v) =>
                    updateField("gender", v as HealthInput["gender"])
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="height">Height (cm)</Label>
                <Input
                  id="height"
                  type="number"
                  value={formData.height}
                  onChange={(e) =>
                    updateField("height", Number(e.target.value))
                  }
                  min={100}
                  max={250}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="weight">Weight (kg)</Label>
                <Input
                  id="weight"
                  type="number"
                  value={formData.weight}
                  onChange={(e) =>
                    updateField("weight", Number(e.target.value))
                  }
                  min={30}
                  max={300}
                />
              </div>
            </div>
          )}

          {/* Step 2: Blood Reports */}
          {currentStep === 2 && (
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Blood Pressure - Systolic (mmHg)</Label>
                <Input
                  type="number"
                  value={formData.bloodPressureSystolic}
                  onChange={(e) =>
                    updateField(
                      "bloodPressureSystolic",
                      Number(e.target.value)
                    )
                  }
                  min={80}
                  max={200}
                />
              </div>
              <div className="space-y-2">
                <Label>Blood Pressure - Diastolic (mmHg)</Label>
                <Input
                  type="number"
                  value={formData.bloodPressureDiastolic}
                  onChange={(e) =>
                    updateField(
                      "bloodPressureDiastolic",
                      Number(e.target.value)
                    )
                  }
                  min={50}
                  max={130}
                />
              </div>
              <div className="space-y-2">
                <Label>Total Cholesterol (mg/dL)</Label>
                <Input
                  type="number"
                  value={formData.cholesterolTotal}
                  onChange={(e) =>
                    updateField("cholesterolTotal", Number(e.target.value))
                  }
                  min={100}
                  max={400}
                />
              </div>
              <div className="space-y-2">
                <Label>HDL Cholesterol (mg/dL)</Label>
                <Input
                  type="number"
                  value={formData.cholesterolHDL}
                  onChange={(e) =>
                    updateField("cholesterolHDL", Number(e.target.value))
                  }
                  min={20}
                  max={100}
                />
              </div>
              <div className="space-y-2">
                <Label>LDL Cholesterol (mg/dL)</Label>
                <Input
                  type="number"
                  value={formData.cholesterolLDL}
                  onChange={(e) =>
                    updateField("cholesterolLDL", Number(e.target.value))
                  }
                  min={40}
                  max={250}
                />
              </div>
              <div className="space-y-2">
                <Label>Fasting Blood Sugar (mg/dL)</Label>
                <Input
                  type="number"
                  value={formData.bloodSugarFasting}
                  onChange={(e) =>
                    updateField("bloodSugarFasting", Number(e.target.value))
                  }
                  min={50}
                  max={300}
                />
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label>HbA1c (%)</Label>
                <Input
                  type="number"
                  step="0.1"
                  value={formData.bloodSugarHbA1c}
                  onChange={(e) =>
                    updateField("bloodSugarHbA1c", Number(e.target.value))
                  }
                  min={4}
                  max={15}
                />
              </div>
            </div>
          )}

          {/* Step 3: Lifestyle */}
          {currentStep === 3 && (
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Smoking Status</Label>
                <Select
                  value={formData.smokingStatus}
                  onValueChange={(v) =>
                    updateField(
                      "smokingStatus",
                      v as HealthInput["smokingStatus"]
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="never">Never Smoked</SelectItem>
                    <SelectItem value="former">Former Smoker</SelectItem>
                    <SelectItem value="current">Current Smoker</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Alcohol Consumption</Label>
                <Select
                  value={formData.alcoholConsumption}
                  onValueChange={(v) =>
                    updateField(
                      "alcoholConsumption",
                      v as HealthInput["alcoholConsumption"]
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="heavy">Heavy</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Exercise Frequency</Label>
                <Select
                  value={formData.exerciseFrequency}
                  onValueChange={(v) =>
                    updateField(
                      "exerciseFrequency",
                      v as HealthInput["exerciseFrequency"]
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sedentary">Sedentary (No exercise)</SelectItem>
                    <SelectItem value="light">Light (1-2 days/week)</SelectItem>
                    <SelectItem value="moderate">Moderate (3-4 days/week)</SelectItem>
                    <SelectItem value="active">Active (5+ days/week)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Stress Level</Label>
                <Select
                  value={formData.stressLevel}
                  onValueChange={(v) =>
                    updateField(
                      "stressLevel",
                      v as HealthInput["stressLevel"]
                    )
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="moderate">Moderate</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-4 sm:col-span-2">
                <Label>
                  Sleep Hours per Night: {formData.sleepHours} hours
                </Label>
                <Slider
                  value={[formData.sleepHours || 7]}
                  onValueChange={(v) => updateField("sleepHours", v[0])}
                  min={3}
                  max={12}
                  step={0.5}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>3 hrs</span>
                  <span>7-8 hrs (ideal)</span>
                  <span>12 hrs</span>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Diet */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label>Diet Type</Label>
                <Select
                  value={formData.dietType}
                  onValueChange={(v) =>
                    updateField("dietType", v as HealthInput["dietType"])
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="balanced">Balanced Diet</SelectItem>
                    <SelectItem value="high-fat">High Fat Diet</SelectItem>
                    <SelectItem value="high-sugar">High Sugar Diet</SelectItem>
                    <SelectItem value="vegetarian">Vegetarian</SelectItem>
                    <SelectItem value="vegan">Vegan</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="p-4 rounded-lg bg-muted/50">
                <h4 className="font-medium mb-2">Diet Information</h4>
                <p className="text-sm text-muted-foreground">
                  Your diet plays a crucial role in your health. A balanced
                  diet includes adequate protein, fiber, healthy fats, and
                  limits processed foods and added sugars.
                </p>
              </div>
            </div>
          )}

          {/* Step 5: Family History */}
          {currentStep === 5 && (
            <div className="space-y-6">
              <p className="text-sm text-muted-foreground">
                Family history can significantly impact your health risk. Select
                any conditions that run in your immediate family (parents,
                siblings, grandparents).
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-4 rounded-lg border">
                  <Checkbox
                    id="heartDisease"
                    checked={formData.familyHeartDisease}
                    onCheckedChange={(checked) =>
                      updateField("familyHeartDisease", checked as boolean)
                    }
                  />
                  <div>
                    <Label htmlFor="heartDisease" className="font-medium">
                      Heart Disease
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Heart attack, coronary artery disease, or heart failure
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 rounded-lg border">
                  <Checkbox
                    id="diabetes"
                    checked={formData.familyDiabetes}
                    onCheckedChange={(checked) =>
                      updateField("familyDiabetes", checked as boolean)
                    }
                  />
                  <div>
                    <Label htmlFor="diabetes" className="font-medium">
                      Diabetes
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Type 1 or Type 2 diabetes
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-4 rounded-lg border">
                  <Checkbox
                    id="hypertension"
                    checked={formData.familyHypertension}
                    onCheckedChange={(checked) =>
                      updateField("familyHypertension", checked as boolean)
                    }
                  />
                  <div>
                    <Label htmlFor="hypertension" className="font-medium">
                      Hypertension
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      High blood pressure requiring medication
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={prevStep}
              disabled={currentStep === 1}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Previous
            </Button>
            {currentStep < 5 ? (
              <Button onClick={nextStep} className="gap-2">
                Next
                <ArrowRight className="w-4 h-4" />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={isLoading}
                className="gap-2 bg-emerald-600 hover:bg-emerald-700"
              >
                {isLoading ? (
                  <>
                    <Spinner className="w-4 h-4" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    Get Health Assessment
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
