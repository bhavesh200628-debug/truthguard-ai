import { useState } from "react";
import LandingSection from "@/components/LandingSection";
import AnalysisResultSection, {
  AnalysisResult,
} from "@/components/AnalysisResultSection";
import FeaturesSection from "@/components/FeaturesSection";
import ExampleAnalysisSection from "@/components/ExampleAnalysisSection";
import TechnologySection from "@/components/TechnologySection";
import Footer from "@/components/Footer";

export default function Index() {
  const [analysisResult, setAnalysisResult] = useState<{
    result: AnalysisResult;
    originalText: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async (text: string) => {
    setIsLoading(true);

    // Simulate API call to analyze the text
    // In a real app, this would call your backend API with Google Gemini
    try {
      // Mock response - replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      const mockResult: AnalysisResult = {
        credibilityScore: Math.floor(Math.random() * 100),
        status:
          Math.random() > 0.6
            ? "verified"
            : Math.random() > 0.5
              ? "uncertain"
              : "fake",
        explanation:
          "This content has been analyzed using our AI-powered fact-checking system. The credibility score is based on cross-referencing with trusted sources, checking for common misinformation patterns, and analyzing the linguistic markers commonly found in misleading content.",
        claims: [
          "First key claim extracted from the text",
          "Second key claim extracted from the text",
          "Third key claim extracted from the text",
        ],
        sources: [
          "WHO (World Health Organization) - Official Health Guidelines",
          "Reuters Fact Check - Verified Sources",
          "Snopes - Fact Checking Database",
        ],
      };

      setAnalysisResult({
        result: mockResult,
        originalText: text,
      });
    } catch (error) {
      console.error("Error analyzing text:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewAnalysis = () => {
    setAnalysisResult(null);
  };

  if (analysisResult) {
    return (
      <>
        <AnalysisResultSection
          result={analysisResult.result}
          originalText={analysisResult.originalText}
          onNewAnalysis={handleNewAnalysis}
        />
        <Footer />
      </>
    );
  }

  return (
    <>
      <LandingSection onAnalyze={handleAnalyze} isLoading={isLoading} />
      <FeaturesSection />
      <ExampleAnalysisSection />
      <TechnologySection />
      <Footer />
    </>
  );
}
