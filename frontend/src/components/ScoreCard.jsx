import ScoreBar from "./ScoreBar";

function ScoreCard({ analysis }) {

    if (!analysis) return null;

    return (

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mb-8">

            <h2 className="text-3xl font-bold text-slate-900 text-center">

                Overall Code Quality

            </h2>

            <div className="text-center mt-8">

                <div className="text-7xl font-bold text-blue-600">

                    {analysis.overall_score}

                </div>

                <div className="text-xl mt-3 font-semibold text-slate-700">

                    {analysis.review_level}

                </div>

            </div>

            <div className="mt-10">

                <ScoreBar
                    title="Readability"
                    score={analysis.readability_score}
                />

                <ScoreBar
                    title="Maintainability"
                    score={analysis.maintainability_score}
                />

                <ScoreBar
                    title="Best Practices"
                    score={analysis.best_practices_score}
                />

            </div>

        </div>

    );

}

export default ScoreCard;