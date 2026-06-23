import { motion } from "framer-motion";
import { Upload, Search, Database, MessageSquare, Layers, Repeat } from "lucide-react";

const features = [
  { title: "PDF Upload", description: "Drag, drop and ingest documents in seconds.", icon: Upload },
  { title: "Semantic Search", description: "Find exact context across every page.", icon: Search },
  { title: "Vector Embeddings", description: "Store meaning in a scalable vector DB.", icon: Database },
  { title: "AI Responses", description: "Generate precise answers with LLM intelligence.", icon: MessageSquare },
  { title: "Context Retrieval", description: "Retrieve the most relevant paragraphs instantly.", icon: Layers },
  { title: "Conversation Memory", description: "Maintain chat continuity across sessions.", icon: Repeat },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="relative px-6 pb-20 pt-24 sm:px-10 lg:px-14">
      <div className="glass-card mx-auto max-w-7xl border-white/10 p-10">
        <div className="mb-10 flex flex-col gap-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Feature set</p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">Built for modern knowledge workflows</h2>
          <p className="mx-auto max-w-2xl text-base leading-8 text-slate-300">From secure PDF ingestion to context-aware responses, Cortex AI works like a high-end research assistant for your documents.</p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {features.map(({ title, description, icon: Icon }) => (
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 220 }} key={title} className="group rounded-[30px] border border-white/10 bg-slate-950/80 p-7 shadow-soft backdrop-blur-3xl hover:border-white/20">
              <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-accent to-accent2 text-white shadow-glow">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
