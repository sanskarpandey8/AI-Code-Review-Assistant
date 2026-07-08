import ScoreCard from "./ScoreCard";

import {
  Sparkles,
  CircleAlert,
  Lightbulb,
 Clock3,
  HardDrive
} from "lucide-react";




function Section({ icon, title, children }) {
  return (
    <div className="border border-slate-200 rounded-xl p-5 bg-white">
      <div className="flex items-center gap-2 mb-3">

        {icon}

        <h3 className="font-semibold text-lg text-slate-800">
          {title}
        </h3>

      </div>

      {children}
    </div>
  );
}

function AnalysisCard({ analysis }) {

  if (!analysis) return null;

  return (

    <div className="mt-10">

        <ScoreCard analysis={analysis} />

      <h2 className="text-3xl font-bold text-slate-900 mb-6">
        AI Review Results
      </h2>

      <div className="space-y-5">

        <Section
          title="Summary"
          icon={<Sparkles className="text-blue-600 w-5 h-5" />}
        >
          <p className="text-slate-700 leading-7">
            {analysis.summary}
          </p>
        </Section>

        <Section
          title="Issues"
          icon={<CircleAlert className="text-red-500 w-5 h-5" />}
        >

          {
            analysis.issues.length === 0 ?

              <p className="text-green-600">
                No issues found.
              </p>

              :

              <ul className="list-disc ml-5 space-y-2">

                {
                  analysis.issues.map((issue, index) => (

                    <li key={index}>
                      {issue}
                    </li>

                  ))
                }

              </ul>

          }

        </Section>

        <Section
          title="Improvements"
          icon={<Lightbulb className="text-yellow-500 w-5 h-5" />}
        >

          <ul className="list-disc ml-5 space-y-2">

            {
              analysis.improvements.map((item, index) => (

                <li key={index}>
                  {item}
                </li>

              ))
            }

          </ul>

        </Section>

        <div className="grid md:grid-cols-2 gap-5">

          <Section
            title="Time Complexity"
            icon={<Clock3 className="text-blue-500 w-5 h-5" />}
          >

            <p className="font-semibold">
              {analysis.time_complexity}
            </p>

          </Section>

          <Section
            title="Space Complexity"
            icon={<HardDrive className="text-green-600 w-5 h-5" />}
          >

            <p className="font-semibold">
              {analysis.space_complexity}
            </p>

          </Section>

          <Section
    title="Documentation"
    icon={<Sparkles className="text-indigo-600 w-5 h-5" />}
>
    <p className="text-slate-700 leading-7">
        {analysis.documentation}
    </p>
</Section>

        </div>

      </div>

    </div>

  );

}

export default AnalysisCard;