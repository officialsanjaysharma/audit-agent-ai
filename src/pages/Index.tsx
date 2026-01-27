import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import AudioInputCard from "@/components/AudioInputCard";
import AgenticTimeline from "@/components/AgenticTimeline";
import { Button } from "@/components/ui/button";
import { Zap, ArrowRight } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [audioSelected, setAudioSelected] = useState(false);

  const handleAudioSelect = (type: string) => {
    setAudioSelected(true);
    setIsProcessing(true);
    setCurrentStep(0);

    // Simulate agentic processing steps
    const stepDurations = [1000, 1500, 2000, 1500, 1000];
    let totalDelay = 0;

    stepDurations.forEach((duration, index) => {
      totalDelay += duration;
      setTimeout(() => {
        setCurrentStep(index + 1);
        if (index === stepDurations.length - 1) {
          setTimeout(() => setIsProcessing(false), 500);
        }
      }, totalDelay);
    });
  };

  const handleRunAnalysis = () => {
    navigate("/audit");
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-neon-teal/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-neon-purple/5 via-transparent to-transparent" />
      </div>

      <Header />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-purple/10 border border-neon-purple/20 mb-6">
            <Zap className="w-4 h-4 text-neon-purple" />
            <span className="text-sm text-neon-purple font-medium">Agentic AI System</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="gradient-text">Live Call Intake</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ingest customer support audio and watch our agentic AI system process, 
            transcribe, detect nudges, and audit advisor behaviour in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <AudioInputCard
            onUpload={() => handleAudioSelect("upload")}
            onSampleCall={() => handleAudioSelect("sample")}
            onLiveDemo={() => handleAudioSelect("live")}
            isProcessing={isProcessing}
          />
          <AgenticTimeline
            currentStep={currentStep}
            isActive={isProcessing}
          />
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <Button
            variant="gradient"
            size="xl"
            onClick={handleRunAnalysis}
            disabled={currentStep < 5}
            className="gap-3 group"
          >
            Run i-Audit Analysis
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Button>
          {currentStep >= 0 && currentStep < 5 && (
            <p className="text-sm text-muted-foreground mt-4 animate-pulse">
              Processing... Please wait for agentic analysis to complete
            </p>
          )}
          {currentStep >= 5 && (
            <p className="text-sm text-success mt-4">
              ✓ Analysis complete. Ready to view audit dashboard.
            </p>
          )}
        </div>
      </main>
    </div>
  );
};

export default Index;
