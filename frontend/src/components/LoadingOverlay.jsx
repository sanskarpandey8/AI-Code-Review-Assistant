function LoadingOverlay({ text }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">

      <div className="bg-white rounded-3xl shadow-xl p-10 w-[420px]">

        <div className="flex justify-center">

          <div className="w-14 h-14 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>

        </div>

        <h2 className="mt-8 text-2xl font-bold text-center">

          {text}

        </h2>

        <p className="mt-3 text-slate-500 text-center">

          This usually takes a few seconds...

        </p>

        <div className="mt-8 w-full bg-slate-200 rounded-full h-2">

          <div className="h-2 bg-blue-600 rounded-full animate-pulse w-3/4"></div>

        </div>

      </div>

    </div>
  );
}

export default LoadingOverlay;