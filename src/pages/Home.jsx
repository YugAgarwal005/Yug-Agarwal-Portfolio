import Hero from "@/src/components/Hero";
import StatsStrip from "@/src/components/StatsStrip";
import Achievements from "@/src/components/Achievements";
import Projects from "@/src/components/Projects";
import CompetitiveProgramming from "@/src/components/CompetitiveProgramming";
import Skills from "@/src/components/Skills";
import Education from "@/src/components/Education";
import About from "@/src/components/About";
import Contact from "@/src/components/Contact";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <StatsStrip />
      <Achievements />
      <Projects />
      <CompetitiveProgramming />
      <Skills />
      <Education />
      <About />
      <Contact />
    </div>
  );
}
