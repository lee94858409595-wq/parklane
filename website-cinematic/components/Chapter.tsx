"use client";
import { motion } from "framer-motion";
import KineticText from "@/components/KineticText";

export default function Chapter({ id, index, kicker, title, body, align = "left" }:
  { id: string; index: string; kicker: string; title: string; body: string; align?: "left" | "right" }) {
  return (
    <section id={id} className="relative flex min-h-screen items-center py-32">
      <div className="wrap w-full">
        <div className={"max-w-[640px] " + (align === "right" ? "ml-auto text-right" : "")}>
          <div className={"mb-6 flex items-center gap-4 " + (align === "right" ? "justify-end" : "")}>
            <span className="mono text-xs text-gold">{index}</span>
            <span className="hair w-16" />
            <span className="kicker">{kicker}</span>
          </div>
          <h2 className="display d-lg"><KineticText text={title} /></h2>
          <motion.p className="lead mt-8" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={align === "right" ? { marginLeft: "auto" } : undefined}>
            {body}
          </motion.p>
        </div>
      </div>
    </section>
  );
}
