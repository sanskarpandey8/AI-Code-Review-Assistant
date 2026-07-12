import { useState } from "react";

import api from "../api/api";

import FileInfo from "./FileInfo";
import CodePreview from "./CodePreview";
import AnalysisCard from "./AnalysisCard";
import LoadingOverlay from "./LoadingOverlay";

import ChatAssistant from "./ChatAssistant";

function UploadCard() {
  const [selectedFile, setSelectedFile] = useState(null);

  const [fileInfo, setFileInfo] = useState(null);

  const [analysis, setAnalysis] = useState(null);

  const [uploading, setUploading] = useState(false);

  const [analyzing, setAnalyzing] = useState(false);

  function handleFileChange(event) {
    setSelectedFile(event.target.files[0]);
  }

  async function handleUpload() {
    if (!selectedFile) {
      alert("Please select a file.");
      return;
    }

    setUploading(true);

    const formData = new FormData();

    formData.append("file", selectedFile);

    try {
      const response = await api.post("/upload/", formData);

      setFileInfo(response.data);

      setAnalysis(null);
    } catch (error) {
      console.error(error);

      alert("Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  async function handleAnalyze() {
    setAnalyzing(true);

    try {
      const response = await api.post("/analyze/", {
        filename: fileInfo.filename,
      });

      setAnalysis(response.data.analysis);
    } catch (error) {
      console.error(error);

      alert("Analysis failed.");
    } finally {
      setAnalyzing(false);
    }
  }

  return (

<div className="bg-white rounded-3xl shadow-md p-10">

    <h2 className="text-4xl font-bold text-slate-900">
        Upload Source Code
    </h2>

    <p className="text-slate-500 mt-2 mb-8">
        Upload a supported source code file for AI analysis.
    </p>

    <label
        className="
        flex
        flex-col
        items-center
        justify-center
        border-2
        border-dashed
        border-slate-300
        rounded-2xl
        p-14
        cursor-pointer
        hover:border-blue-500
        transition
        "
    >

        <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-16 h-16 text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
        >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 12v9m0-9l-3 3m3-3l3 3"
            />
        </svg>

        <p className="mt-5 text-2xl font-bold">
            Drag & Drop your file
        </p>

        <p className="text-slate-500">
            or click to browse
        </p>

        <p className="text-sm text-slate-400 mt-2">
            .py • .cpp • .java • .js
        </p>

        <input
            type="file"
            accept=".py,.cpp,.java,.js"
            onChange={handleFileChange}
            className="hidden"
        />

    </label>

    {selectedFile && (

        <div className="mt-6 rounded-lg bg-blue-50 p-4">

            <p className="text-blue-800 font-medium">

                📄 {selectedFile.name}

            </p>

        </div>

    )}

    <button
        onClick={handleUpload}
        disabled={uploading}
        className="
        mt-8
        w-full
        bg-blue-600
        hover:bg-blue-700
        disabled:bg-blue-300
        text-white
        py-4
        rounded-xl
        text-lg
        font-semibold
        transition
        "
    >

        {uploading ? "Uploading..." : "Upload File"}

    </button>

    {fileInfo && (

        <div className="grid lg:grid-cols-2 gap-6 mt-8">

            <FileInfo fileInfo={fileInfo} />

            <CodePreview
                code={fileInfo.content}
                language={fileInfo.language}
            />

        </div>

    )}

    {fileInfo && (

        <button
            onClick={handleAnalyze}
            disabled={analyzing}
            className="
            mt-8
            w-full
            bg-slate-900
            hover:bg-slate-800
            disabled:bg-slate-500
            text-white
            py-4
            rounded-xl
            text-lg
            font-semibold
            transition
            "
        >

            {analyzing
                ? "AI is analyzing..."
                : "Analyze with AI"}

        </button>

    )}

<div id="results">

    {analysis ? (
        <>
            <AnalysisCard
                analysis={analysis}
                language={fileInfo?.language}
                fileInfo={fileInfo}
            />

            <ChatAssistant
                filename={fileInfo.filename}
            />
        </>
    ) : null}

</div>
</div>

);
}

export default UploadCard;