import { useState } from "react";
import api from "../api/api";

function ChatAssistant({ filename }) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAsk() {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const response = await api.post("/chat/", {
        filename,
        question,
      });

      setAnswer(response.data.answer);
    } catch (error) {
      console.error(error);
      alert("Failed to get AI response.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 mt-10">

      <h2 className="text-3xl font-bold mb-2">
        💬 Ask AI About Your Code
      </h2>

      <p className="text-slate-500 mb-6">
        Ask questions about the uploaded source code.
      </p>

      <textarea
        rows={4}
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Example: Explain this algorithm in simple words..."
        className="w-full border rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        onClick={handleAsk}
        disabled={loading}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition"
      >
        {loading ? "Thinking..." : "Ask AI"}
      </button>

      {answer && (
        <div className="mt-8 bg-slate-50 border rounded-xl p-6">

          <h3 className="text-xl font-bold mb-3">
            🤖 Gemini Answer
          </h3>

          <p className="leading-8 whitespace-pre-wrap text-slate-700">
            {answer}
          </p>

        </div>
      )}

    </div>
  );
}

export default ChatAssistant;