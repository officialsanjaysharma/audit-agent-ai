import jsPDF from "jspdf";

interface AuditData {
  callId: string;
  date: string;
  duration: string;
  confidenceScore: number;
  vulnerabilityStatus: "pass" | "fail" | "partial";
  complaintStatus: "pass" | "fail" | "partial";
  auditCards: {
    title: string;
    question: string;
    reasoning: string;
    status: "pass" | "fail" | "partial";
    checklist?: { label: string; checked: boolean }[];
  }[];
  transcript: {
    timestamp: string;
    speaker: string;
    text: string;
  }[];
}

const statusLabels = {
  pass: "✓ Pass",
  fail: "✗ Fail",
  partial: "⚠ Needs Improvement",
};

const statusColors = {
  pass: [34, 197, 94] as [number, number, number],
  fail: [239, 68, 68] as [number, number, number],
  partial: [234, 179, 8] as [number, number, number],
};

export const generateAuditPDF = (data: AuditData): void => {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 20;
  let yPos = 20;

  // Helper function for text wrapping
  const addWrappedText = (text: string, x: number, y: number, maxWidth: number, lineHeight: number = 5): number => {
    const lines = doc.splitTextToSize(text, maxWidth);
    doc.text(lines, x, y);
    return y + lines.length * lineHeight;
  };

  // Header
  doc.setFillColor(15, 15, 23);
  doc.rect(0, 0, pageWidth, 45, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("i-Audit", margin, yPos + 8);

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 180, 190);
  doc.text("Agentic AI Compliance Report", margin, yPos + 16);

  // Report metadata
  doc.setFontSize(9);
  doc.text(`Report ID: ${data.callId}`, pageWidth - margin - 60, yPos + 5);
  doc.text(`Generated: ${data.date}`, pageWidth - margin - 60, yPos + 11);
  doc.text(`Call Duration: ${data.duration}`, pageWidth - margin - 60, yPos + 17);

  yPos = 55;

  // Executive Summary Box
  doc.setFillColor(25, 25, 35);
  doc.roundedRect(margin, yPos, pageWidth - margin * 2, 40, 3, 3, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(12);
  doc.setFont("helvetica", "bold");
  doc.text("Executive Summary", margin + 10, yPos + 12);

  // Confidence Score
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 180, 190);
  doc.text("Confidence Score:", margin + 10, yPos + 24);
  doc.setTextColor(0, 210, 211);
  doc.setFont("helvetica", "bold");
  doc.text(`${data.confidenceScore}%`, margin + 55, yPos + 24);

  // Status indicators
  const vulnColor = statusColors[data.vulnerabilityStatus];
  const compColor = statusColors[data.complaintStatus];

  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(180, 180, 190);
  doc.text("Vulnerability Handling:", margin + 10, yPos + 32);
  doc.setTextColor(vulnColor[0], vulnColor[1], vulnColor[2]);
  doc.text(statusLabels[data.vulnerabilityStatus], margin + 60, yPos + 32);

  doc.setTextColor(180, 180, 190);
  doc.text("Complaint Detection:", pageWidth / 2, yPos + 32);
  doc.setTextColor(compColor[0], compColor[1], compColor[2]);
  doc.text(statusLabels[data.complaintStatus], pageWidth / 2 + 45, yPos + 32);

  yPos = 105;

  // Audit Findings Section
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Audit Findings", margin, yPos);

  yPos += 10;

  // Audit Cards
  data.auditCards.forEach((card) => {
    // Check if we need a new page
    if (yPos > 240) {
      doc.addPage();
      yPos = 20;
    }

    const cardColor = statusColors[card.status];

    // Card background
    doc.setFillColor(25, 25, 35);
    doc.roundedRect(margin, yPos, pageWidth - margin * 2, 50, 2, 2, "F");

    // Status indicator bar
    doc.setFillColor(cardColor[0], cardColor[1], cardColor[2]);
    doc.rect(margin, yPos, 4, 50, "F");

    // Card title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text(card.title, margin + 12, yPos + 10);

    // Status badge
    doc.setFontSize(9);
    doc.setTextColor(cardColor[0], cardColor[1], cardColor[2]);
    doc.text(statusLabels[card.status], pageWidth - margin - 35, yPos + 10);

    // Question
    doc.setTextColor(180, 180, 190);
    doc.setFontSize(9);
    doc.setFont("helvetica", "italic");
    yPos = addWrappedText(card.question, margin + 12, yPos + 18, pageWidth - margin * 2 - 20, 4);

    // Reasoning
    doc.setFont("helvetica", "normal");
    doc.setTextColor(150, 150, 160);
    yPos = addWrappedText(card.reasoning, margin + 12, yPos + 4, pageWidth - margin * 2 - 20, 4);

    // Checklist if available
    if (card.checklist && card.checklist.length > 0) {
      yPos += 4;
      card.checklist.forEach((item) => {
        if (yPos > 270) {
          doc.addPage();
          yPos = 20;
        }
        const checkmark = item.checked ? "✓" : "○";
        const checkColor = item.checked ? [34, 197, 94] : [150, 150, 160];
        doc.setTextColor(checkColor[0], checkColor[1], checkColor[2]);
        doc.text(`  ${checkmark} ${item.label}`, margin + 12, yPos);
        yPos += 5;
      });
    }

    yPos += 15;
  });

  // Transcript Section (new page)
  doc.addPage();
  yPos = 20;

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Call Transcript", margin, yPos);

  yPos += 12;

  // Transcript entries
  data.transcript.forEach((entry) => {
    if (yPos > 270) {
      doc.addPage();
      yPos = 20;
    }

    // Timestamp
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 130);
    doc.setFont("helvetica", "normal");
    doc.text(entry.timestamp, margin, yPos);

    // Speaker
    const speakerColor = entry.speaker === "Customer" ? [255, 255, 255] : [96, 165, 250];
    doc.setTextColor(speakerColor[0], speakerColor[1], speakerColor[2]);
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    doc.text(entry.speaker, margin + 25, yPos);

    // Text
    doc.setFont("helvetica", "normal");
    doc.setTextColor(200, 200, 210);
    yPos = addWrappedText(entry.text, margin + 55, yPos, pageWidth - margin - 60, 4);
    yPos += 6;
  });

  // Footer on all pages
  const pageCount = doc.internal.pages.length - 1;
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.setTextColor(100, 100, 110);
    doc.text(
      `i-Audit Compliance Report | Page ${i} of ${pageCount} | Confidential`,
      pageWidth / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: "center" }
    );
  }

  // Save the PDF
  doc.save(`i-audit-report-${data.callId}.pdf`);
};

