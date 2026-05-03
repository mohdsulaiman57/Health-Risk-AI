"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Flame, Beef, Wheat, Droplet, Check } from "lucide-react";
import type { MealPlan } from "@/lib/health-types";

interface MealPlanCardProps {
  meal: MealPlan;
  mealType: string;
}

const mealTimeIcons: Record<string, string> = {
  Breakfast: "🌅",
  Lunch: "☀️",
  Dinner: "🌙",
};

export function MealPlanCard({ meal, mealType }: MealPlanCardProps) {
  return (
    <Card className="overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border-b">
        <CardTitle className="flex items-center justify-between">
          <span className="flex items-center gap-2">
            <span className="text-2xl">{mealTimeIcons[mealType]}</span>
            {mealType}
          </span>
          <Badge variant="secondary" className="gap-1">
            <Flame className="w-3 h-3 text-orange-500" />
            {meal.calories} cal
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 space-y-4">
        <div>
          <h4 className="font-semibold text-lg">{meal.name}</h4>
        </div>

        {/* Macros */}
        <div className="grid grid-cols-3 gap-2">
          <div className="flex items-center gap-1.5 p-2 rounded-lg bg-red-500/10">
            <Beef className="w-4 h-4 text-red-500" />
            <div className="text-xs">
              <p className="font-medium">{meal.protein}g</p>
              <p className="text-muted-foreground">Protein</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 p-2 rounded-lg bg-amber-500/10">
            <Wheat className="w-4 h-4 text-amber-500" />
            <div className="text-xs">
              <p className="font-medium">{meal.carbs}g</p>
              <p className="text-muted-foreground">Carbs</p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 p-2 rounded-lg bg-blue-500/10">
            <Droplet className="w-4 h-4 text-blue-500" />
            <div className="text-xs">
              <p className="font-medium">{meal.fat}g</p>
              <p className="text-muted-foreground">Fat</p>
            </div>
          </div>
        </div>

        {/* Ingredients */}
        <div>
          <p className="text-sm font-medium mb-2">Ingredients</p>
          <div className="flex flex-wrap gap-1.5">
            {meal.ingredients.map((ingredient, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {ingredient}
              </Badge>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <div>
          <p className="text-sm font-medium mb-2">Health Benefits</p>
          <ul className="space-y-1">
            {meal.benefits.map((benefit, index) => (
              <li key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                <Check className="w-3 h-3 text-emerald-500" />
                {benefit}
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
}
