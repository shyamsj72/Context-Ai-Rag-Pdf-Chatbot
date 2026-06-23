import { useState } from "react";
import axios from "axios";

function App() {
  const [pdf, setPdf] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const uploadPDF = async () => {
    if (!pdf) {
      setStatus("Please choose a PDF first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", pdf);
    setLoading(true);
    setStatus("Uploading...");

    try {
      const res = await axios.post("http://localhost:8000/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setStatus(`${res.data.chunks} chunks created`);
    } catch (error) {
      setStatus("Upload failed. Check backend.");
    }

    setLoading(false);
  }; 

  const askQuestion = async () => {
    if (!question.trim()) {
      setStatus("Please enter a question.");
      return;
    }

    setLoading(true);
    setStatus("Fetching answer...");

    try {
      const res = await axios.post("http://localhost:8000/ask", { question });
      setAnswer(res.data.answer || "No answer returned.");
      setStatus("Answered");
    } catch (error) {
      setStatus("Question failed. Check backend.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16 sm:px-10">
        <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 shadow-soft backdrop-blur-3xl">
          <h1 className="text-4xl font-semibold text-white">ContextLens AI</h1>
          <p className="mt-3 text-slate-300">Upload a PDF and ask questions about its content.</p>

          <div className="mt-8 space-y-6">
            <label className="flex cursor-pointer items-center justify-between rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-sm text-slate-200 transition hover:border-white/20">
              <span>{pdf ? pdf.name : "Choose a PDF file"}</span>
              <input
                type="file"
                accept="application/pdf"
                className="hidden"
                onChange={(e) => setPdf(e.target.files?.[0] ?? null)}
              />
            </label>

            <button
              onClick={uploadPDF}
              disabled={loading}
              className="w-full rounded-full bg-gradient-to-r from-[#8B5CF6] via-[#3B82F6] to-[#06B6D4] px-6 py-4 text-base font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Uploading..." : "Upload PDF"}
            </button>

            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={4}
              placeholder="Ask a question about the uploaded PDF"
              className="w-full resize-none rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4 text-sm text-slate-100 outline-none transition focus:border-[#3B82F6] focus:ring-2 focus:ring-[#3B82F6]/20"
            />

            <button
              onClick={askQuestion}
              disabled={loading}
              className="w-full rounded-full border border-white/10 bg-white/5 px-6 py-4 text-base font-semibold text-white transition hover:border-white/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Thinking..." : "Ask Question"}
            </button>
          </div>

          <div className="mt-8 rounded-[28px] border border-white/10 bg-slate-950/80 p-5">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Status</p>
            <p className="mt-2 text-base text-slate-200">{status || "Ready to upload."}</p>
          </div>

          <div className="mt-6 rounded-[28px] border border-white/10 bg-slate-950/80 p-5">
            <p className="text-sm uppercase tracking-[0.28em] text-slate-500">Answer</p>
            <p className="mt-3 whitespace-pre-wrap text-base leading-7 text-slate-200">{answer || "Your answer will appear here."}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
