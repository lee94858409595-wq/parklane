"use client";
import { useState } from "react";
import SectionHead from "@/components/SectionHead";
import { faqs } from "@/lib/site";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="container-x py-28">
      <SectionHead eyebrow="FAQ" title={<>Good to <span className="gold-text">know</span></>} />
      <div className="mx-auto max-w-[840px]">
        {faqs.map((f, i) => {
          const isOpen = open === i;
          return (
            <div key={i} className="border-b border-white/10">
              <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-5 py-6 text-left font-display text-lg font-medium">
                {f.q}
                <span className={"text-2xl font-light text-gold transition " + (isOpen ? "rotate-45" : "")}>+</span>
              </button>
              <div className="grid transition-[grid-template-rows] duration-300" style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}>
                <div className="overflow-hidden">
                  <p className="pb-6 text-[15.5px] text-muted">{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
