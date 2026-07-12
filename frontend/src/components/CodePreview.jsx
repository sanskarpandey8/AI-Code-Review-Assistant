import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import CopyButton from "./CopyButton";

function CodePreview({ code, language }) {

    if (!code) return null;

    const languageMap = {
        Python: "python",
        Java: "java",
        "C++": "cpp",
        JavaScript: "javascript"
    };

    return (

        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-8 mt-8">

<div className="flex justify-between items-center mb-6">

    <h2 className="text-3xl font-bold text-slate-900">
        Code Preview
    </h2>

    <div className="flex items-center gap-3">

        <span className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
            {language}
        </span>

        <CopyButton text={code} />

    </div>

</div>

            <SyntaxHighlighter
                language={languageMap[language] || "text"}
                style={atomOneDark}
                showLineNumbers
                customStyle={{
                    borderRadius: "14px",
                    padding: "24px",
                    fontSize: "15px"
                }}
            >
                {code}
            </SyntaxHighlighter>

        </div>

    );

}

export default CodePreview;