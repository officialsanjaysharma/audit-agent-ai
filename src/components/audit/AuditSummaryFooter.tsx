import { Check, AlertTriangle, X, Download, FileText, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { createAuditData, generateAuditPDF } from "@/utils/pdfExport";

interface TranscriptLine {
  id: string;
  timestamp: string;
  speaker: "customer" | "advisor";
  text: string;
}

interface AuditSummaryFooterProps {
  vulnerabilityStatus: "pass" | "partial" | "fail";
  complaintStatus: "pass" | "partial" | "fail";
  confidenceScore: number;
  transcriptLines: TranscriptLine[];
}

const statusConfig = {
  pass: {
    icon: Check,
    label: "Pass",
    className: "bg-success/20 text-success border-success/30",
  },
  partial: {
    icon: AlertTriangle,
    label: "Needs Improvement",
    className: "bg-warning/20 text-warning border-warning/30",
  },
  fail: {
    icon: X,
    label: "Fail",
    className: "bg-destructive/20 text-destructive border-destructive/30",
  },
};

const AuditSummaryFooter = ({
  vulnerabilityStatus,
  complaintStatus,
  confidenceScore,
  transcriptLines,
}: AuditSummaryFooterProps) => {
  const [showReasoning, setShowReasoning] = useState(false);
  const vulnConfig = statusConfig[vulnerabilityStatus];
  const compConfig = statusConfig[complaintStatus];
  const VulnIcon = vulnConfig.icon;
  const CompIcon = compConfig.icon;

  const handleExportPDF = () => {
    const auditData = createAuditData(
      transcriptLines.map(line => ({
        timestamp: line.timestamp,
        speaker: line.speaker,
        text: line.text,
      })),
      vulnerabilityStatus,
      complaintStatus,
      confidenceScore
    );
    generateAuditPDF(auditData);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      {/* Expandable reasoning panel */}
      {showReasoning && (
        <div className="bg-card/95 backdrop-blur-xl border-t border-glass-border p-4 animate-slide-in">
          <div className="max-w-7xl mx-auto">
            <h4 className="text-sm font-semibold text-foreground mb-3">Full AI Reasoning</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="p-3 rounded-lg bg-muted/30 border border-glass-border">
                <p className="text-xs text-muted-foreground uppercase mb-1">Vulnerability Analysis</p>
                <p className="text-foreground leading-relaxed">
                  Customer disclosed bereavement (mother's funeral) which qualifies as an emotional vulnerability trigger. 
                  The advisor acknowledged the situation with empathy and proactively offered specialist support, 
                  demonstrating good vulnerability awareness. However, the offer was not fully detailed.
                </p>
              </div>
              <div className="p-3 rounded-lg bg-muted/30 border border-glass-border">
                <p className="text-xs text-muted-foreground uppercase mb-1">Complaint Analysis</p>
                <p className="text-foreground leading-relaxed">
                  Customer explicitly expressed a complaint about product quality defects (button misalignment). 
                  The advisor correctly identified this as a complaint, apologised, and initiated appropriate resolution 
                  by arranging replacement and refund. This meets compliance standards for complaint handling.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main footer bar */}
      <div className="bg-card/90 backdrop-blur-xl border-t border-glass-border">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between gap-6">
            {/* Status badges */}
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground uppercase tracking-wide">Vulnerability</span>
                <div className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border", vulnConfig.className)}>
                  <VulnIcon className="w-4 h-4" />
                  {vulnConfig.label}
                </div>
              </div>

              <div className="w-px h-8 bg-glass-border" />

              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground uppercase tracking-wide">Complaint & EOD</span>
                <div className={cn("flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium border", compConfig.className)}>
                  <CompIcon className="w-4 h-4" />
                  {compConfig.label}
                </div>
              </div>
            </div>

            {/* Confidence score */}
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground uppercase tracking-wide">Confidence</span>
              <div className="flex items-center gap-2">
                <div className="w-24 h-2 rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-1000"
                    style={{ width: `${confidenceScore}%` }}
                  />
                </div>
                <span className="text-sm font-semibold text-foreground">{confidenceScore}%</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowReasoning(!showReasoning)}
                className="gap-2"
              >
                <FileText className="w-4 h-4" />
                View Reasoning
                <ChevronDown className={cn("w-4 h-4 transition-transform", showReasoning && "rotate-180")} />
              </Button>
              <Button
                size="sm"
                onClick={handleExportPDF}
                className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90"
              >
                <Download className="w-4 h-4" />
                Export Report
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditSummaryFooter;
