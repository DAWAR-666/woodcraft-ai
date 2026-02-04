import jsPDF from "jspdf";

import { autoTable } from 'jspdf-autotable'

// Define the interface to match your Gemini JSON result
interface WoodworkingProject {
  title: string;
  lumber_list: { item: string; actual_dim: string; qty: number }[];
  hardware: string[];
  assembly_steps: string[];
  tools: string[];
}
// ... (imports and interface remain the same)

export const downloadBlueprint = (data: WoodworkingProject) => {
  const doc = new jsPDF({
    orientation: "p",
    unit: "mm",
    format: "a4",
  });

  const addHeader = (pdf: jsPDF) => {
    pdf.setFillColor(11, 11, 11);
    pdf.rect(0, 0, 210, 40, "F");
    pdf.setTextColor(245, 240, 236);
    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(22);
    pdf.text("WOODCRAFT AI", 15, 20);
    pdf.setFontSize(12);
    pdf.text("OFFICIAL DIY BLUEPRINT", 15, 30);
    pdf.setTextColor(11, 11, 11);
    pdf.setFontSize(10);
    pdf.setFont("helvetica", "normal");
  };
  
  addHeader(doc);

  doc.setTextColor(11, 11, 11);
  doc.setFontSize(18);
  doc.text(data.title.toUpperCase(), 15, 55);

  const tableRows = data.lumber_list.map((l) => [l.item, l.actual_dim, l.qty]);
  
  autoTable(doc, {
    startY: 65,
    head: [["Item", "Actual Dimensions", "Quantity"]],
    body: tableRows,
    headStyles: { fillColor: [255, 140, 0] },
    alternateRowStyles: { fillColor: [245, 240, 236] },
    margin: { left: 15, right: 15 },
  });

  // --- Side-by-Side Lists ---
  let startY = (doc as any).lastAutoTable.finalY + 15;
  let leftY = startY;
  let rightY = startY;
  const colWidth = 85;

  // 5a. Hardware List
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Hardware List", 15, leftY);
  leftY += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  data.hardware.forEach((item) => {
    const lines = doc.splitTextToSize(`- ${item}`, colWidth);
    // Safety check: if hardware list is too long for the page
    if (leftY + lines.length * 7 > 285) {
        doc.addPage();
        addHeader(doc);
        leftY = 55; // Reset to top of new page
        rightY = 55; // Align both columns on new page
    }
    doc.text(lines, 15, leftY);
    leftY += lines.length * 7;
  });

  // 5b. Tools List (Start back at the same startY unless hardware pushed to new page)
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Tools List", 110, rightY);
  rightY += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  data.tools.forEach((item) => {
    const lines = doc.splitTextToSize(`- ${item}`, colWidth);
    // Safety check: if tools list is too long for the page
    if (rightY + lines.length * 7 > 285) {
        doc.addPage();
        addHeader(doc);
        rightY = 55;
        leftY = 55;
    }
    doc.text(lines, 110, rightY);
    rightY += lines.length * 7;
  });

  // --- Assembly Instructions ---
  let yPosition = Math.max(leftY, rightY) + 12;
  
  // Ensure "Assembly Instructions" header doesn't get orphaned at the bottom
  if (yPosition > 270) {
    doc.addPage();
    addHeader(doc);
    yPosition = 55;
  }

  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Assembly Instructions", 15, yPosition);
  yPosition += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  data.assembly_steps.forEach((step, index) => {
    const stepText = `${index + 1}. ${step}`;
    const lines = doc.splitTextToSize(stepText, 180);
    
    if (yPosition + lines.length * 7 > 285) {
      doc.addPage();
      addHeader(doc);
      yPosition = 55;
    }
    
    doc.text(lines, 15, yPosition);
    yPosition += lines.length * 7;
  });

  doc.save(`${data.title.replace(/\s+/g, "_")}_plan.pdf`);
};