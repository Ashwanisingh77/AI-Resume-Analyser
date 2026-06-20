import { Download } from 'lucide-react';
import jsPDF from 'jspdf';
import { ResumeAnalysis } from '../types';

interface DownloadReportProps {
  analysis: ResumeAnalysis;
  resumeText: string;
}

export default function DownloadReport({ analysis }: DownloadReportProps) {
  const downloadPDF = () => {
    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    let yPosition = 20;

    doc.setFontSize(20);
    doc.text('Resume Analysis Report', margin, yPosition);
    yPosition += 15;

    doc.setFontSize(12);
    doc.text(`Generated: ${new Date().toLocaleDateString()}`, margin, yPosition);
    yPosition += 15;

    doc.setFontSize(16);
    doc.text('Overall Score', margin, yPosition);
    yPosition += 10;
    doc.setFontSize(24);
    doc.text(`${analysis.score}/100`, margin, yPosition);
    yPosition += 15;

    doc.setFontSize(14);
    doc.text('AI Summary', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    const summaryLines = doc.splitTextToSize(analysis.summary, pageWidth - 2 * margin);
    doc.text(summaryLines, margin, yPosition);
    yPosition += summaryLines.length * 5 + 10;

    doc.setFontSize(14);
    doc.text('Skills Analysis', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.text(`Found: ${analysis.skills.found.length} skills`, margin, yPosition);
    yPosition += 6;
    doc.text(`Score: ${analysis.skills.score}%`, margin, yPosition);
    yPosition += 10;

    doc.setFontSize(14);
    doc.text('Experience & Education', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.text(`Experience: ${analysis.experience.years} years (${analysis.experience.score}%)`, margin, yPosition);
    yPosition += 6;
    doc.text(`Education Score: ${analysis.education.score}%`, margin, yPosition);
    yPosition += 6;
    doc.text(`Projects Found: ${analysis.projects.found}`, margin, yPosition);
    yPosition += 10;

    doc.setFontSize(14);
    doc.text('ATS Score', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    doc.text(`${analysis.atsScore}% ATS Compatible`, margin, yPosition);
    yPosition += 10;

    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.text('Strengths', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    analysis.strengths.forEach((strength, index) => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      const lines = doc.splitTextToSize(`${index + 1}. ${strength}`, pageWidth - 2 * margin);
      doc.text(lines, margin, yPosition);
      yPosition += lines.length * 6;
    });
    yPosition += 5;

    if (yPosition > 250) {
      doc.addPage();
      yPosition = 20;
    }

    doc.setFontSize(14);
    doc.text('Suggestions', margin, yPosition);
    yPosition += 8;
    doc.setFontSize(10);
    analysis.suggestions.slice(0, 5).forEach((suggestion, index) => {
      if (yPosition > 270) {
        doc.addPage();
        yPosition = 20;
      }
      const lines = doc.splitTextToSize(`${index + 1}. ${suggestion}`, pageWidth - 2 * margin);
      doc.text(lines, margin, yPosition);
      yPosition += lines.length * 6;
    });

    doc.save('resume-analysis-report.pdf');
  };

  const downloadText = () => {
    let report = 'RESUME ANALYSIS REPORT\n';
    report += '='.repeat(50) + '\n\n';
    report += `Generated: ${new Date().toLocaleString()}\n\n`;

    report += `OVERALL SCORE: ${analysis.score}/100\n\n`;

    report += '--- AI SUMMARY ---\n';
    report += `${analysis.summary}\n\n`;

    report += '--- SKILLS ANALYSIS ---\n';
    report += `Skills Score: ${analysis.skills.score}%\n`;
    report += `Found Skills (${analysis.skills.found.length}): ${analysis.skills.found.join(', ')}\n\n`;

    report += '--- EXPERIENCE & EDUCATION ---\n';
    report += `Experience: ${analysis.experience.years} years (Score: ${analysis.experience.score}%)\n`;
    report += `Education Score: ${analysis.education.score}%\n`;
    report += `Projects Found: ${analysis.projects.found}\n\n`;

    report += '--- ATS OPTIMIZATION ---\n';
    report += `ATS Score: ${analysis.atsScore}%\n`;
    if (analysis.atsIssues.length > 0) {
      report += 'ATS Issues:\n';
      analysis.atsIssues.forEach((issue, i) => {
        report += `  ${i + 1}. ${issue}\n`;
      });
    }
    report += '\n';

    report += '--- STRENGTHS ---\n';
    analysis.strengths.forEach((strength, i) => {
      report += `  ${i + 1}. ${strength}\n`;
    });
    report += '\n';

    if (analysis.weaknesses.length > 0) {
      report += '--- AREAS TO IMPROVE ---\n';
      analysis.weaknesses.forEach((weakness, i) => {
        report += `  ${i + 1}. ${weakness}\n`;
      });
      report += '\n';
    }

    report += '--- AI SUGGESTIONS ---\n';
    analysis.suggestions.forEach((suggestion, i) => {
      report += `  ${i + 1}. ${suggestion}\n`;
    });

    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resume-analysis-report.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="glass-card rounded-2xl p-6 sm:p-8 animate-fade-in">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2 text-center">
        Download Your Analysis
      </h2>
      <p className="text-sm text-gray-500 dark:text-gray-400 text-center mb-6">
        Save your report for future reference
      </p>
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <button
          onClick={downloadPDF}
          id="download-pdf-btn"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-brand-600 to-accent-600 hover:from-brand-700 hover:to-accent-700 text-white rounded-xl font-medium transition-all duration-300 shadow-lg shadow-brand-500/20 hover:shadow-xl hover:shadow-brand-500/30 hover:-translate-y-0.5"
        >
          <Download className="w-5 h-5" />
          Download PDF
        </button>
        <button
          onClick={downloadText}
          id="download-txt-btn"
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 dark:bg-gray-700/80 hover:bg-gray-200 dark:hover:bg-gray-600/80 text-gray-700 dark:text-gray-200 rounded-xl font-medium transition-all duration-300 border border-gray-200/50 dark:border-gray-600/50 hover:-translate-y-0.5 hover:shadow-md"
        >
          <Download className="w-5 h-5" />
          Download TXT
        </button>
      </div>
    </div>
  );
}
