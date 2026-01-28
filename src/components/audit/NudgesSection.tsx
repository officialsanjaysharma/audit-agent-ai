import { AlertTriangle, MessageCircleWarning, HelpCircle, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface Nudge {
  id: string;
  type: "vulnerability" | "complaint" | "eod" | "enquiry";
  timestamp: string;
  phrase: string;
  explanation: string;
}

interface NudgesSectionProps {
  nudges: Nudge[];
}

const nudgeConfig = {
  vulnerability: {
    icon: AlertTriangle,
    label: "Vulnerability Trigger",
    className: "bg-warning/10 border-warning/30 text-warning",
    chipClass: "bg-warning/20 text-warning",
  },
  complaint: {
    icon: MessageCircleWarning,
    label: "Complaint",
    className: "bg-destructive/10 border-destructive/30 text-destructive",
    chipClass: "bg-destructive/20 text-destructive",
  },
  eod: {
    icon: MessageCircleWarning,
    label: "Expression of Dissatisfaction",
    className: "bg-orange-500/10 border-orange-500/30 text-orange-400",
    chipClass: "bg-orange-500/20 text-orange-400",
  },
  enquiry: {
    icon: HelpCircle,
    label: "Enquiry",
    className: "bg-primary/10 border-primary/30 text-primary",
    chipClass: "bg-primary/20 text-primary",
  },
};

const NudgesSection = ({ nudges }: NudgesSectionProps) => {
  return (
    <section className="glass-card overflow-hidden">
      <div className="p-4 border-b border-glass-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
          <Search className="w-5 h-5 text-accent" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Detected Nudges</h2>
          <p className="text-sm text-muted-foreground">AI-identified triggers requiring advisor attention</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-muted-foreground">{nudges.length} nudges detected</span>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {nudges.map((nudge) => {
          const config = nudgeConfig[nudge.type];
          const Icon = config.icon;

          return (
            <div
              key={nudge.id}
              className={cn(
                "p-4 rounded-xl border transition-all duration-300 hover:scale-[1.01]",
                config.className
              )}
            >
              <div className="flex items-start gap-3">
                <div className={cn("p-2 rounded-lg", config.chipClass)}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={cn("text-xs font-semibold uppercase tracking-wide", config.chipClass.replace('bg-', 'text-').split(' ')[1])}>
                      {config.label}
                    </span>
                    <span className="text-xs text-muted-foreground font-mono">{nudge.timestamp}</span>
                  </div>
                  <p className="text-sm text-foreground leading-relaxed">{nudge.explanation}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default NudgesSection;
