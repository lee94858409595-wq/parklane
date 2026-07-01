import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import WhyStellar from "@/components/WhyStellar";
import Tokenomics from "@/components/Tokenomics";
import Ecosystem from "@/components/Ecosystem";
import Roadmap from "@/components/Roadmap";
import Gallery from "@/components/Gallery";
import Community from "@/components/Community";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Stats />
      <About />
      <WhyStellar />
      <Tokenomics />
      <Ecosystem />
      <Roadmap />
      <Gallery />
      <Community />
      <Faq />
      <Footer />
    </main>
  );
}
