import { useState, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { AlertTriangle, MessageCircleWarning } from "lucide-react";

export interface TranscriptSegment {
  id: string;
  timestamp: number;
  endTime: number;
  speaker: "customer" | "advisor";
  text: string;
  nudges?: {
    type: "vulnerability" | "complaint";
    phrase: string;
    tooltip: string;
  }[];
}

interface LiveTranscriptionProps {
  segments: TranscriptSegment[];
  currentTime: number;
  isPlaying: boolean;
  className?: string;
}

const NudgeIndicator = ({ type, label }: { type: "vulnerability" | "complaint"; label: string }) => (
  <div className={cn(
    "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium ml-2 animate-scale-in",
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

const LiveTranscription = ({ segments, currentTime, isPlaying, className }: LiveTranscriptionProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visibleSegments, setVisibleSegments] = useState<TranscriptSegment[]>([]);
  const [typingSegment, setTypingSegment] = useState<string | null>(null);
  const [typedText, setTypedText] = useState("");

  useEffect(() => {
    // Find segments that should be visible based on current time
    const visible = segments.filter(seg => seg.timestamp <= currentTime);
    
    // Check if there's a new segment to type
    const latestVisible = visible[visible.length - 1];
    const currentVisible = visibleSegments[visibleSegments.length - 1];

    if (latestVisible && latestVisible.id !== currentVisible?.id) {
      // New segment detected, start typing effect
      if (isPlaying) {
        setTypingSegment(latestVisible.id);
        setTypedText("");
        setVisibleSegments(visible.slice(0, -1));

        // Simulate typing effect
        const text = latestVisible.text;
        let index = 0;
        const typingInterval = setInterval(() => {
          if (index < text.length) {
            setTypedText(text.slice(0, index + 1));
            index++;
          } else {
            clearInterval(typingInterval);
            setTypingSegment(null);
            setVisibleSegments(visible);
          }
        }, 30);

        return () => clearInterval(typingInterval);
      } else {
        setVisibleSegments(visible);
      }
    }
  }, [currentTime, segments, isPlaying]);

  useEffect(() => {
    // Auto-scroll to bottom when new content appears
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleSegments, typedText]);

  const formatTimestamp = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const highlightNudges = (text: string, nudges?: TranscriptSegment["nudges"]) => {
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

  const currentTypingSegment = segments.find(s => s.id === typingSegment);

  return (
    <div className={cn("glass-card flex flex-col h-full", className)}>
      <div className="p-4 border-b border-glass-border flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h3 className="font-semibold text-foreground">Live Transcription</h3>
          {isPlaying && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-neon-teal/10 border border-neon-teal/30">
              <span className="w-2 h-2 rounded-full bg-neon-teal animate-pulse" />
              <span className="text-xs text-neon-teal font-medium">LIVE</span>
            </div>
          )}
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-foreground" />
            <span>Customer</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-neon-blue" />
            <span>Advisor</span>
          </div>
        </div>
      </div>

      <div 
        ref={containerRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin"
      >
        {visibleSegments.length === 0 && !typingSegment && (
          <div className="flex items-center justify-center h-full text-muted-foreground text-sm">
            {isPlaying ? "Listening..." : "Press play to begin transcription"}
          </div>
        )}

        {visibleSegments.map((segment) => (
          <div
            key={segment.id}
            className="animate-fade-in"
          >
            <div className="flex items-start gap-3">
              <span className="text-xs text-muted-foreground font-mono min-w-[50px] mt-1">
                {formatTimestamp(segment.timestamp)}
              </span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={cn(
                    "text-xs font-semibold uppercase tracking-wide",
                    segment.speaker === "customer" ? "text-foreground" : "text-neon-blue"
                  )}>
                    {segment.speaker}
                  </span>
                  {segment.nudges?.map((nudge, i) => (
                    <NudgeIndicator
                      key={i}
                      type={nudge.type}
                      label={nudge.type === "vulnerability" ? "Vulnerability" : "Complaint"}
                    />
                  ))}
                </div>
                <p className={cn(
                  "text-sm leading-relaxed",
                  segment.speaker === "customer" ? "text-foreground/90" : "text-neon-blue/90"
                )}>
                  {highlightNudges(segment.text, segment.nudges)}
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Currently typing segment */}
        {currentTypingSegment && (
          <div className="animate-fade-in">
            <div className="flex items-start gap-3">
              <span className="text-xs text-muted-foreground font-mono min-w-[50px] mt-1">
                {formatTimestamp(currentTypingSegment.timestamp)}
              </span>
              <div className="flex-1">
                <span className={cn(
                  "text-xs font-semibold uppercase tracking-wide mb-1 block",
                  currentTypingSegment.speaker === "customer" ? "text-foreground" : "text-neon-blue"
                )}>
                  {currentTypingSegment.speaker}
                </span>
                <p className={cn(
                  "text-sm leading-relaxed",
                  currentTypingSegment.speaker === "customer" ? "text-foreground/90" : "text-neon-blue/90"
                )}>
                  {typedText}
                  <span className="inline-block w-0.5 h-4 bg-neon-teal ml-0.5 animate-pulse" />
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LiveTranscription;
