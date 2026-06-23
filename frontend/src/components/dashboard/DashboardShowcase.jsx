import { motion } from "framer-motion";
import { FileText, MessageCircle, Sparkles, Layers } from "lucide-react";

export default function DashboardShowcase() {
  return (
    <section id="dashboard" className="relative px-6 pb-28 pt-24 sm:px-10 lg:px-14">
      <div className="glass-card mx-auto max-w-7xl border-white/10 p-10">
        <div className="mb-10 flex flex-col gap-3 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Dashboard preview</p>
          <h2 className="text-4xl font-semibold text-white sm:text-5xl">Cortex AI workspace for intelligent PDF conversations</h2>
        </div>
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="relative overflow-hidden rounded-[40px] border border-white/10 bg-slate-950/80 p-6 shadow-soft backdrop-blur-3xl">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-accent to-accent3 opacity-20 blur-3xl" />
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr_0.9fr]">
            <aside className="rounded-[32px] border border-white/10 bg-slate-950/90 p-5">
              <div className="mb-8 flex items-center justify-between rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4">
                <div>
                  <p className="text-sm text-slate-400">ContextLens AI</p>
                  <p className="text-xl font-semibold text-white">Cortex</p>
                </div>
              </div>
              <nav className="space-y-3 text-sm text-slate-300">
                {['New Chat', 'Chat History', 'Documents', 'Settings'].map((item, index) => (
                  <button key={item} className={`w-full rounded-3xl px-4 py-3 text-left transition ${index === 0 ? 'bg-gradient-to-r from-accent to-accent2 text-white shadow-glow' : 'bg-white/5 text-slate-300 hover:bg-white/10'}`}>
                    {item}
                  </button>
                ))}
              </nav>
            </aside>
            <main className="rounded-[32px] border border-white/10 bg-slate-950/80 p-6">
              <div className="mb-5 flex items-center justify-between rounded-3xl border border-white/10 bg-white/5 px-4 py-4">
                <div>
                  <p className="text-sm text-slate-400">Chat session</p>
                  <p className="text-lg font-semibold text-white">Product launch intelligence</p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-3xl bg-slate-900/80 px-3 py-2 text-xs uppercase tracking-[0.24em] text-slate-300">Live</div>
              </div>
              <div className="space-y-5">
                {[
                  { speaker: 'user', content: 'Which section covers growth strategy?', time: '11:09 AM' },
                  { speaker: 'assistant', content: 'The strategy is outlined in the revenue optimization section with clear metrics and timeline.', time: '11:10 AM' },
                ].map((message) => (
                  <div key={message.time} className={`rounded-3xl border border-white/10 p-5 ${message.speaker === 'assistant' ? 'bg-slate-900/80' : 'bg-white/5'}`}>
                    <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.24em] text-slate-500">
                      <span>{message.speaker === 'assistant' ? 'AI' : 'You'}</span>
                      <span>{message.time}</span>
                    </div>
                    <p className="text-sm leading-7 text-slate-200">{message.content}</p>
                  </div>
                ))}
                <div className="rounded-[28px] border border-white/10 bg-white/5 p-4">
                  <div className="h-2 rounded-full bg-slate-800">
                    <div className="h-2 w-[48%] rounded-full bg-gradient-to-r from-accent to-accent2 animate-pulse" />
                  </div>
                  <p className="mt-3 text-sm text-slate-400">Generating answer...</p>
                </div>
              </div>
              <div className="mt-6 rounded-[28px] border border-white/10 bg-slate-900/80 p-5">
                <textarea className="min-h-[120px] w-full resize-none rounded-3xl border border-white/10 bg-slate-950/90 px-4 py-4 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-accent/50" placeholder="Ask anything about your uploaded PDF..." />
              </div>
            </main>
            <aside className="rounded-[32px] border border-white/10 bg-slate-950/90 p-5">
              <div className="mb-6 flex items-center justify-between rounded-3xl border border-white/10 bg-slate-900/80 px-4 py-4">
                <p className="text-sm text-slate-400">References</p>
                <span className="rounded-full bg-white/5 px-3 py-1 text-xs uppercase text-slate-300">3 docs</span>
              </div>
              <div className="space-y-4">
                {[
                  { title: 'Market analysis', score: '0.91' },
                  { title: 'Launch roadmap', score: '0.87' },
                  { title: 'Revenue targets', score: '0.83' },
                ].map((resource) => (
                  <div key={resource.title} className="rounded-3xl border border-white/10 bg-white/5 p-4">
                    <p className="text-sm font-semibold text-white">{resource.title}</p>
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
                      <span>Similarity</span>
                      <span>{resource.score}</span>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
