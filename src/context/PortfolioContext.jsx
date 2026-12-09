import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";

export const PAGE_SECTIONS = [
  { id: "stats", number: "01", label: "By the Numbers" },
  { id: "achievements", number: "02", label: "Achievements" },
  { id: "projects", number: "03", label: "Projects" },
  { id: "cp", number: "04", label: "Competitive Programming" },
  { id: "skills", number: "05", label: "Technical Skills" },
  { id: "education", number: "06", label: "Education" },
  { id: "about", number: "07", label: "About" },
  { id: "contact", number: "08", label: "Contact" },
];

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [introDone, setIntroDone] = useState(() => {
    if (typeof window === "undefined") return false;
    try {
      const navEntry = window.performance?.getEntriesByType?.("navigation")?.[0];
      if (navEntry && navEntry.type === "back_forward") {
        return true;
      }
    } catch {
      // Ignore navigation timing access errors
    }
    return false;
  });
  const [activeSection, setActiveSection] = useState("stats");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });
  const [isTouchDevice, setIsTouchDevice] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(pointer: coarse)").matches;
  });

  const lenisRef = useRef(null);
  const contactTriggerRef = useRef(null);

  // Watch media preferences
  useEffect(() => {
    const motionMq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerMq = window.matchMedia("(pointer: coarse)");

    const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
    const onPointerChange = (e) => setIsTouchDevice(e.matches);

    motionMq.addEventListener("change", onMotionChange);
    pointerMq.addEventListener("change", onPointerChange);
    return () => {
      motionMq.removeEventListener("change", onMotionChange);
      pointerMq.removeEventListener("change", onPointerChange);
    };
  }, []);

  // Initialize Lenis smooth scroll (disabled under prefers-reduced-motion)
  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(next);
    };

    if (prefersReducedMotion) {
      lenisRef.current = null;
      updateProgress();
      let rafId = null;
      const onScroll = () => {
        if (rafId) return;
        rafId = requestAnimationFrame(() => {
          updateProgress();
          rafId = null;
        });
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", updateProgress, { passive: true });
      return () => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", updateProgress);
        if (rafId) cancelAnimationFrame(rafId);
      };
    }

    const lenis = new Lenis({
      lerp: 0.1,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ({ progress }) => {
      if (typeof progress === "number" && !Number.isNaN(progress)) {
        setScrollProgress(Math.min(1, Math.max(0, progress)));
      } else {
        updateProgress();
      }
    });

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion]);

  // Pause Lenis and lock body scroll while BootIntro or ContactModal is active
  useEffect(() => {
    if (!introDone || contactOpen) {
      lenisRef.current?.stop();
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prevOverflow;
        lenisRef.current?.start();
      };
    }
  }, [introDone, contactOpen]);

  const markIntroDone = useCallback(() => {
    setIntroDone((prev) => {
      if (!prev) {
        window.dispatchEvent(new CustomEvent("intro:done"));
      }
      return true;
    });
  }, []);

  // Skip replay if page is restored from back/forward cache (bfcache)
  useEffect(() => {
    const onPageShow = (e) => {
      if (e.persisted) {
        markIntroDone();
      }
    };
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, [markIntroDone]);

  // Open widget if URL hash is #chat
  useEffect(() => {
    const checkHash = () => {
      if (window.location.hash === "#chat") {
        setChatOpen(true);
      }
    };
    checkHash();
    window.addEventListener("hashchange", checkHash);
    return () => window.removeEventListener("hashchange", checkHash);
  }, []);

  const scrollToSection = useCallback(
    (sectionId) => {
      if (!sectionId || sectionId === "top") {
        if (lenisRef.current && !prefersReducedMotion) {
          lenisRef.current.scrollTo(0, { duration: 0.9 });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
        return;
      }

      const el = document.getElementById(sectionId);
      if (!el) return;

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(el, { offset: -92, duration: 1.0 });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY - 92;
        window.scrollTo({
          top: Math.max(0, y),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion]
  );

  const openChat = useCallback(() => setChatOpen(true), []);
  const closeChat = useCallback(() => setChatOpen(false), []);
  const toggleChat = useCallback(() => setChatOpen((prev) => !prev), []);

  const openContact = useCallback((triggerEl) => {
    contactTriggerRef.current =
      triggerEl && triggerEl.currentTarget
        ? triggerEl.currentTarget
        : triggerEl instanceof HTMLElement
          ? triggerEl
          : document.activeElement instanceof HTMLElement
            ? document.activeElement
            : null;
    setContactOpen(true);
  }, []);

  const closeContact = useCallback(() => {
    setContactOpen(false);
    requestAnimationFrame(() => {
      if (contactTriggerRef.current && typeof contactTriggerRef.current.focus === "function") {
        contactTriggerRef.current.focus();
      }
    });
  }, []);

  return (
    <PortfolioContext.Provider
      value={{
        chatOpen,
        setChatOpen,
        openChat,
        closeChat,
        toggleChat,
        contactOpen,
        openContact,
        closeContact,
        introDone,
        markIntroDone,
        activeSection,
        setActiveSection,
        scrollProgress,
        prefersReducedMotion,
        isTouchDevice,
        scrollToSection,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside PortfolioProvider");
  }
  return ctx;
}
