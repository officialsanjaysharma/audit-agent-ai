import { Brain, TrendingUp, MessageSquare, Heart, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface AssessmentItem {
  icon: React.ElementType;
  label: string;
  rating: "positive" | "neutral" | "negative";
  description: string;
}

interface BehaviouralAssessmentSectionProps {
  narrative: string;
  assessments: AssessmentItem[];
}

const ratingStyles = {
  positive: "text-success border-success/30 bg-success/5",
  neutral: "text-warning border-warning/30 bg-warning/5",
  negative: "text-destructive border-destructive/30 bg-destructive/5",
};

const BehaviouralAssessmentSection = ({ narrative, assessments }: BehaviouralAssessmentSectionProps) => {
  return (
    <section className="glass-card overflow-hidden">
      <div className="p-4 border-b border-glass-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-neon-purple/10 flex items-center justify-center">
          <Brain className="w-5 h-5 text-neon-purple" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">AI Behavioural Assessment</h2>
          <p className="text-sm text-muted-foreground">Professional analysis of advisor conduct</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Narrative summary */}
        <div className="p-4 rounded-xl bg-muted/30 border border-glass-border">
          <p className="text-sm text-foreground leading-relaxed">{narrative}</p>
        </div>

        {/* Assessment grid */}
        <div className="grid grid-cols-2 gap-3">
          {assessments.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className={cn(
                  "p-3 rounded-xl border transition-all",
                  ratingStyles[item.rating]
                )}
              >
                <div className="flex items-center gap-2 mb-2">
                  <Icon className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-wide">{item.label}</span>
                </div>
                <p className="text-xs text-foreground/80">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default BehaviouralAssessmentSection;

export { TrendingUp, MessageSquare, Heart, Shield };
