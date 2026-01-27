import { Button } from "@/components/ui/button";
import { FileText, Download, ChevronUp, ChevronDown, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { generateAuditPDF, createAuditData } from "@/utils/pdfExport";

interface TranscriptLine {
  id: string;
  timestamp: string;
  speaker: "customer" | "advisor";
  text: string;
}

interface SummaryBarProps {
  vulnerabilityStatus: "pass" | "fail" | "partial";
  complaintStatus: "pass" | "fail" | "partial";
  confidenceScore: number;
  transcriptLines?: TranscriptLine[];
}

const statusLabels = {
  pass: { text: "Pass", className: "text-success" },
  fail: { text: "Fail", className: "text-destructive" },
  partial: { text: "Needs Improvement", className: "text-warning" },
};

const SummaryBar = ({ vulnerabilityStatus, complaintStatus, confidenceScore, transcriptLines = [] }: SummaryBarProps) => {
  const [showDetails, setShowDetails] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    setIsExporting(true);
    
    // Small delay for visual feedback
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const auditData = createAuditData(
      transcriptLines.map(line => ({
        timestamp: line.timestamp,
        speaker: line.speaker,
        text: line.text
      })),
      vulnerabilityStatus,
      complaintStatus,
      confidenceScore
    );
    
    generateAuditPDF(auditData);
    setIsExporting(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-xl border-t border-glass-border z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Audit Outcomes */}
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Vulnerability Handling</p>
                <p className={cn("font-semibold", statusLabels[vulnerabilityStatus].className)}>
                  {statusLabels[vulnerabilityStatus].text}
                </p>
              </div>
              <div className="h-8 w-px bg-glass-border" />
              <div>
                <p className="text-xs text-muted-foreground mb-1">Complaint Identification</p>
                <p className={cn("font-semibold", statusLabels[complaintStatus].className)}>
                  {statusLabels[complaintStatus].text}
                </p>
              </div>
            </div>

            {/* Confidence Score */}
            <div className="flex items-center gap-3">
              <div className="h-8 w-px bg-glass-border" />
              <div>
                <p className="text-xs text-muted-foreground mb-1">Confidence Score</p>
                <div className="flex items-center gap-2">
                  <div className="w-24 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-neon-purple to-neon-teal transition-all duration-500"
                      style={{ width: `${confidenceScore}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold gradient-text">{confidenceScore}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="glass"
              size="sm"
              onClick={() => setShowDetails(!showDetails)}
              className="gap-2"
            >
              <FileText className="w-4 h-4" />
              View Detailed AI Reasoning
              {showDetails ? <ChevronDown className="w-3 h-3" /> : <ChevronUp className="w-3 h-3" />}
            </Button>
            <Button 
              variant="gradient" 
              size="sm" 
              className="gap-2"
              onClick={handleExportPDF}
              disabled={isExporting}
            >
              {isExporting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Download className="w-4 h-4" />
              )}
              Export Audit Result
            </Button>
          </div>
        </div>

        {/* Expanded Details */}
        {showDetails && (
          <div className="mt-4 p-4 rounded-lg bg-muted/30 border border-glass-border animate-slide-in">
            <h4 className="font-semibold text-foreground mb-3">Detailed AI Reasoning Summary</h4>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Vulnerability Assessment:</p>
                <p className="text-foreground">
                  The customer exhibited clear signs of financial vulnerability, mentioning inability to afford losses 
                  and expressing emotional distress. The advisor acknowledged the situation but did not complete 
                  the full vulnerability protocol by offering transfer to the dedicated team.
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Complaint Detection:</p>
                <p className="text-foreground">
                  A clear expression of dissatisfaction was detected when the customer mentioned the financial 
                  impact and service failure. The advisor correctly identified this as a complaint and began 
                  the appropriate escalation process.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryBar;
