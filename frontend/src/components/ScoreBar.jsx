function ScoreBar({ title, score }) {
    return (
        <div className="mb-5">

            <div className="flex justify-between mb-2">

                <span className="font-medium text-slate-700">
                    {title}
                </span>

                <span className="font-semibold text-slate-900">
                    {score}%
                </span>

            </div>

            <div className="w-full bg-slate-200 rounded-full h-3">

                <div
                    className="bg-blue-600 h-3 rounded-full transition-all duration-700"
                    style={{ width: `${score}%` }}
                />

            </div>

        </div>
    );
}

export default ScoreBar;