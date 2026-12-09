import { useState, useEffect, useLayoutEffect, useRef, useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ExternalLink, MessageSquareCode } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";
import Monogram from "./Monogram";

const NAV_ITEMS = [
  { label: "Achievements", shortLabel: "Achievements", hash: "achievements" },
  { label: "Projects", shortLabel: "Projects", hash: "projects" },
  { label: "Competitive Programming", shortLabel: "CP", hash: "cp" },
  { label: "Skills", shortLabel: "Skills", hash: "skills" },
  { label: "Education", shortLabel: "Education", hash: "education" },
  { label: "About", shortLabel: "About", hash: "about" },
  { label: "Contact", shortLabel: "Contact", hash: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const navListRef = useRef(null);
  const linkRefs = useRef({});
  const indicatorRef = useRef(null);
  const wasVisibleRef = useRef(false);
  const activeIdRef = useRef(null);

  const location = useLocation();
  const navigate = useNavigate();
  const { activeNavId, openChat, scrollToSection, prefersReducedMotion } = usePortfolio();

  const activeId = location.pathname === "/" ? activeNavId : null;
  activeIdRef.current = activeId;

  const measureLink = useCallback((id) => {
    const container = navListRef.current;
    const linkEl = id ? linkRefs.current[id] : null;
    if (!container || !linkEl) return null;

    const cRect = container.getBoundingClientRect();
    const lRect = linkEl.getBoundingClientRect();
    if (cRect.width === 0 || lRect.width === 0) return null;

    const cs = window.getComputedStyle(linkEl);
    const padL = parseFloat(cs.paddingLeft) || 0;
    const padR = parseFloat(cs.paddingRight) || 0;
    const x = lRect.left - cRect.left + padL;
    const width = Math.max(0, lRect.width - padL - padR);

    return {
      x: Number(x.toFixed(1)),
      width: Number(width.toFixed(1)),
    };
  }, []);

  // Synchronize single underline indicator in the exact same layout frame as text highlight
  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    if (!indicator) return;

    if (!activeId) {
      // Fade out in place without sliding
      indicator.style.transition = prefersReducedMotion ? "none" : "opacity 150ms ease";
      indicator.style.opacity = "0";
      wasVisibleRef.current = false;
      return;
    }

    const metrics = measureLink(activeId);
    if (!metrics) {
      indicator.style.transition = "none";
      indicator.style.opacity = "0";
      wasVisibleRef.current = false;
      return;
    }

    if (!wasVisibleRef.current) {
      // Coming from null: place under target link instantly, then fade in
      indicator.style.transition = "none";
      indicator.style.transform = `translate3d(${metrics.x}px, 0, 0)`;
      indicator.style.width = `${metrics.width}px`;
      indicator.style.opacity = "0";

      // Commit instant placement before starting opacity fade-in
      void indicator.offsetWidth;

      indicator.style.transition = prefersReducedMotion ? "none" : "opacity 150ms ease";
      indicator.style.opacity = "1";
      wasVisibleRef.current = true;
      return;
    }

    // Moving between active links: smooth 260ms cubic-bezier(.22,1,.36,1) (instant if reduced motion)
    indicator.style.transition = prefersReducedMotion
      ? "none"
      : "transform 260ms cubic-bezier(0.22, 1, 0.36, 1), width 260ms cubic-bezier(0.22, 1, 0.36, 1), opacity 150ms ease";
    indicator.style.transform = `translate3d(${metrics.x}px, 0, 0)`;
    indicator.style.width = `${metrics.width}px`;
    indicator.style.opacity = "1";
  }, [activeId, prefersReducedMotion, measureLink]);

  // Re-measure underline on resize and font load via ResizeObserver (snap silently without sliding)
  useEffect(() => {
    const container = navListRef.current;
    if (!container) return;

    const snapCurrent = () => {
      const indicator = indicatorRef.current;
      const currentId = activeIdRef.current;
      if (!indicator || !currentId) return;

      const metrics = measureLink(currentId);
      if (!metrics) return;

      indicator.style.transition = "none";
      indicator.style.transform = `translate3d(${metrics.x}px, 0, 0)`;
      indicator.style.width = `${metrics.width}px`;
      indicator.style.opacity = "1";
      wasVisibleRef.current = true;
    };

    const ro = new ResizeObserver(snapCurrent);
    ro.observe(container);
    Object.values(linkRefs.current).forEach((el) => {
      if (el) ro.observe(el);
    });

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) snapCurrent();
      });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [measureLink]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Close mobile menu on Escape or outside pointer click
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  const handleHomeClick = (e) => {
    setIsOpen(false);
    if (location.pathname === "/") {
      e.preventDefault();
      scrollToSection("top");
      window.history.pushState(null, "", "/");
    } else {
      navigate("/");
    }
  };

  const handleNavClick = (e, hashId) => {
    e.preventDefault();
    setIsOpen(false);

    if (location.pathname !== "/") {
      navigate(`/#${hashId}`);
      return;
    }

    scrollToSection(hashId);
    window.history.pushState(null, "", `#${hashId}`);
  };

  const handleChatClick = () => {
    setIsOpen(false);
    openChat();
  };

  return (
    <header ref={headerRef} className="fixed top-4 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
      <div className="max-w-5xl xl:max-w-[1160px] mx-auto pointer-events-auto">
        <nav
          aria-label="Primary navigation"
          className="relative flex items-center justify-between gap-2.5 xl:gap-4 px-3.5 sm:px-5 h-14 rounded-full backdrop-blur-md transition-colors duration-200 border border-[var(--border)]"
          style={{
            backgroundColor: "rgba(18, 22, 27, 0.72)",
            boxShadow: "0 12px 32px -12px rgba(0, 0, 0, 0.55)",
          }}
        >
          {/* Left: Custom YA Monogram + Name */}
          <Link
            to="/"
            onClick={handleHomeClick}
            className="flex items-center gap-2.5 shrink-0 whitespace-nowrap group rounded-full pr-1"
          >
            <Monogram size={28} />
            <span className="text-sm sm:text-[15px] font-semibold tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
              {siteConfig.name}
            </span>
          </Link>

          {/* Center: Desktop Section Links with single measured gold underline */}
          <div ref={navListRef} className="hidden lg:flex relative items-center gap-0.5 xl:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.hash;
              return (
                <a
                  key={item.hash}
                  ref={(el) => {
                    linkRefs.current[item.hash] = el;
                  }}
                  href={`/#${item.hash}`}
                  onClick={(e) => handleNavClick(e, item.hash)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative inline-flex items-center px-2 xl:px-2.5 py-2 text-[13px] whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
                    isActive
                      ? "text-[var(--text)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <span className="hidden xl:inline-grid items-center justify-items-center">
                    <span
                      className="col-start-1 row-start-1 invisible font-semibold select-none"
                      aria-hidden="true"
                    >
                      {item.label}
                    </span>
                    <span
                      className={`col-start-1 row-start-1 ${
                        isActive ? "font-semibold" : "font-normal"
                      }`}
                    >
                      {item.label}
                    </span>
                  </span>
                  <span className="inline-grid xl:hidden items-center justify-items-center">
                    <span
                      className="col-start-1 row-start-1 invisible font-semibold select-none"
                      aria-hidden="true"
                    >
                      {item.shortLabel}
                    </span>
                    <span
                      className={`col-start-1 row-start-1 ${
                        isActive ? "font-semibold" : "font-normal"
                      }`}
                    >
                      {item.shortLabel}
                    </span>
                  </span>
                </a>
              );
            })}

            {/* Single underline indicator element */}
            <span
              ref={indicatorRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 bottom-1 h-[1.5px] rounded-full bg-[var(--accent)] will-change-[transform,width,opacity]"
              style={{ opacity: 0, width: 0, transform: "translate3d(0px, 0, 0)" }}
            />
          </div>

          {/* Right: AI Chat trigger (opens widget) + Gold Resume button */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleChatClick}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
            >
              <MessageSquareCode size={14} className="text-[var(--accent)]" />
              <span>AI Chat</span>
            </button>

            <a
              href={siteConfig.links.resume}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
            >
              <span>Resume</span>
              <ExternalLink size={12} />
            </a>
          </div>

          {/* Mobile & Tablet Right Controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleChatClick}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)]"
              aria-label="Open AI Chat Assistant"
            >
              <MessageSquareCode size={14} className="text-[var(--accent)]" />
              <span>AI Chat</span>
            </button>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="size-9 rounded-full flex items-center justify-center cursor-pointer transition-colors bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)]"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </nav>

        {/* Mobile / Tablet Dropdown Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="lg:hidden mt-2 rounded-2xl p-3 backdrop-blur-md overflow-hidden border border-[var(--border)]"
              style={{
                backgroundColor: "rgba(18, 22, 27, 0.94)",
                boxShadow: "0 18px 40px -12px rgba(0, 0, 0, 0.65)",
              }}
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeId === item.hash;
                  return (
                    <a
                      key={item.hash}
                      href={`/#${item.hash}`}
                      onClick={(e) => handleNavClick(e, item.hash)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm text-left cursor-pointer transition-colors ${
                        isActive
                          ? "bg-[var(--surface-2)] text-[var(--accent)] font-semibold"
                          : "text-[var(--text)] font-normal hover:bg-[var(--surface-2)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="size-1.5 rounded-full bg-[var(--accent)]" />
                      )}
                    </a>
                  );
                })}

                <div className="pt-2.5 mt-2 flex items-center gap-2 border-t border-[var(--border)]">
                  <a
                    href={siteConfig.links.resume}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => setIsOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold transition-colors bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
                  >
                    <span>View Resume (PDF)</span>
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
