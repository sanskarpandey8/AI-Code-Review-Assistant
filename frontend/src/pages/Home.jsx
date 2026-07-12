import Navbar from "../components/Navbar";
import UploadCard from "../components/UploadCard";

function Home() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gradient-to-b from-slate-100 via-blue-50 to-slate-100">
        <div className="max-w-6xl mx-auto px-8 py-12">

          {/* Hero Section */}
          {/* Hero Section */}

<div className="mb-14">

  <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">

    ✨ AI Powered

  </div>

  <h1 className="mt-6 text-6xl font-black text-slate-900 leading-tight max-w-4xl">

    AI Code Review
    <br />
    & Documentation Assistant

  </h1>

  <p className="mt-6 text-xl text-slate-600 max-w-3xl leading-9">

    Instantly analyze your source code using Google's Gemini AI.
    Receive code quality scores, documentation, bug detection,
    complexity analysis, best practice recommendations, and
    automatically generated refactored code.

  </p>

  <div className="flex flex-wrap gap-3 mt-8">

    <span className="bg-white border px-4 py-2 rounded-full shadow-sm">
      🐍 Python
    </span>

    <span className="bg-white border px-4 py-2 rounded-full shadow-sm">
      ⚡ C++
    </span>

    <span className="bg-white border px-4 py-2 rounded-full shadow-sm">
      ☕ Java
    </span>

    <span className="bg-white border px-4 py-2 rounded-full shadow-sm">
      🟨 JavaScript
    </span>

    <span className="bg-blue-600 text-white px-4 py-2 rounded-full shadow-sm">
      Powered by Gemini 2.5 Flash
    </span>

  </div>

</div>

          <UploadCard />

        </div>
      </div>
    </>
  );
}

export default Home;