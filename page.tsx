"use client";

import { useState } from "react";
import { HealthForm } from "@/components/health-form";
import { HealthDashboard } from "@/components/health-dashboard";
import type { HealthAssessment } from "@/lib/health-types";
import { Heart, Brain, Sparkles, Shield, Activity, TrendingUp } from "lucide-react";

export default function Home() {
  const [assessment, setAssessment] = useState<HealthAssessment | null>(null);

  const handleReset = () => {
    setAssessment(null);
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold">HealthRisk AI</h1>
              <p className="text-xs text-muted-foreground">Smart Health Risk Predictor</p>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!assessment ? (
          <>
            {/* Hero Section */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-600 text-sm mb-4">
                <Sparkles className="w-4 h-4" />
                AI-Powered Health Assessment
              </div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 text-balance">
                Predict Your Health Risks
                <br />
                <span className="text-emerald-500">Before They Happen</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                Our advanced machine learning models analyze your health data to predict potential
                risks for heart disease, diabetes, and more — with personalized recommendations
                to improve your health.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <FeatureCard
                icon={Brain}
                title="ML-Powered Analysis"
                description="Multiple machine learning models including Logistic Regression and Random Forest for accurate predictions."
              />
              <FeatureCard
                icon={Shield}
                title="Risk Assessment"
                description="Comprehensive risk evaluation for heart disease, Type 2 diabetes, hypertension, and metabolic syndrome."
              />
              <FeatureCard
                icon={Activity}
                title="Personalized Plans"
                description="AI-generated meal plans and lifestyle recommendations tailored to your specific health profile."
              />
            </div>

            {/* Main Form */}
            <div className="max-w-3xl mx-auto">
              <HealthForm onAssessment={setAssessment} />
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 text-center">
              <p className="text-sm text-muted-foreground mb-4">
                Based on validated medical research and datasets
              </p>
              <div className="flex flex-wrap justify-center gap-6">
                <TrustBadge icon={TrendingUp} label="85%+ Accuracy" />
                <TrustBadge icon={Shield} label="Privacy First" />
                <TrustBadge icon={Brain} label="Evidence-Based" />
              </div>
            </div>
          </>
        ) : (
          <HealthDashboard assessment={assessment} onReset={handleReset} />
        )}
      </div>

      {/* Footer */}
      <footer className="border-t mt-16">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Heart className="w-4 h-4 text-emerald-500" />
              <span>HealthRisk AI</span>
            </div>
            <p className="text-xs text-muted-foreground text-center">
              Disclaimer: This tool provides estimates based on statistical models and should not
              replace professional medical advice.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="p-6 rounded-2xl border bg-card hover:shadow-lg transition-shadow">
      <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-emerald-500" />
      </div>
      <h3 className="font-semibold mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}

function TrustBadge({
  icon: Icon,
  label,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 text-sm text-muted-foreground">
      <Icon className="w-4 h-4 text-emerald-500" />
      <span>{label}</span>
    </div>
  );
}
