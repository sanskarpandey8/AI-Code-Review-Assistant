import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import CopyButton from "./CopyButton";

function CodeComparison({
  originalCode,
  refactoredCode,
  language,
}) {
  if (!originalCode || !refactoredCode) return null;

  const languageMap = {
    Python: "python",
    Java: "java",
    "C++": "cpp",
    JavaScript: "javascript",
  };

  const lang = languageMap[language] || "text";

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mt-10">

      <h2 className="text-3xl font-bold mb-8">
        ⚖️ Original vs AI Refactored
      </h2>

      <div className="grid lg:grid-cols-2 gap-6">

        <div>

          <div className="flex justify-between items-center mb-3">

            <h3 className="font-bold text-lg">
              Original Code
            </h3>

            <CopyButton text={originalCode} />

          </div>

          <SyntaxHighlighter
            language={lang}
            style={atomOneDark}
            showLineNumbers
            customStyle={{
              borderRadius: "12px",
              minHeight: "400px",
            }}
          >
            {originalCode}
          </SyntaxHighlighter>

        </div>

        <div>

          <div className="flex justify-between items-center mb-3">

            <h3 className="font-bold text-lg">
              AI Refactored
            </h3>

            <CopyButton text={refactoredCode} />

          </div>

          <SyntaxHighlighter
            language={lang}
            style={atomOneDark}
            showLineNumbers
            customStyle={{
              borderRadius: "12px",
              minHeight: "400px",
            }}
          >
            {refactoredCode}
          </SyntaxHighlighter>

        </div>

      </div>

    </div>
  );
}

export default CodeComparison;