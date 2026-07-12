import {
  Sparkles,
  CircleAlert,
  Lightbulb,
  Clock3,
  HardDrive,
  FileText,
} from "lucide-react";

import ScoreCard from "./analysis/ScoreCard";
import ReviewSection from "./analysis/ReviewSection";
import ComplexityCard from "./analysis/ComplexityCard";
import RefactoredCode from "./analysis/RefactoredCode";

import DownloadReport from "./DownloadReport";
import CodeComparison from "./CodeComparison";

function AnalysisCard({ analysis, language , fileInfo}) {

  if (!analysis) return null;

  return (
    <div className="mt-12">

      <ScoreCard analysis={analysis} />

      <div className="flex justify-end mt-6 mb-8">
    <DownloadReport
        analysis={analysis}
        fileInfo={fileInfo}
    />
</div>

      <h2 className="text-4xl font-bold text-slate-900 mt-12 mb-8">
        AI Review Results
      </h2>

      <div className="space-y-6">

        <ReviewSection
          title="Summary"
          icon={<Sparkles className="text-blue-600 w-5 h-5" />}
        >
          <p className="text-slate-700 leading-8">
            {analysis.summary}
          </p>
        </ReviewSection>

        <ReviewSection
          title="Issues"
          icon={<CircleAlert className="text-red-500 w-5 h-5" />}
        >
          {analysis.issues.length === 0 ? (
            <p className="text-green-600 font-medium">
              ✅ No issues found.
            </p>
          ) : (
            <ul className="list-disc ml-5 space-y-2">
              {analysis.issues.map((issue, index) => (
                <li key={index}>{issue}</li>
              ))}
            </ul>
          )}
        </ReviewSection>

        <ReviewSection
          title="Improvements"
          icon={<Lightbulb className="text-yellow-500 w-5 h-5" />}
        >
          <ul className="list-disc ml-5 space-y-3">
            {analysis.improvements.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </ReviewSection>

        <div className="grid md:grid-cols-2 gap-5">

          <ComplexityCard
            title="Time Complexity"
            value={analysis.time_complexity}
            icon={<Clock3 className="text-blue-500 w-5 h-5" />}
          />

          <ComplexityCard
            title="Space Complexity"
            value={analysis.space_complexity}
            icon={<HardDrive className="text-green-600 w-5 h-5" />}
          />

        </div>

        <div id="documentation">

          <ReviewSection
            title="Documentation"
            icon={<FileText className="text-indigo-600 w-5 h-5" />}
          >
            <p className="text-slate-700 leading-8 whitespace-pre-line">
              {analysis.documentation}
            </p>
          </ReviewSection>

        </div>

        <CodeComparison
    originalCode={fileInfo.content}
    refactoredCode={analysis.refactored_code}
    language={language}
/>

      </div>

    </div>
  );
}

export default AnalysisCard;