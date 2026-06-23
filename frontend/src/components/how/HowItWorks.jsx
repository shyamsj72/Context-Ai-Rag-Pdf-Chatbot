import { motion } from "framer-motion";

const steps = [
  { title: "Upload PDF", description: "Drag in your document and instantly ingest it into the workspace." },
  { title: "Generate Embeddings", description: "Convert text into semantic vectors for accurate retrieval." },
  { title: "Store in Vector DB", description: "Save tight embeddings into Chroma for instant lookup." },
  { title: "Retrieve Context", description: "Query the right passages with semantic relevance." },
  { title: "Generate Response", description: "Return polished AI answers grounded in your source." },
];

export default function HowItWorks() {
  return (
    <section className="relative px-6 pb-20 pt-24 sm:px-10 lg:px-14">
      <div className="glass-card mx-auto max-w-7xl border-white/10 p-10">
        <div className="mb-12 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">How it works</p>
          <h2 className="mt-4 text-4xl font-semibold text-white sm:text-5xl">A seamless RAG pipeline in five steps</h2>
        </div>
        <div className="space-y-8">
          {steps.map((step, index) => (
            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, delay: index * 0.08 }} viewport={{ once: true }} key={step.title} className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-slate-950/80 p-7 shadow-soft backdrop-blur-3xl">
              <div className="absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-accent to-accent3 opacity-70" />
              <div className="relative flex items-start gap-6">
                <div className="mt-1 flex h-12 w-12 items-center justify-center rounded-3xl bg-white/5 text-xl font-semibold text-white ring-1 ring-white/10">{index + 1}</div>
                <div>
                  <h3 className="text-2xl font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 max-w-2xl text-slate-300">{step.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
