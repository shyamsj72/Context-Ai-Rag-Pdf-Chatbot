import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Layers } from "lucide-react";

const sectionVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-24 sm:px-10 lg:px-14">
      <div className="absolute inset-x-0 top-0 h-[38rem] bg-aurora opacity-70" />
      <div className="pointer-events-none absolute left-1/2 top-4 h-80 w-80 -translate-x-1/2 rounded-full bg-[#8b5cf6]/20 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-32 h-72 w-72 rounded-full bg-[#06b6d4]/15 blur-3xl" />

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10">
        <motion.div variants={sectionVariants} initial="hidden" animate="visible" className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-200 shadow-soft backdrop-blur-xl">
              <Sparkles className="h-4 w-4 text-violet-300" />
              <span>Introducing Cortex AI — the premium RAG PDF chatbot.</span>
            </div>
            <div className="space-y-6">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Chat with Your PDFs Using AI
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                Upload documents, retrieve knowledge instantly, and get accurate answers powered by Retrieval-Augmented Generation.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-accent via-accent2 to-accent3 px-7 py-4 text-base font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-[0_20px_70px_rgba(59,130,246,0.35)]" href="#dashboard">
                Explore Cortex AI
                <ArrowRight className="ml-3 h-5 w-5" />
              </a>
              <a className="inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-7 py-4 text-base font-semibold text-slate-100 transition hover:border-white/20 hover:bg-white/10" href="#features">
                See features
              </a>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Instant PDF chat", value: "2s" },
                { label: "Semantic accuracy", value: "98%" },
                { label: "Vector index", value: "Persistent" },
              ].map((item) => (
                <div key={item.label} className="glass-card border-white/10 px-5 py-4 text-left">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">{item.label}</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          <motion.div initial={{ opacity: 0, x: 80 }} animate={{ opacity: 1, x: 0, transition: { duration: 0.9, ease: "easeOut" } }} className="relative overflow-hidden rounded-[40px] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-3xl">
            <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-accent via-accent2 to-accent3" />
            <div className="space-y-5">
              <div className="flex items-center justify-between rounded-3xl border border-white/10 bg-slate-950/80 px-4 py-4 text-slate-300">
                <div>
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Live PDF chat</p>
                  <p className="mt-2 text-xl font-semibold text-white">ContextLens AI</p>
                </div>
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-accent to-accent2" />
              </div>
              <div className="rounded-[32px] border border-white/10 bg-slate-950/80 p-4">
                <div className="grid gap-4 text-sm text-slate-300">
                  <div className="flex items-center justify-between rounded-3xl bg-white/5 px-4 py-3">
                    <p className="text-slate-100">Recent PDF</p>
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-slate-300">42 pages</span>
                  </div>
                  <div className="space-y-3">
                    <span className="block text-xs uppercase tracking-[0.24em] text-slate-500">Query</span>
                    <p className="text-base leading-7 text-slate-100">"What is the revenue model for the latest product launch?"</p>
                  </div>
                  <div className="rounded-3xl border border-white/10 bg-[#0b1528]/90 px-4 py-4">
                    <p className="text-sm uppercase tracking-[0.24em] text-slate-500">Answer</p>
                    <p className="mt-3 text-base leading-7 text-slate-100">Cortex AI uses semantic retrieval from PDF files and responds with structured, context-aware answers.</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {['Upload PDF', 'Search context', 'Get instant answers', 'Track sources'].map((item) => (
                  <div key={item} className="glass-card border-white/10 p-4 text-sm text-slate-200">
                    <p className="font-semibold">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
