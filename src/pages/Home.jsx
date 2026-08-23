import { motion } from "motion/react";
import Hero from "@/src/components/Hero";
import Projects from "@/src/components/Projects";
import CompetitiveProgramming from "@/src/components/CompetitiveProgramming";
import Skills from "@/src/components/Skills";
import Achievements from "@/src/components/Achievements";
import About from "@/src/components/About";
import Contact from "@/src/components/Contact";

export default function Home() {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-12 sm:gap-16 py-6 sm:py-10"
    >
      <Hero />
      <Projects />
      <CompetitiveProgramming />
      <Skills />
      <Achievements />
      <About />
      <Contact />
    </motion.div>
  );
}

