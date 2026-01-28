import { cn } from "@/lib/utils";
import { FileText, Shield } from "lucide-react";
import { maskPII } from "@/utils/piiMasking";

interface TranscriptLine {
  id: string;
  timestamp: string;
  speaker: "customer" | "advisor";
  text: string;
  nudges?: {
    type: "vulnerability" | "complaint";
    phrase: string;
    tooltip: string;
  }[];
}

interface TranscriptSectionProps {
  lines: TranscriptLine[];
}

const TranscriptSection = ({ lines }: TranscriptSectionProps) => {
  const highlightNudges = (text: string, nudges?: TranscriptLine["nudges"]) => {
    // Apply PII masking first
    let maskedText = maskPII(text);
    
    if (!nudges || nudges.length === 0) return maskedText;

    let result = maskedText;
    nudges.forEach(nudge => {
      const className = nudge.type === "vulnerability" ? "nudge-vulnerability" : "nudge-complaint";
      const maskedPhrase = maskPII(nudge.phrase);
      result = result.replace(
        maskedPhrase,
        `<span class="${className}" title="${nudge.tooltip}">${maskedPhrase}</span>`
      );
    });

    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <section className="glass-card overflow-hidden">
      <div className="p-4 border-b border-glass-border flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <FileText className="w-5 h-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-semibold text-foreground">Call Transcription</h2>
          <p className="text-sm text-muted-foreground">Verbatim, time-ordered transcript with speaker labels</p>
        </div>
        <div className="ml-auto flex items-center gap-4">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-purple/10 border border-neon-purple/30">
            <Shield className="w-3 h-3 text-neon-purple" />
            <span className="text-xs text-neon-purple font-medium">PII Protected</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-foreground" />
            <span className="text-xs text-muted-foreground">Customer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-neon-blue" />
            <span className="text-xs text-muted-foreground">Advisor</span>
          </div>
        </div>
      </div>

      <div className="max-h-[400px] overflow-y-auto p-4 space-y-3 scrollbar-thin">
        {lines.map((line) => (
          <div key={line.id} className="flex items-start gap-3 group">
            <span className="text-xs text-muted-foreground font-mono min-w-[70px] pt-0.5">
              {line.timestamp}
            </span>
            <div className="flex-1">
              <span className={cn(
                "text-xs font-medium mb-0.5 block uppercase tracking-wide",
                line.speaker === "customer" ? "text-foreground/70" : "text-neon-blue/70"
              )}>
                {line.speaker === "customer" ? "Customer" : "Advisor"}
              </span>
              <p className={cn(
                "text-sm leading-relaxed",
                line.speaker === "customer" ? "text-foreground" : "text-neon-blue/90"
              )}>
                {highlightNudges(line.text, line.nudges)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TranscriptSection;