export const createAuditData = (
  displayedLines: { timestamp: string; speaker: string; text: string }[],
  vulnerabilityStatus: "pass" | "fail" | "partial",
  complaintStatus: "pass" | "fail" | "partial",
  confidenceScore: number
): AuditData => {
  return {
    callId: `AUDIT-${Date.now().toString(36).toUpperCase()}`,
    date: new Date().toLocaleString(),
    duration: displayedLines.length > 0 ? displayedLines[displayedLines.length - 1].timestamp : "00:00",
    confidenceScore,
    vulnerabilityStatus,
    complaintStatus,
    auditCards: [
      {
        title: "Vulnerability – Identification",
        question: "Was a customer vulnerability trigger identified?",
        reasoning:
          "Customer mentioned financial difficulty ('can't afford'), job loss, and emotional stress. These qualify as vulnerability triggers requiring immediate acknowledgment and appropriate support protocols.",
        status: "pass",
      },
      {
        title: "Vulnerability – Right Service",
        question: "Was the customer provided the right service considering vulnerability?",
        reasoning:
          "Advisor acknowledged the customer's situation and expressed empathy. However, transfer to dedicated vulnerability team was not offered, which is required by compliance guidelines.",
        status: vulnerabilityStatus,
        checklist: [
          { label: "Acknowledged customer situation", checked: true },
          { label: "Expressed empathy / apology", checked: true },
          { label: "Offered transfer to vulnerability team", checked: false },
        ],
      },
      {
        title: "Complaints & EOD Detection",
        question: "Did the advisor identify a complaint or expression of dissatisfaction?",
        reasoning:
          "Customer explicitly stated dissatisfaction with the damaged parcel and service expectations. The advisor correctly identified this as a complaint and initiated appropriate resolution (refund and replacement).",
        status: complaintStatus,
      },
    ],
    transcript: displayedLines.map((line) => ({
      timestamp: line.timestamp,
      speaker: line.speaker === "customer" ? "Customer" : "Advisor",
      text: line.text,
    })),
  };
};
