import { Lightbulb, GraduationCap, ArrowUpRight, Users } from "lucide-react";
import { cn } from "@/lib/utils";

interface Recommendation {
  id: string;
  type: "coaching" | "process" | "training" | "escalation";
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

interface RecommendationsSectionProps {
  recommendations: Recommendation[];
}

const typeConfig = {
  coaching: { icon: Users, label: "Coaching" },
  process: { icon: ArrowUpRight, label: "Process" },
  training: { icon: GraduationCap, label: "Training" },
  escalation: { icon: ArrowUpRight, label: "Escalation" },
};

const priorityStyles = {
  high: "border-l-destructive",
  medium: "border-l-warning",
  low: "border-l-success",
};

const RecommendationsSection = ({ recommendations }: RecommendationsSectionProps) => {
  return (
    <section className="glass-card overflow-hidden">
      <div className="p-4 border-b border-glass-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <Lightbulb className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">AI Recommendations</h2>
          <p className="text-sm text-muted-foreground">Actionable suggestions for improvement</p>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {recommendations.map((rec) => {
          const config = typeConfig[rec.type];
          const Icon = config.icon;

          return (
            <div
              key={rec.id}
              className={cn(
                "p-4 rounded-r-xl bg-muted/20 border-l-4 transition-all hover:bg-muted/30",
                priorityStyles[rec.priority]
              )}
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-muted/50">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                      {config.label}
                    </span>
                    <span className={cn(
                      "text-xs px-1.5 py-0.5 rounded",
                      rec.priority === "high" && "bg-destructive/20 text-destructive",
                      rec.priority === "medium" && "bg-warning/20 text-warning",
                      rec.priority === "low" && "bg-success/20 text-success"
                    )}>
                      {rec.priority}
                    </span>
                  </div>
                  <h4 className="text-sm font-medium text-foreground mb-1">{rec.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">{rec.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RecommendationsSection;
