import { motion } from "framer-motion";

const pillars = [
  { label: "React", description: "Modern interactive frontend with polished motion." },
  { label: "FastAPI", description: "Lightweight Python backend serving the RAG API." },
  { label: "LangChain", description: "Orchestrates embeddings, retrieval, and prompts." },
  { label: "ChromaDB", description: "Persistent vector store powering semantic search." },
  { label: "Gemini/OpenAI", description: "Advanced LLM intelligence for accurate answers." },
  { label: "RAG Pipeline", description: "Document context is fused into each response." },
];

export default function ArchitectureSection() {
  return (
    <section className="relative px-6 pb-20 pt-24 sm:px-10 lg:px-14">
      <div className="glass-card mx-auto max-w-7xl border-white/10 p-10">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Tech stack</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">Sophisticated architecture for enterprise knowledge</h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="grid gap-8 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-6 rounded-[32px] border border-white/10 bg-slate-950/80 p-8 shadow-soft backdrop-blur-3xl">
            <div className="grid gap-4">
              {pillars.map((pillar) => (
                <div key={pillar.label} className="rounded-3xl border border-white/10 bg-white/5 p-5 transition hover:-translate-y-1 hover:border-white/20">
                  <p className="text-sm uppercase tracking-[0.28em] text-slate-500">{pillar.label}</p>
                  <p className="mt-3 text-base leading-7 text-slate-300">{pillar.description}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative rounded-[40px] border border-white/10 bg-gradient-to-br from-slate-950/80 to-slate-900/80 p-8 shadow-soft backdrop-blur-3xl">
            <div className="pointer-events-none absolute inset-0 rounded-[40px] bg-[radial-gradient(circle_at_top_left,_rgba(139,92,246,0.24),transparent_29%)]" />
            <div className="relative space-y-6">
              <div className="rounded-[32px] border border-white/10 bg-slate-950/90 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Architecture diagram</p>
                <div className="mt-6 grid gap-5">
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-soft">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Frontend</p>
                    <p className="mt-2 text-base font-semibold text-white">React + Framer Motion</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-soft">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Backend</p>
                    <p className="mt-2 text-base font-semibold text-white">FastAPI API</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-slate-900/80 p-5 shadow-soft">
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Pipeline</p>
                    <p className="mt-2 text-base font-semibold text-white">LangChain + ChromaDB + Gemini/OpenAI</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 rounded-[32px] border border-white/10 bg-slate-950/80 p-6">
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Pipeline flow</p>
                <div className="grid gap-3 text-slate-300">
                  {['Upload PDF →', 'Embed text →', 'Store vectors →', 'Search context →', 'Answer with AI'].map((step) => (
                    <div key={step} className="rounded-3xl bg-white/5 p-4 text-sm text-slate-200">{step}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
