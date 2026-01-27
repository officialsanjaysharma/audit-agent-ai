import { cn } from "@/lib/utils";
import { Check, X, AlertTriangle, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";

interface ChecklistItem {
  label: string;
  checked: boolean;
}

interface AuditCardProps {
  title: string;
  question: string;
  reasoning: string;
  status: "pass" | "fail" | "partial";
  checklist?: ChecklistItem[];
  icon?: React.ReactNode;
}

const statusConfig = {
  pass: {
    icon: Check,
    label: "Pass",
    className: "status-success",
    bgClass: "bg-success/5 border-success/20",
  },
  fail: {
    icon: X,
    label: "Missed",
    className: "status-error",
    bgClass: "bg-destructive/5 border-destructive/20",
  },
  partial: {
    icon: AlertTriangle,
    label: "Needs Improvement",
    className: "status-warning",
    bgClass: "bg-warning/5 border-warning/20",
  },
};

const AuditCard = ({ title, question, reasoning, status, checklist, icon }: AuditCardProps) => {
  const [isExpanded, setIsExpanded] = useState(true);
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div className={cn("glass-card overflow-hidden transition-all duration-300", config.bgClass)}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full p-4 flex items-center justify-between hover:bg-muted/20 transition-colors"
      >
        <div className="flex items-center gap-3">
          {icon && <div className="text-muted-foreground">{icon}</div>}
          <h3 className="font-semibold text-foreground text-left">{title}</h3>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn("status-badge", config.className)}>
            <StatusIcon className="w-3 h-3" />
            {config.label}
          </div>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {isExpanded && (
        <div className="px-4 pb-4 space-y-4 animate-slide-in">
          <div className="pl-4 border-l-2 border-glass-border">
            <p className="text-sm text-muted-foreground mb-2">
              <span className="text-foreground font-medium">Question: </span>
              {question}
            </p>
          </div>

          <div className="p-3 rounded-lg bg-muted/30 border border-glass-border">
            <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1">AI Reasoning</p>
            <p className="text-sm text-foreground leading-relaxed">{reasoning}</p>
          </div>

          {checklist && checklist.length > 0 && (
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground uppercase tracking-wide">Compliance Checklist</p>
              <div className="space-y-1.5">
                {checklist.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div className={cn(
                      "w-4 h-4 rounded flex items-center justify-center",
                      item.checked ? "bg-success/20 text-success" : "bg-muted border border-glass-border"
                    )}>
                      {item.checked && <Check className="w-3 h-3" />}
                    </div>
                    <span className={cn(
                      "text-sm",
                      item.checked ? "text-foreground" : "text-muted-foreground"
                    )}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AuditCard;
