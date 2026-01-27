import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import AudioInputCard from "@/components/AudioInputCard";
import AudioPlayer from "@/components/AudioPlayer";
import LiveTranscription from "@/components/LiveTranscription";
import AgenticTimeline from "@/components/AgenticTimeline";
import { Button } from "@/components/ui/button";
import { Zap, ArrowRight, X } from "lucide-react";
import { sampleTranscriptSegments } from "@/data/sampleTranscript";

const Index = () => {
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const [audioSelected, setAudioSelected] = useState(false);
  const [showAudioPlayer, setShowAudioPlayer] = useState(false);
  const [currentAudioTime, setCurrentAudioTime] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleAudioSelect = (type: string) => {
    setAudioSelected(true);
    
    if (type === "sample") {
      setShowAudioPlayer(true);
    } else {
      // For upload and live demo, start processing immediately
      setIsProcessing(true);
      setCurrentStep(0);
      startAgenticProcessing();
    }
  };

  const startAgenticProcessing = () => {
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

  const handleAudioPlay = () => {
    setIsPlaying(true);
    if (!isProcessing && currentStep < 1) {
      setIsProcessing(true);
      setCurrentStep(1); // Listening
    }
  };

  const handleAudioTimeUpdate = (time: number, duration: number) => {
    setCurrentAudioTime(time);
    
    // Update agentic steps based on audio progress
    const progress = time / duration;
    if (progress >= 0.1 && currentStep < 2) setCurrentStep(2); // Transcribing
    if (progress >= 0.3 && currentStep < 3) setCurrentStep(3); // Detecting nudges
    if (progress >= 0.6 && currentStep < 4) setCurrentStep(4); // Auditing
    if (progress >= 0.9 && currentStep < 5) {
      setCurrentStep(5); // Complete
      setIsProcessing(false);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
    setCurrentStep(5);
    setIsProcessing(false);
  };

  const handleRunAnalysis = () => {
    navigate("/audit");
  };

  const handleClosePlayer = () => {
    setShowAudioPlayer(false);
    setAudioSelected(false);
    setCurrentStep(-1);
    setIsProcessing(false);
    setCurrentAudioTime(0);
    setIsPlaying(false);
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

        {!showAudioPlayer ? (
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
        ) : (
          <div className="mb-12">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold gradient-text">Sample Call Analysis</h2>
              <Button variant="ghost" size="sm" onClick={handleClosePlayer} className="gap-2">
                <X className="w-4 h-4" />
                Close
              </Button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Left: Audio Player + Timeline */}
              <div className="lg:col-span-1 space-y-6">
                <AudioPlayer
                  src="/audio/sample-call.wav"
                  onPlay={handleAudioPlay}
                  onPause={() => setIsPlaying(false)}
                  onTimeUpdate={handleAudioTimeUpdate}
                  onEnded={handleAudioEnded}
                />
                <AgenticTimeline
                  currentStep={currentStep}
                  isActive={isProcessing}
                />
              </div>
              
              {/* Right: Live Transcription */}
              <div className="lg:col-span-2 h-[500px]">
                <LiveTranscription
                  segments={sampleTranscriptSegments}
                  currentTime={currentAudioTime}
                  isPlaying={isPlaying}
                />
              </div>
            </div>
          </div>
        )}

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
