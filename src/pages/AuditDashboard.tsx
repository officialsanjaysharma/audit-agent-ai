import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import TranscriptViewer, { TranscriptLine } from "@/components/TranscriptViewer";
import AuditCard from "@/components/AuditCard";
import SummaryBar from "@/components/SummaryBar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, AlertTriangle, MessageCircleWarning } from "lucide-react";
import { sampleTranscriptLines } from "@/data/sampleTranscript";

const AuditDashboard = () => {
  const navigate = useNavigate();
  const [displayedLines, setDisplayedLines] = useState<TranscriptLine[]>([]);
  const [activeChips, setActiveChips] = useState<string[]>([]);

  useEffect(() => {
    // Simulate real-time transcript appearance
    const timer = setInterval(() => {
      setDisplayedLines((prev) => {
        if (prev.length < sampleTranscriptLines.length) {
          const nextLine = sampleTranscriptLines[prev.length] as TranscriptLine;
          
          // Update active chips based on nudges
          if (nextLine.nudges) {
            const newChips: string[] = [];
            nextLine.nudges.forEach(nudge => {
              if (nudge.type === "vulnerability") {
                newChips.push("Potential Vulnerability Trigger");
              } else {
                newChips.push("Complaint Detected");
              }
            });
            setActiveChips(prev => [...new Set([...prev, ...newChips])]);
          }
          
          return [...prev, nextLine];
        }
        clearInterval(timer);
        return prev;
      });
    }, 1200);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Background Effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-neon-purple/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-neon-teal/5 rounded-full blur-3xl" />
      </div>

      <Header />

      <main className="relative z-10 max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center gap-4 mb-6">
          <Button variant="ghost" size="sm" onClick={() => navigate("/")} className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Intake
          </Button>
          <div className="h-4 w-px bg-glass-border" />
          <h1 className="text-2xl font-bold gradient-text">Agentic Audit Dashboard</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Left Panel - Transcript (60%) */}
          <div className="lg:col-span-3 h-[calc(100vh-280px)]">
            <TranscriptViewer lines={displayedLines} activeChips={activeChips} />
          </div>

          {/* Right Panel - Audit Cards (40%) */}
          <div className="lg:col-span-2 space-y-4 overflow-y-auto h-[calc(100vh-280px)] pr-2">
            <AuditCard
              title="Vulnerability – Identification"
              icon={<Shield className="w-5 h-5" />}
              question="Was a customer vulnerability trigger identified?"
              reasoning="Customer mentioned financial difficulty ('can't afford'), job loss, and emotional stress. These qualify as vulnerability triggers requiring immediate acknowledgment and appropriate support protocols."
              status="pass"
            />

            <AuditCard
              title="Vulnerability – Right Service"
              icon={<AlertTriangle className="w-5 h-5" />}
              question="Was the customer provided the right service considering vulnerability?"
              reasoning="Advisor acknowledged the customer's situation and expressed empathy. However, transfer to dedicated vulnerability team was not offered, which is required by compliance guidelines."
              status="partial"
              checklist={[
                { label: "Acknowledged customer situation", checked: true },
                { label: "Expressed empathy / apology", checked: true },
                { label: "Offered transfer to vulnerability team", checked: false },
              ]}
            />

            <AuditCard
              title="Complaints & EOD Detection"
              icon={<MessageCircleWarning className="w-5 h-5" />}
              question="Did the advisor identify a complaint or expression of dissatisfaction?"
              reasoning="Customer explicitly stated dissatisfaction with the damaged parcel and service expectations. The advisor correctly identified this as a complaint and initiated appropriate resolution (refund and replacement)."
              status="pass"
            />
          </div>
        </div>
      </main>

      <SummaryBar
        vulnerabilityStatus="partial"
        complaintStatus="pass"
        confidenceScore={87}
        transcriptLines={displayedLines}
      />
    </div>
  );
};

export default AuditDashboard;
