import { cn } from "@/lib/utils";
import { AlertTriangle, MessageCircleWarning } from "lucide-react";

export interface TranscriptLine {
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

interface TranscriptViewerProps {
  lines: TranscriptLine[];
  activeChips: string[];
}

const NudgeChip = ({ type, label }: { type: "vulnerability" | "complaint"; label: string }) => (
  <div className={cn(
    "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium animate-slide-in",
    type === "vulnerability" && "bg-warning/20 text-warning border border-warning/30",
    type === "complaint" && "bg-destructive/20 text-destructive border border-destructive/30"
  )}>
    {type === "vulnerability" ? (
      <AlertTriangle className="w-3 h-3" />
    ) : (
      <MessageCircleWarning className="w-3 h-3" />
    )}
    {label}
  </div>
);

const TranscriptViewer = ({ lines, activeChips }: TranscriptViewerProps) => {
  const highlightNudges = (text: string, nudges?: TranscriptLine["nudges"]) => {
    if (!nudges || nudges.length === 0) return text;

    let result = text;
    nudges.forEach(nudge => {
      const className = nudge.type === "vulnerability" ? "nudge-vulnerability" : "nudge-complaint";
      result = result.replace(
        nudge.phrase,
        `<span class="${className}" title="${nudge.tooltip}">${nudge.phrase}</span>`
      );
    });

    return <span dangerouslySetInnerHTML={{ __html: result }} />;
  };

  return (
    <div className="glass-card h-full flex flex-col">
      <div className="p-4 border-b border-glass-border flex items-center justify-between">
        <h3 className="font-semibold text-foreground">Live Call Transcript</h3>
        <div className="flex items-center gap-2">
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

      {/* Floating AI Chips */}
      {activeChips.length > 0 && (
        <div className="p-3 border-b border-glass-border bg-muted/30 flex flex-wrap gap-2">
          {activeChips.map((chip, index) => (
            <NudgeChip
              key={index}
              type={chip.includes("Vulnerability") ? "vulnerability" : "complaint"}
              label={chip}
            />
          ))}
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin">
        {lines.map((line, index) => (
          <div
            key={line.id}
            className="animate-slide-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start gap-3">
              <span className="text-xs text-muted-foreground font-mono min-w-[60px]">
                {line.timestamp}
              </span>
              <div className="flex-1">
                <span className={cn(
                  "text-xs font-medium mb-1 block",
                  line.speaker === "customer" ? "text-foreground" : "text-neon-blue"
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
          </div>
        ))}
      </div>
    </div>
  );
};

export default TranscriptViewer;
