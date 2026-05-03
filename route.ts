import { NextResponse } from "next/server";
import { assessHealth } from "@/lib/health-predictor";
import type { HealthInput } from "@/lib/health-types";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = [
      "age",
      "gender",
      "height",
      "weight",
      "bloodPressureSystolic",
      "bloodPressureDiastolic",
      "cholesterolTotal",
      "cholesterolHDL",
      "cholesterolLDL",
      "bloodSugarFasting",
      "bloodSugarHbA1c",
      "smokingStatus",
      "alcoholConsumption",
      "exerciseFrequency",
      "sleepHours",
      "stressLevel",
      "dietType",
      "familyHeartDisease",
      "familyDiabetes",
      "familyHypertension",
    ];

    for (const field of requiredFields) {
      if (body[field] === undefined || body[field] === null) {
        return NextResponse.json(
          { error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const healthInput: HealthInput = {
      age: Number(body.age),
      gender: body.gender,
      height: Number(body.height),
      weight: Number(body.weight),
      bloodPressureSystolic: Number(body.bloodPressureSystolic),
      bloodPressureDiastolic: Number(body.bloodPressureDiastolic),
      cholesterolTotal: Number(body.cholesterolTotal),
      cholesterolHDL: Number(body.cholesterolHDL),
      cholesterolLDL: Number(body.cholesterolLDL),
      bloodSugarFasting: Number(body.bloodSugarFasting),
      bloodSugarHbA1c: Number(body.bloodSugarHbA1c),
      smokingStatus: body.smokingStatus,
      alcoholConsumption: body.alcoholConsumption,
      exerciseFrequency: body.exerciseFrequency,
      sleepHours: Number(body.sleepHours),
      stressLevel: body.stressLevel,
      dietType: body.dietType,
      familyHeartDisease: Boolean(body.familyHeartDisease),
      familyDiabetes: Boolean(body.familyDiabetes),
      familyHypertension: Boolean(body.familyHypertension),
    };

    const assessment = assessHealth(healthInput);

    return NextResponse.json(assessment);
  } catch (error) {
    console.error("Assessment error:", error);
    return NextResponse.json(
      { error: "Failed to process health assessment" },
      { status: 500 }
    );
  }
}
