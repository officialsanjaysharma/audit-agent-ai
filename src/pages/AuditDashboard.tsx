import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import TranscriptSection from "@/components/audit/TranscriptSection";
import NudgesSection from "@/components/audit/NudgesSection";
import EvidenceSection from "@/components/audit/EvidenceSection";
import AdvisorActionsSection from "@/components/audit/AdvisorActionsSection";
import BehaviouralAssessmentSection, { TrendingUp, MessageSquare, Heart, Shield } from "@/components/audit/BehaviouralAssessmentSection";
import RecommendationsSection from "@/components/audit/RecommendationsSection";
import AuditSummaryFooter from "@/components/audit/AuditSummaryFooter";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { sampleTranscriptLines, sampleTranscriptSegments } from "@/data/sampleTranscript";

// Extract nudges from transcript for display
const extractNudges = () => {
  const nudges: {
    id: string;
    type: "vulnerability" | "complaint" | "eod" | "enquiry";
    timestamp: string;
    phrase: string;
    explanation: string;
  }[] = [];

  sampleTranscriptSegments.forEach((seg) => {
    if (seg.nudges) {
      seg.nudges.forEach((nudge, index) => {
        const mins = Math.floor(seg.timestamp / 60);
        const secs = Math.floor(seg.timestamp % 60);
        nudges.push({
          id: `${seg.id}-${index}`,
          type: nudge.type,
          timestamp: `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`,
          phrase: nudge.phrase,
          explanation: nudge.tooltip,
        });
      });
    }
  });

  return nudges;
};

// Extract evidence from nudges
const extractEvidence = () => {
  const evidence: {
    id: string;
    nudgeType: "vulnerability" | "complaint" | "eod";
    nudgeLabel: string;
    timestamp: string;
    quote: string;
    highlightedPhrase: string;
  }[] = [];

  sampleTranscriptSegments.forEach((seg) => {
    if (seg.nudges) {
      seg.nudges.forEach((nudge, index) => {
        const mins = Math.floor(seg.timestamp / 60);
        const secs = Math.floor(seg.timestamp % 60);
        evidence.push({
          id: `evidence-${seg.id}-${index}`,
          nudgeType: nudge.type as "vulnerability" | "complaint" | "eod",
          nudgeLabel: nudge.type === "vulnerability" ? "Vulnerability Trigger" : "Complaint",
          timestamp: `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`,
          quote: seg.text,
          highlightedPhrase: nudge.phrase,
        });
      });
    }
  });

  return evidence;
};

const advisorActions = [
  {
    title: "Vulnerability Handling",
    items: [
      { label: "Acknowledged customer situation", status: "yes" as const },
      { label: "Expressed empathy or apology", status: "yes" as const },
      { label: "Demonstrated understanding", status: "yes" as const },
    ],
  },
  {
    title: "Right Service Provided",
    items: [
      { label: "Offered specialist or dedicated support", status: "partial" as const },
      { label: "Offered transfer to correct team", status: "partial" as const },
      { label: "Provided appropriate next steps", status: "yes" as const },
    ],
  },
];

const behaviouralNarrative = `The advisor demonstrated strong empathy throughout the call, immediately apologising for the product issue and expressing genuine sympathy regarding the customer's bereavement. Communication was clear and resolution-focused, with the advisor efficiently arranging a replacement order. The offer of specialist support for vulnerability was made but not fully detailed, resulting in partial compliance with vulnerability protocols. Overall tone was professional, caring, and solution-oriented.`;

const behaviouralAssessments = [
  {
    icon: TrendingUp,
    label: "Tone",
    rating: "positive" as const,
    description: "Professional and empathetic throughout the conversation",
  },
  {
    icon: MessageSquare,
    label: "Clarity",
    rating: "positive" as const,
    description: "Clear communication with efficient problem resolution",
  },
  {
    icon: Heart,
    label: "Sensitivity",
    rating: "positive" as const,
    description: "Showed genuine care regarding bereavement situation",
  },
  {
    icon: Shield,
    label: "Compliance",
    rating: "neutral" as const,
    description: "Partially met vulnerability support requirements",
  },
];

const recommendations = [
  {
    id: "1",
    type: "coaching" as const,
    title: "Enhance Vulnerability Support Offering",
    description: "When identifying vulnerability triggers, provide more detailed information about specialist support options available, including specific team names and services offered.",
    priority: "medium" as const,
  },
  {
    id: "2",
    type: "process" as const,
    title: "Product Quality Escalation",
    description: "Consider escalating the button misalignment issue to quality assurance. Multiple identical defects suggest a batch-wide manufacturing issue.",
    priority: "high" as const,
  },
  {
    id: "3",
    type: "training" as const,
    title: "Vulnerability Protocol Refresher",
    description: "Schedule refresher training on vulnerability identification and the full range of support services that should be proactively offered.",
    priority: "low" as const,
  },
];

const AuditDashboard = () => {
  const navigate = useNavigate();
  const [displayedLines, setDisplayedLines] = useState(sampleTranscriptLines);
  const nudges = extractNudges();
  const evidence = extractEvidence();

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-neon-teal/5 rounded-full blur-3xl" />
      </div>

      <Header />

      <main className="relative z-10 max-w-5xl mx-auto px-6 py-6">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Intake
          </Button>
          <div className="h-4 w-px bg-glass-border" />
          <h1 className="text-2xl font-bold gradient-text">Structured i-Audit Results</h1>
        </div>

        <div className="space-y-6">
          {/* Section 1: Call Transcription */}
          <TranscriptSection lines={displayedLines} />

          {/* Section 2: Detected Nudges */}
          <NudgesSection nudges={nudges} />

          {/* Section 3: Supporting Evidence */}
          <EvidenceSection evidence={evidence} />

          {/* Section 4: Advisor Actions */}
          <AdvisorActionsSection categories={advisorActions} />

          {/* Section 5: Behavioural Assessment */}
          <BehaviouralAssessmentSection
            narrative={behaviouralNarrative}
            assessments={behaviouralAssessments}
          />

          {/* Section 6: Recommendations */}
          <RecommendationsSection recommendations={recommendations} />
        </div>
      </main>

      <AuditSummaryFooter
        vulnerabilityStatus="partial"
        complaintStatus="pass"
        confidenceScore={87}
        transcriptLines={displayedLines}
      />
    </div>
  );
};

export default AuditDashboard;
