import { useEffect } from "react";
import { PAGE_SECTIONS, usePortfolio } from "@/src/context/PortfolioContext";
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
  const { setActiveSection } = usePortfolio();

  // Track active section (01..08) with IntersectionObserver + top/bottom boundary checks
  useEffect(() => {
    const elements = PAGE_SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!elements.length) return;

    const visibilityMap = new Map();

    const computeActive = () => {
      // At very bottom of page, ensure Contact (08) is active
      const atBottom =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 80;
      if (atBottom) {
        setActiveSection("contact");
        return;
      }

      // At very top of page (Hero), keep rail on 01 without highlighting lower items
      if (window.scrollY < 100) {
        setActiveSection("stats");
        return;
      }

      let bestId = null;
      let bestScore = -Infinity;

      for (const sec of PAGE_SECTIONS) {
        const info = visibilityMap.get(sec.id);
        if (info && info.isIntersecting) {
          const distancePenalty = Math.abs(info.top - 150) * 0.0015;
          const score = info.ratio - distancePenalty;
          if (score > bestScore) {
            bestScore = score;
            bestId = sec.id;
          }
        }
      }

      if (bestId) {
        setActiveSection(bestId);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibilityMap.set(entry.target.id, {
            isIntersecting: entry.isIntersecting,
            ratio: entry.intersectionRatio,
            top: entry.boundingClientRect.top,
          });
        }
        computeActive();
      },
      {
        rootMargin: "-14% 0px -24% 0px",
        threshold: [0, 0.15, 0.35, 0.6, 0.85],
      }
    );

    elements.forEach((el) => observer.observe(el));

    let rafId = null;
    const onScroll = () => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        computeActive();
        rafId = null;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [setActiveSection]);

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
