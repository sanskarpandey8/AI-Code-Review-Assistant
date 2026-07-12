function Navbar() {
  return (
    <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-xl">
            AI
          </div>

          <div>
            <h1 className="font-bold text-slate-900">
              Code Review Assistant
            </h1>

            <p className="text-xs text-slate-500">
              Powered by Gemini AI
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="hidden md:flex gap-8 text-slate-600 font-medium">
          <a href="#" className="hover:text-blue-600 transition">
            Home
          </a>

          <a href="#results" className="hover:text-blue-600 transition">
            Results
          </a>

          <a href="#documentation" className="hover:text-blue-600 transition">
            Documentation
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;