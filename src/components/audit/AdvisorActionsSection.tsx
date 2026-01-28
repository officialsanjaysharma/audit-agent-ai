import { Check, X, AlertTriangle, UserCheck } from "lucide-react";
import { cn } from "@/lib/utils";

type ActionStatus = "yes" | "partial" | "missed";

interface ActionItem {
  label: string;
  status: ActionStatus;
}

interface ActionCategory {
  title: string;
  items: ActionItem[];
}

interface AdvisorActionsSectionProps {
  categories: ActionCategory[];
}

const statusConfig = {
  yes: {
    icon: Check,
    label: "Yes",
    className: "text-success bg-success/10",
    badgeClass: "bg-success/20 text-success border-success/30",
  },
  partial: {
    icon: AlertTriangle,
    label: "Partial",
    className: "text-warning bg-warning/10",
    badgeClass: "bg-warning/20 text-warning border-warning/30",
  },
  missed: {
    icon: X,
    label: "Missed",
    className: "text-destructive bg-destructive/10",
    badgeClass: "bg-destructive/20 text-destructive border-destructive/30",
  },
};

const AdvisorActionsSection = ({ categories }: AdvisorActionsSectionProps) => {
  return (
    <section className="glass-card overflow-hidden">
      <div className="p-4 border-b border-glass-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <UserCheck className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Advisor Behaviour & Actions</h2>
          <p className="text-sm text-muted-foreground">Structured compliance checklist evaluation</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {categories.map((category, catIndex) => (
          <div key={catIndex}>
            <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {category.title}
            </h3>
            <div className="space-y-2">
              {category.items.map((item, itemIndex) => {
                const config = statusConfig[item.status];
                const Icon = config.icon;

                return (
                  <div
                    key={itemIndex}
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/30 border border-glass-border"
                  >
                    <span className="text-sm text-foreground">{item.label}</span>
                    <div className={cn(
                      "flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border",
                      config.badgeClass
                    )}>
                      <Icon className="w-3 h-3" />
                      {config.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AdvisorActionsSection;
