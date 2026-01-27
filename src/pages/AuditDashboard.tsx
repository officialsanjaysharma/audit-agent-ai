import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Header from "@/components/Header";
import TranscriptViewer, { TranscriptLine } from "@/components/TranscriptViewer";
import AuditCard from "@/components/AuditCard";
import SummaryBar from "@/components/SummaryBar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Shield, AlertTriangle, MessageCircleWarning } from "lucide-react";

const sampleTranscript: TranscriptLine[] = [
  {
    id: "1",
    timestamp: "00:00:12",
    speaker: "advisor",
    text: "Good morning, thank you for calling NEXT Customer Service. My name is Sarah. How can I help you today?",
  },
  {
    id: "2",
    timestamp: "00:00:22",
    speaker: "customer",
    text: "Hi Sarah. I'm calling because I received a damaged parcel yesterday, and honestly, I'm really upset about this.",
  },
  {
    id: "3",
    timestamp: "00:00:35",
    speaker: "advisor",
    text: "I'm really sorry to hear that. I can understand how frustrating that must be. Let me look into this for you right away.",
  },
  {
    id: "4",
    timestamp: "00:00:48",
    speaker: "customer",
    text: "This was supposed to be a birthday gift for my daughter, and now it's completely ruined. I can't afford to buy another one right now because I've just lost my job.",
    nudges: [
      { type: "complaint", phrase: "completely ruined", tooltip: "Expression of dissatisfaction identified" },
      { type: "vulnerability", phrase: "can't afford", tooltip: "Financial vulnerability indicator detected" },
      { type: "vulnerability", phrase: "lost my job", tooltip: "Vulnerability detected: financial distress" },
    ],
  },
  {
    id: "5",
    timestamp: "00:01:12",
    speaker: "advisor",
    text: "I completely understand, and I'm so sorry you're going through this difficult time. Let me see what I can do to make this right for you.",
  },
  {
    id: "6",
    timestamp: "00:01:28",
    speaker: "customer",
    text: "I've been a loyal customer for years and this is the first time something like this has happened. I really expected better service from NEXT.",
    nudges: [
      { type: "complaint", phrase: "expected better service", tooltip: "Complaint: service expectation not met" },
    ],
  },
  {
    id: "7",
    timestamp: "00:01:45",
    speaker: "advisor",
    text: "You're absolutely right, and we truly value your loyalty. I want to ensure we resolve this properly. I'm arranging a full refund and a replacement at no extra cost.",
  },
  {
    id: "8",
    timestamp: "00:02:02",
    speaker: "customer",
    text: "That would really help. Thank you. It's been such a stressful time for my family lately.",
    nudges: [
      { type: "vulnerability", phrase: "stressful time", tooltip: "Emotional vulnerability indicator" },
    ],
  },
  {
    id: "9",
    timestamp: "00:02:18",
    speaker: "advisor",
    text: "I completely understand. Your replacement will arrive within 2-3 business days. Is there anything else I can help you with today?",
  },
];

const AuditDashboard = () => {
  const navigate = useNavigate();
  const [displayedLines, setDisplayedLines] = useState<TranscriptLine[]>([]);
  const [activeChips, setActiveChips] = useState<string[]>([]);

  useEffect(() => {
    // Simulate real-time transcript appearance
    const timer = setInterval(() => {
      setDisplayedLines((prev) => {
        if (prev.length < sampleTranscript.length) {
          const nextLine = sampleTranscript[prev.length];
          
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
      />
    </div>
  );
};

export default AuditDashboard;
