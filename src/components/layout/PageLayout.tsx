"use client";

import { ReactNode } from "react";
import { SimpleMedicalBackground, MedicalPattern } from "@/components/ui/SimpleMedicalBackground";

interface PageLayoutProps {
  children: ReactNode;
  title?: string;
  description?: string;
  backgroundType?: "simple" | "pattern";
  backgroundIntensity?: "light" | "medium" | "strong";
  backgroundVariant?: "subtle" | "moderate" | "prominent";
}

export function PageLayout({ 
  children, 
  title,
  description,
  backgroundType = "simple",
  backgroundIntensity = "medium",
  backgroundVariant = "moderate"
}: PageLayoutProps) {
  return (
    <div className="min-h-screen">
      {backgroundType === "simple" ? (
        <SimpleMedicalBackground variant={backgroundVariant} className="min-h-screen">
          <div className="container mx-auto px-4 py-8">
            {(title || description) && (
              <div className="text-center mb-8">
                {title && (
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {title}
                  </h1>
                )}
                {description && (
                  <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    {description}
                  </p>
                )}
              </div>
            )}
            {children}
          </div>
        </SimpleMedicalBackground>
      ) : (
        <MedicalPattern intensity={backgroundIntensity} className="min-h-screen">
          <div className="container mx-auto px-4 py-8">
            {(title || description) && (
              <div className="text-center mb-8">
                {title && (
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {title}
                  </h1>
                )}
                {description && (
                  <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                    {description}
                  </p>
                )}
              </div>
            )}
            {children}
          </div>
        </MedicalPattern>
      )}
    </div>
  );
}