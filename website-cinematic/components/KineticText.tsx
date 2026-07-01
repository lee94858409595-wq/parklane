"use client";
import { motion } from "framer-motion";
export default function KineticText({ text, className = "" }: { text: string; className?: string }) {
  const lines = text.split("\n");
  return (
    <span className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block overflow-hidden">
          <motion.span className="block" initial={{ y: "110%" }} whileInView={{ y: "0%" }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: li * 0.08 }}>
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
