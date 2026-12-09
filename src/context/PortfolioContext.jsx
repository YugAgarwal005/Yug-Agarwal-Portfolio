import { createContext, useContext, useState, useEffect, useRef, useCallback } from "react";
import { useLocation } from "react-router-dom";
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

export const NAV_SECTION_IDS = [
  "achievements",
  "projects",
  "cp",
  "skills",
  "education",
  "about",
  "contact",
];

const PAGE_SECTION_IDS = PAGE_SECTIONS.map((s) => s.id);
const PAGE_SECTION_ID_SET = new Set(PAGE_SECTION_IDS);
const NAV_SECTION_ID_SET = new Set(NAV_SECTION_IDS);

const SCROLL_SPY_DEBOUNCE_MS = 100;
const NAV_CLICK_LOCK_MAX_MS = 1200;

function computeLastAboveThreshold(sectionIds) {
  const thresholdY = window.innerHeight * 0.35;
  let matched = null;
  let hasAny = false;

  for (let i = 0; i < sectionIds.length; i++) {
    const id = sectionIds[i];
    const el = document.getElementById(id);
    if (!el) continue;
    hasAny = true;
    if (el.getBoundingClientRect().top <= thresholdY) {
      matched = id;
    }
  }

  if (!hasAny) return null;

  // Ensure the final section becomes active when scrolled to the very bottom
  const doc = document.documentElement;
  if (
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >= doc.scrollHeight - 4
  ) {
    for (let i = sectionIds.length - 1; i >= 0; i--) {
      if (document.getElementById(sectionIds[i])) {
        return sectionIds[i];
      }
    }
  }

  return matched;
}

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const location = useLocation();
  const isHomeRoute = location.pathname === "/";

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

  // Single source of truth for scroll-spy (rail 01-08 + navbar 7 linked sections)
  const [spyState, setSpyState] = useState({ railId: null, navId: null });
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
  const isHomeRouteRef = useRef(isHomeRoute);
  isHomeRouteRef.current = isHomeRoute;

  const committedSpyRef = useRef({ railId: null, navId: null });
  const pendingSpyRef = useRef(null);
  const debounceTimerRef = useRef(null);
  const spyRafRef = useRef(null);
  const scrollLockActiveRef = useRef(false);
  const scrollLockTimerRef = useRef(null);

  const commitSpyState = useCallback((nextRailId, nextNavId) => {
    const prev = committedSpyRef.current;
    if (prev.railId === nextRailId && prev.navId === nextNavId) return;
    const next = { railId: nextRailId, navId: nextNavId };
    committedSpyRef.current = next;
    setSpyState(next);
  }, []);

  const clearPendingSpy = useCallback(() => {
    if (debounceTimerRef.current) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    pendingSpyRef.current = null;
  }, []);

  const unlockScrollSpy = useCallback(() => {
    if (scrollLockTimerRef.current) {
      window.clearTimeout(scrollLockTimerRef.current);
      scrollLockTimerRef.current = null;
    }
    scrollLockActiveRef.current = false;
  }, []);

  const lockScrollSpy = useCallback(
    (maxMs = NAV_CLICK_LOCK_MAX_MS) => {
      if (scrollLockTimerRef.current) {
        window.clearTimeout(scrollLockTimerRef.current);
      }
      clearPendingSpy();
      scrollLockActiveRef.current = true;
      scrollLockTimerRef.current = window.setTimeout(() => {
        scrollLockTimerRef.current = null;
        scrollLockActiveRef.current = false;
      }, Math.min(NAV_CLICK_LOCK_MAX_MS, maxMs));
    },
    [clearPendingSpy]
  );

  const evaluateScrollSpy = useCallback(
    (immediate = false) => {
      if (!isHomeRouteRef.current) {
        clearPendingSpy();
        commitSpyState(null, null);
        return;
      }

      if (scrollLockActiveRef.current) return;

      const nextRailId = computeLastAboveThreshold(PAGE_SECTION_IDS);
      const nextNavId = computeLastAboveThreshold(NAV_SECTION_IDS);

      if (immediate) {
        clearPendingSpy();
        commitSpyState(nextRailId, nextNavId);
        return;
      }

      const committed = committedSpyRef.current;
      if (committed.railId === nextRailId && committed.navId === nextNavId) {
        // Returned to current active section before debounce elapsed — prevent flip-flop
        clearPendingSpy();
        return;
      }

      const pending = pendingSpyRef.current;
      if (pending && pending.railId === nextRailId && pending.navId === nextNavId) {
        // Already waiting to commit this exact candidate
        return;
      }

      if (debounceTimerRef.current) {
        window.clearTimeout(debounceTimerRef.current);
      }
      pendingSpyRef.current = { railId: nextRailId, navId: nextNavId };
      debounceTimerRef.current = window.setTimeout(() => {
        debounceTimerRef.current = null;
        const candidate = pendingSpyRef.current;
        pendingSpyRef.current = null;
        if (!candidate || scrollLockActiveRef.current || !isHomeRouteRef.current) return;
        commitSpyState(candidate.railId, candidate.navId);
      }, SCROLL_SPY_DEBOUNCE_MS);
    },
    [clearPendingSpy, commitSpyState]
  );

  const scheduleScrollSpy = useCallback(() => {
    if (spyRafRef.current) return;
    spyRafRef.current = requestAnimationFrame(() => {
      spyRafRef.current = null;
      evaluateScrollSpy(false);
    });
  }, [evaluateScrollSpy]);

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

  // Re-evaluate immediately when route changes (clears active state off-home, syncs on-home)
  useEffect(() => {
    if (!isHomeRoute) {
      unlockScrollSpy();
      clearPendingSpy();
      commitSpyState(null, null);
      return;
    }

    const rafId = requestAnimationFrame(() => {
      if (!scrollLockActiveRef.current) {
        evaluateScrollSpy(true);
      }
    });
    return () => cancelAnimationFrame(rafId);
  }, [isHomeRoute, clearPendingSpy, commitSpyState, evaluateScrollSpy, unlockScrollSpy]);

  // Initialize Lenis smooth scroll + rAF-throttled scroll-spy listeners
  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const next = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setScrollProgress(next);
    };

    let progressRafId = null;
    const onNativeScroll = () => {
      scheduleScrollSpy();
      if (prefersReducedMotion && !progressRafId) {
        progressRafId = requestAnimationFrame(() => {
          updateProgress();
          progressRafId = null;
        });
      }
    };

    const onResize = () => {
      updateProgress();
      scheduleScrollSpy();
    };

    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    if (prefersReducedMotion) {
      lenisRef.current = null;
      updateProgress();
      evaluateScrollSpy(true);
      return () => {
        window.removeEventListener("scroll", onNativeScroll);
        window.removeEventListener("resize", onResize);
        if (progressRafId) cancelAnimationFrame(progressRafId);
        if (spyRafRef.current) {
          cancelAnimationFrame(spyRafRef.current);
          spyRafRef.current = null;
        }
        clearPendingSpy();
        unlockScrollSpy();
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
      scheduleScrollSpy();
    });

    evaluateScrollSpy(true);

    let rafId = null;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("resize", onResize);
      if (rafId) cancelAnimationFrame(rafId);
      if (progressRafId) cancelAnimationFrame(progressRafId);
      if (spyRafRef.current) {
        cancelAnimationFrame(spyRafRef.current);
        spyRafRef.current = null;
      }
      clearPendingSpy();
      unlockScrollSpy();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [prefersReducedMotion, scheduleScrollSpy, evaluateScrollSpy, clearPendingSpy, unlockScrollSpy]);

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
        commitSpyState(null, null);
        lockScrollSpy(prefersReducedMotion ? 150 : 950);

        if (lenisRef.current && !prefersReducedMotion) {
          lenisRef.current.scrollTo(0, {
            duration: 0.85,
            onComplete: () => unlockScrollSpy(),
          });
        } else {
          window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
        }
        return;
      }

      const el = document.getElementById(sectionId);
      if (!el) return;

      // Immediately set activeId and lock scroll-spy until smooth scroll finishes (max 1.2s)
      const nextRailId = PAGE_SECTION_ID_SET.has(sectionId)
        ? sectionId
        : committedSpyRef.current.railId;
      const nextNavId = NAV_SECTION_ID_SET.has(sectionId) ? sectionId : null;
      commitSpyState(nextRailId, nextNavId);
      lockScrollSpy(prefersReducedMotion ? 150 : NAV_CLICK_LOCK_MAX_MS);

      if (lenisRef.current && !prefersReducedMotion) {
        lenisRef.current.scrollTo(el, {
          offset: -92,
          duration: 0.9,
          onComplete: () => unlockScrollSpy(),
        });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY - 92;
        window.scrollTo({
          top: Math.max(0, y),
          behavior: prefersReducedMotion ? "auto" : "smooth",
        });
      }
    },
    [prefersReducedMotion, commitSpyState, lockScrollSpy, unlockScrollSpy]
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
        activeSection: spyState.railId,
        activeNavId: spyState.navId,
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
