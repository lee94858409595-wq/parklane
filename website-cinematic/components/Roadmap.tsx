"use client";
import { motion } from "framer-motion";
import { roadmap } from "@/lib/site";
export default function Roadmap() {
  return (
    <section id="roadmap" className="relative flex min-h-screen items-center py-32">
      <div className="wrap w-full">
        <div className="mb-8 flex items-center gap-4"><span className="mono text-xs text-gold">06</span><span className="hair w-16" /><span className="kicker">Roadmap</span></div>
        <h2 className="display d-lg mb-16">The ascent.</h2>
        <div className="grid gap-px bg-[var(--hair)] md:grid-cols-4">
          {roadmap.map((r, i) => (
            <motion.div key={i} className="bg-obsidian p-8" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}>
              <div className="mono text-sm text-gold">{r.phase}</div>
              <h3 className="display d-md mt-3 text-[26px]">{r.title}</h3>
              <p className="mt-3 text-sm text-smoke">{r.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
