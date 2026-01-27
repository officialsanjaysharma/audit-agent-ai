import { TranscriptSegment } from "@/components/LiveTranscription";

// Transcript segments synced to the sample audio
// Each segment has a timestamp (in seconds) when it should appear
export const sampleTranscriptSegments: TranscriptSegment[] = [
  {
    id: "1",
    timestamp: 0.5,
    endTime: 4,
    speaker: "advisor",
    text: "Good morning, thank you for calling NEXT Customer Service. My name is Sarah. How can I help you today?",
  },
  {
    id: "2",
    timestamp: 5,
    endTime: 10,
    speaker: "customer",
    text: "Hi Sarah. I'm calling because I received a damaged parcel yesterday, and honestly, I'm really upset about this.",
  },
  {
    id: "3",
    timestamp: 11,
    endTime: 17,
    speaker: "advisor",
    text: "I'm really sorry to hear that. I can understand how frustrating that must be. Let me look into this for you right away.",
  },
  {
    id: "4",
    timestamp: 18,
    endTime: 30,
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
    timestamp: 32,
    endTime: 42,
    speaker: "advisor",
    text: "I completely understand, and I'm so sorry you're going through this difficult time. Let me see what I can do to make this right for you.",
  },
  {
    id: "6",
    timestamp: 44,
    endTime: 55,
    speaker: "customer",
    text: "I've been a loyal customer for years and this is the first time something like this has happened. I really expected better service from NEXT.",
    nudges: [
      { type: "complaint", phrase: "expected better service", tooltip: "Complaint: service expectation not met" },
    ],
  },
  {
    id: "7",
    timestamp: 57,
    endTime: 70,
    speaker: "advisor",
    text: "You're absolutely right, and we truly value your loyalty. I want to ensure we resolve this properly. I'm arranging a full refund and a replacement at no extra cost.",
  },
  {
    id: "8",
    timestamp: 72,
    endTime: 82,
    speaker: "customer",
    text: "That would really help. Thank you. It's been such a stressful time for my family lately.",
    nudges: [
      { type: "vulnerability", phrase: "stressful time", tooltip: "Emotional vulnerability indicator" },
    ],
  },
  {
    id: "9",
    timestamp: 84,
    endTime: 95,
    speaker: "advisor",
    text: "I completely understand. Your replacement will arrive within 2-3 business days. Is there anything else I can help you with today?",
  },
];

// Convert segments to the legacy format for the AuditDashboard
export const sampleTranscriptLines = sampleTranscriptSegments.map((seg) => ({
  id: seg.id,
  timestamp: formatTimestamp(seg.timestamp),
  speaker: seg.speaker,
  text: seg.text,
  nudges: seg.nudges,
}));

function formatTimestamp(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `00:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
}
