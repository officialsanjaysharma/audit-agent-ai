import { Headphones, Brain, Search, Scale, BarChart3, Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface TimelineStep {
  id: number;
  icon: React.ElementType;
  label: string;
  description: string;
}

const steps: TimelineStep[] = [
  { id: 1, icon: Headphones, label: "Listening to audio", description: "Receiving audio stream" },
  { id: 2, icon: Brain, label: "Transcribing conversation", description: "AI speech-to-text processing" },
  { id: 3, icon: Search, label: "Detecting nudges", description: "Vulnerability & dissatisfaction signals" },
  { id: 4, icon: Scale, label: "Auditing advisor behaviour", description: "Compliance evaluation" },
  { id: 5, icon: BarChart3, label: "Generating audit outcome", description: "Final analysis complete" },
];

interface AgenticTimelineProps {
  currentStep: number;
  isActive: boolean;
}

const AgenticTimeline = ({ currentStep, isActive }: AgenticTimelineProps) => {
  return (
    <div className="glass-card p-6 max-w-md mx-auto">
      <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
        <span className="gradient-text">Agentic Processing</span>
        {isActive && (
          <span className="flex items-center gap-1 ml-auto">
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-neon-teal" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-neon-teal" />
            <span className="typing-dot w-1.5 h-1.5 rounded-full bg-neon-teal" />
          </span>
        )}
      </h3>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 top-0 bottom-0 w-px bg-glass-border" />
        
        {/* Progress line */}
        {currentStep > 0 && (
          <div 
            className="absolute left-6 top-0 w-px bg-gradient-to-b from-neon-purple to-neon-teal animate-progress-line"
            style={{ 
              height: `${Math.min((currentStep / steps.length) * 100, 100)}%`,
              transition: 'height 0.6s ease-out'
            }}
          />
        )}

        <div className="space-y-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = currentStep > index;
            const isCurrent = currentStep === index;
            const isPending = currentStep < index;

            return (
              <div
                key={step.id}
                className={cn(
                  "relative flex items-center gap-4 transition-all duration-500",
                  isPending && "opacity-40",
                  isCurrent && "animate-slide-in"
                )}
              >
                <div
                  className={cn(
                    "relative z-10 w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-500",
                    isCompleted && "bg-gradient-to-br from-neon-purple to-neon-teal shadow-[0_0_20px_hsl(var(--neon-purple)/0.4)]",
                    isCurrent && "bg-neon-purple/20 border-2 border-neon-purple animate-pulse-slow",
                    isPending && "bg-muted border border-glass-border"
                  )}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5 text-white" />
                  ) : (
                    <Icon className={cn(
                      "w-5 h-5",
                      isCurrent ? "text-neon-purple" : "text-muted-foreground"
                    )} />
                  )}
                </div>

                <div className="flex-1">
                  <p className={cn(
                    "font-medium transition-colors",
                    isCompleted && "text-foreground",
                    isCurrent && "text-neon-purple",
                    isPending && "text-muted-foreground"
                  )}>
                    {step.label}
                  </p>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </div>

                {isCurrent && isActive && (
                  <div className="flex items-center gap-1">
                    <span className="typing-dot w-1 h-1 rounded-full bg-neon-purple" />
                    <span className="typing-dot w-1 h-1 rounded-full bg-neon-purple" />
                    <span className="typing-dot w-1 h-1 rounded-full bg-neon-purple" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default AgenticTimeline;
