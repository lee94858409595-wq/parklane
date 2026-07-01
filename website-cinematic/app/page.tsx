import Intro from "@/components/Intro";
import ExperienceClient from "@/components/ExperienceClient";
import Chapter from "@/components/Chapter";
import Tokenomics from "@/components/Tokenomics";
import Dashboard from "@/components/Dashboard";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";
import { chapters, closing } from "@/lib/site";

export default function Page() {
  return (
    <>
      <Intro />
      <ExperienceClient />
      <main id="top">
        <section className="h-screen" aria-hidden />
        <Chapter {...chapters[0]} />
        <Chapter {...chapters[1]} align="right" />
        <Chapter {...chapters[2]} />
        <Tokenomics />
        <Dashboard />
        <Roadmap />
        <Chapter {...closing} align="right" />
        <Footer />
      </main>
    </>
  );
}
