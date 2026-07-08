import UploadCard from "../components/UploadCard";

function Home() {
  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-6xl mx-auto px-8 py-12">

        <h1 className="text-5xl font-bold text-slate-900">
          AI Code Review Assistant
        </h1>

        <p className="mt-3 text-xl text-slate-600">
          Upload your source code and receive AI-powered code reviews and
          documentation.
        </p>

        <div className="mt-10">
          <UploadCard />
        </div>

      </div>
    </div>
  );
}

export default Home;