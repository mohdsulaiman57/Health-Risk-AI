"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Heart,
  Activity,
  Utensils,
  Moon,
  Dumbbell,
  Stethoscope,
  Scale,
  AlertTriangle,
  CheckCircle2,
  Info,
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  Minus,
  Sparkles,
} from "lucide-react";
import type { HealthAssessment, RiskPrediction, HealthRecommendation } from "@/lib/health-types";
import { RiskChart } from "./risk-chart";
import { MealPlanCard } from "./meal-plan-card";

interface HealthDashboardProps {
  assessment: HealthAssessment;
  onReset: () => void;
}

const getRiskColor = (level: string) => {
  switch (level) {
    case "low":
      return "text-emerald-500";
    case "medium":
      return "text-amber-500";
    case "high":
      return "text-red-500";
    default:
      return "text-muted-foreground";
  }
};

const getRiskBgColor = (level: string) => {
  switch (level) {
    case "low":
      return "bg-emerald-500/10 border-emerald-500/20";
    case "medium":
      return "bg-amber-500/10 border-amber-500/20";
    case "high":
      return "bg-red-500/10 border-red-500/20";
    default:
      return "bg-muted";
  }
};

const getIcon = (iconName: string) => {
  const icons: Record<string, React.ComponentType<{ className?: string }>> = {
    utensils: Utensils,
    dumbbell: Dumbbell,
    "heart-pulse": Activity,
    moon: Moon,
    stethoscope: Stethoscope,
    activity: Activity,
    scale: Scale,
    "cigarette-off": AlertTriangle,
    "wine-off": AlertTriangle,
  };
  return icons[iconName] || Info;
};

const RiskTrendIcon = ({ score }: { score: number }) => {
  if (score < 30) return <TrendingDown className="w-4 h-4 text-emerald-500" />;
  if (score < 60) return <Minus className="w-4 h-4 text-amber-500" />;
  return <TrendingUp className="w-4 h-4 text-red-500" />;
};

