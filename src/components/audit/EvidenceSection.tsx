import { Quote, Link2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface Evidence {
  id: string;
  nudgeType: "vulnerability" | "complaint" | "eod";
  nudgeLabel: string;
  timestamp: string;
  quote: string;
  highlightedPhrase: string;
}

interface EvidenceSectionProps {
  evidence: Evidence[];
}

const typeStyles = {
  vulnerability: "border-l-warning bg-warning/5",
  complaint: "border-l-destructive bg-destructive/5",
  eod: "border-l-orange-400 bg-orange-400/5",
};

const EvidenceSection = ({ evidence }: EvidenceSectionProps) => {
  const highlightPhrase = (quote: string, phrase: string) => {
    const parts = quote.split(new RegExp(`(${phrase})`, 'gi'));
    return parts.map((part, i) => 
      part.toLowerCase() === phrase.toLowerCase() 
        ? <mark key={i} className="bg-primary/30 text-foreground px-1 rounded">{part}</mark>
        : part
    );
  };

  return (
    <section className="glass-card overflow-hidden">
      <div className="p-4 border-b border-glass-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-neon-teal/10 flex items-center justify-center">
          <Link2 className="w-5 h-5 text-neon-teal" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Supporting Evidence</h2>
          <p className="text-sm text-muted-foreground">Transcript excerpts supporting each detected nudge</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {evidence.map((item) => (
          <div
            key={item.id}
            className={cn(
              "p-4 rounded-r-xl border-l-4 transition-all",
              typeStyles[item.nudgeType]
            )}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                {item.nudgeLabel}
              </span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground font-mono">{item.timestamp}</span>
            </div>
            <div className="flex gap-2">
              <Quote className="w-4 h-4 text-muted-foreground flex-shrink-0 mt-1" />
              <p className="text-sm text-foreground/90 italic leading-relaxed">
                "{highlightPhrase(item.quote, item.highlightedPhrase)}"
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default EvidenceSection;
