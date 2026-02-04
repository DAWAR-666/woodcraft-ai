import jsPDF from "jspdf";

import { autoTable } from 'jspdf-autotable'

// Define the interface to match your Gemini JSON result
interface WoodworkingProject {
  title: string;
  lumber_list: { item: string; actual_dim: string; qty: number }[];
  hardware: string[];
  assembly_steps: string[];
}

export const downloadBlueprint = (data: WoodworkingProject) => {
  // 1. Initialize A4 portrait document
  const doc = new jsPDF({
    orientation: "p",
    unit: "mm",
    format: "a4",
  });

  // 2. Add Branding (Noir Wood Aesthetic)
  doc.setFillColor(11, 11, 11); // Deep Charcoal
  doc.rect(0, 0, 210, 40, "F");
  
  doc.setTextColor(245, 240, 236); // Ivory Text
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text("WOODCRAFT AI", 15, 20);
  
  doc.setFontSize(12);
  doc.text("OFFICIAL DIY BLUEPRINT", 15, 30);

  // 3. Project Title and Meta
  doc.setTextColor(11, 11, 11);
  doc.setFontSize(18);
  doc.text(data.title.toUpperCase(), 15, 55);

  // 4. Generate Material Table (Using jspdf-autotable)
  // Convert your JSON array into a 2D array of strings
  const tableRows = data.lumber_list.map((l) => [
    l.item,
    l.actual_dim,
    l.qty
  ]);
  
  autoTable(doc,{
    startY: 65,
    head:[["Item", "Actual Dimensions", "Quantity"]],
    body: tableRows,
    headStyles: { fillColor: [255, 140, 0] }, // Construction Orange
    alternateRowStyles: { fillColor: [245, 240, 236] },
    margin: { left: 15, right: 15 },
  });

  // 5. Assembly Steps (Handling multi-line text)
  let yPosition = (doc as any).lastAutoTable.finalY + 15;
  doc.setFontSize(14);
  doc.text("Assembly Instructions", 15, yPosition);
  yPosition += 8;

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");

  data.assembly_steps.forEach((step) => {
    const stepText = `${step}`;
    // Split text automatically if it is wider than the page
    const lines = doc.splitTextToSize(stepText, 180);
    
    // Check if we need a new page before drawing
    if (yPosition + lines.length * 7 > 280) {
      doc.addPage();
      yPosition = 20;
    }
    
    doc.text(lines, 15, yPosition);
    yPosition += lines.length * 7; // Increment based on number of wrapped lines
  });

  // 6. Final Save/Download
  doc.save(`${data.title.replace(/\s+/g, "_")}_plan.pdf`);
};