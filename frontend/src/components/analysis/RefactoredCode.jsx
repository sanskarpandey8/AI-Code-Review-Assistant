import SyntaxHighlighter from "react-syntax-highlighter";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";
import CopyButton from "../CopyButton";

function RefactoredCode({ code, language }) {

    if (!code) return null;

    const languageMap = {
        Python: "python",
        Java: "java",
        "C++": "cpp",
        JavaScript: "javascript"
    };

    return (

        <div className="bg-white rounded-2xl border border-slate-200 p-8">

            <div className="flex justify-between items-center mb-6">

    <h2 className="text-3xl font-bold">

        ✨ AI Refactored Code

    </h2>

    <CopyButton text={code} />

</div>

            <SyntaxHighlighter
                language={languageMap[language] || "text"}
                style={atomOneDark}
                showLineNumbers
            >
                {code}
            </SyntaxHighlighter>

        </div>

    );

}

export default RefactoredCode;