import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function DownloadReport({ analysis, fileInfo }) {
  if (!analysis) return null;

  const downloadPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("AI Code Review Report", 14, 20);

    doc.setFontSize(12);

    autoTable(doc, {
      startY: 30,
      head: [["Field", "Value"]],
      body: [
        ["Filename", fileInfo.filename],
        ["Language", fileInfo.language],
        ["Overall Score", `${analysis.overall_score}/100`],
        ["Review Level", analysis.review_level],
        ["Time Complexity", analysis.time_complexity],
        ["Space Complexity", analysis.space_complexity],
      ],
    });

    let y = doc.lastAutoTable.finalY + 10;

    doc.setFontSize(15);
    doc.text("Summary", 14, y);

    y += 8;
    doc.setFontSize(11);

    const summary = doc.splitTextToSize(analysis.summary, 180);
    doc.text(summary, 14, y);

    y += summary.length * 6 + 10;

    doc.setFontSize(15);
    doc.text("Issues", 14, y);

    y += 8;

    analysis.issues.forEach((issue) => {
      const lines = doc.splitTextToSize("• " + issue, 180);
      doc.text(lines, 14, y);
      y += lines.length * 6;
    });

    y += 8;

    doc.setFontSize(15);
    doc.text("Improvements", 14, y);

    y += 8;

    analysis.improvements.forEach((item) => {
      const lines = doc.splitTextToSize("• " + item, 180);
      doc.text(lines, 14, y);
      y += lines.length * 6;
    });

    y += 8;

    doc.setFontSize(15);
    doc.text("Documentation", 14, y);

    y += 8;

    const documentation = doc.splitTextToSize(
      analysis.documentation,
      180
    );

    doc.text(documentation, 14, y);

    doc.addPage();

    doc.setFontSize(18);
    doc.text("AI Refactored Code", 14, 20);

    doc.setFontSize(10);

    const code = doc.splitTextToSize(
      analysis.refactored_code,
      180
    );

    doc.text(code, 14, 30);

    doc.save(`AI_Report_${fileInfo.filename}.pdf`);
  };

  return (
    <button
      onClick={downloadPDF}
      className="
      bg-green-600
      hover:bg-green-700
      text-white
      px-6
      py-3
      rounded-xl
      font-semibold
      transition
      "
    >
      📄 Download AI Report
    </button>
  );
}

export default DownloadReport;