export function HealthDashboard({ assessment, onReset }: HealthDashboardProps) {
  return (
    <div className="space-y-6">
      {/* Back Button */}
      <Button variant="ghost" onClick={onReset} className="gap-2 mb-4">
        <ArrowLeft className="w-4 h-4" />
        New Assessment
      </Button>

      {/* Overall Health Score */}
      <Card className={`border-2 ${getRiskBgColor(assessment.overallRisk)}`}>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Heart className={`w-6 h-6 ${getRiskColor(assessment.overallRisk)}`} />
                <h2 className="text-2xl font-bold">Overall Health Risk</h2>
              </div>
              <Badge
                variant="outline"
                className={`text-lg px-4 py-1 ${getRiskColor(assessment.overallRisk)} ${getRiskBgColor(assessment.overallRisk)}`}
              >
                {assessment.overallRisk.toUpperCase()} RISK
              </Badge>
            </div>
            <div className="text-center">
              <div className={`text-5xl font-bold ${getRiskColor(assessment.overallRisk)}`}>
                {assessment.overallScore}
              </div>
              <p className="text-sm text-muted-foreground">Risk Score</p>
            </div>
          </div>
          <p className="mt-4 text-muted-foreground">{assessment.summary}</p>
        </CardContent>
      </Card>

      {/* BMI Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Scale className="w-5 h-5 text-primary" />
              <div>
                <p className="font-medium">Body Mass Index (BMI)</p>
                <p className="text-sm text-muted-foreground">{assessment.bmiCategory}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold">{assessment.bmi}</p>
              <p className="text-sm text-muted-foreground">kg/m²</p>
            </div>
          </div>
          <div className="mt-4">
            <div className="h-2 rounded-full bg-gradient-to-r from-blue-500 via-emerald-500 via-amber-500 to-red-500 relative">
              <div
                className="absolute w-3 h-3 bg-foreground rounded-full -top-0.5 transform -translate-x-1/2 border-2 border-background"
                style={{ left: `${Math.min(Math.max((assessment.bmi - 15) / 25 * 100, 0), 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>Underweight</span>
              <span>Normal</span>
              <span>Overweight</span>
              <span>Obese</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs for different sections */}
      <Tabs defaultValue="risks" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="risks">Risk Analysis</TabsTrigger>
          <TabsTrigger value="recommendations">Recommendations</TabsTrigger>
          <TabsTrigger value="mealplan">Meal Plan</TabsTrigger>
        </TabsList>

        {/* Risk Analysis Tab */}
        <TabsContent value="risks" className="space-y-4 mt-4">
          <RiskChart predictions={assessment.predictions} />
          
          <div className="grid gap-4 md:grid-cols-2">
            {assessment.predictions.map((prediction) => (
              <RiskCard key={prediction.condition} prediction={prediction} />
            ))}
          </div>
        </TabsContent>

        {/* Recommendations Tab */}
        <TabsContent value="recommendations" className="space-y-4 mt-4">
          <div className="grid gap-4">
            {assessment.recommendations.map((rec, index) => (
              <RecommendationCard key={index} recommendation={rec} />
            ))}
          </div>
        </TabsContent>

        {/* Meal Plan Tab */}
        <TabsContent value="mealplan" className="space-y-4 mt-4">
          {assessment.mealPlan && (
            <div className="space-y-4">
              <Card className="border-2 border-emerald-500/20 bg-emerald-500/5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-emerald-500" />
                    AI-Generated Personalized Meal Plan
                  </CardTitle>
                  <CardDescription>
                    Based on your health profile and risk factors, we&apos;ve created a customized daily meal plan.
                  </CardDescription>
                </CardHeader>
              </Card>
              
              <div className="grid gap-4 md:grid-cols-2">
                <MealPlanCard meal={assessment.mealPlan.breakfast} mealType="Breakfast" />
                <MealPlanCard meal={assessment.mealPlan.lunch} mealType="Lunch" />
                <MealPlanCard meal={assessment.mealPlan.dinner} mealType="Dinner" />
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Healthy Snacks</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {assessment.mealPlan.snacks.map((snack, index) => (
                      <div key={index} className="p-3 rounded-lg bg-muted/50">
                        <p className="font-medium">{snack.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {snack.calories} cal • {snack.ingredients.join(", ")}
                        </p>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}

function RiskCard({ prediction }: { prediction: RiskPrediction }) {
  return (
    <Card className={`border ${getRiskBgColor(prediction.riskLevel)}`}>
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <RiskTrendIcon score={prediction.riskScore} />
            {prediction.condition}
          </CardTitle>
          <Badge
            variant="outline"
            className={`${getRiskColor(prediction.riskLevel)} ${getRiskBgColor(prediction.riskLevel)}`}
          >
            {prediction.riskLevel}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Risk Score</span>
              <span className={`font-medium ${getRiskColor(prediction.riskLevel)}`}>
                {prediction.riskScore}%
              </span>
            </div>
            <Progress
              value={prediction.riskScore}
              className="h-2"
            />
          </div>
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Info className="w-3 h-3" />
            <span>Model Confidence: {prediction.confidence.toFixed(1)}%</span>
          </div>
          {prediction.factors.length > 0 && (
            <div className="space-y-1">
              <p className="text-sm font-medium">Contributing Factors:</p>
              <ul className="text-sm text-muted-foreground space-y-1">
                {prediction.factors.map((factor, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <AlertTriangle className="w-3 h-3 text-amber-500" />
                    {factor}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function RecommendationCard({ recommendation }: { recommendation: HealthRecommendation }) {
  const Icon = getIcon(recommendation.icon);
  const priorityColors = {
    low: "border-blue-500/20 bg-blue-500/5",
    medium: "border-amber-500/20 bg-amber-500/5",
    high: "border-red-500/20 bg-red-500/5",
  };

  return (
    <Card className={`border ${priorityColors[recommendation.priority]}`}>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg flex items-center gap-2">
            <Icon className="w-5 h-5 text-primary" />
            {recommendation.title}
          </CardTitle>
          <Badge
            variant="outline"
            className={
              recommendation.priority === "high"
                ? "bg-red-500/10 text-red-500 border-red-500/20"
                : recommendation.priority === "medium"
                  ? "bg-amber-500/10 text-amber-500 border-amber-500/20"
                  : "bg-blue-500/10 text-blue-500 border-blue-500/20"
            }
          >
            {recommendation.priority} priority
          </Badge>
        </div>
        <CardDescription>{recommendation.description}</CardDescription>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {recommendation.actions.map((action, index) => (
            <li key={index} className="flex items-start gap-2 text-sm">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
              <span>{action}</span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
