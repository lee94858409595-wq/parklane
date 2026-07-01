import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section id="about" tabIndex={-1} className="container-x py-28">
      <div className="grid items-center gap-16 md:grid-cols-2">
        <Reveal>
          <span className="eyebrow">About</span>
          <h2 className="mt-4 font-display text-[clamp(30px,5vw,56px)] font-bold leading-tight">Inspired by the <span className="gold-text">Future</span></h2>
          <p className="mt-5 text-[17px] text-muted">ParkLane Token is a premium blockchain ecosystem inspired by modern design, advanced technology, and connected communities. It imagines what happens when the precision of architecture meets the openness of Web3.</p>
          <p className="mt-4 text-[17px] text-muted">Every part of the experience borrows from the language of the skyline — structure, light, height, and ambition. Built on Stellar, it pairs that design language with near-instant settlement and negligible fees.</p>
          <a href="/#ecosystem" className="btn btn-ghost mt-8">Explore the ecosystem</a>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative min-h-[440px] overflow-hidden rounded-3xl border border-gold/20 bg-gradient-to-b from-[#0c0c10] to-[#070708]">
            <Image src="/assets/tower-portrait.jpg" alt="The ParkLane Tower, an original supertall skyscraper" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
