import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, ExternalLink, MessageSquareCode } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";
import Monogram from "./Monogram";

const NAV_ITEMS = [
  { label: "Projects", shortLabel: "Projects", hash: "projects" },
  { label: "Competitive Programming", shortLabel: "CP", hash: "cp" },
  { label: "Achievements", shortLabel: "Achievements", hash: "achievements" },
  { label: "Skills", shortLabel: "Skills", hash: "skills" },
  { label: "Education", shortLabel: "Education", hash: "education" },
  { label: "About", shortLabel: "About", hash: "about" },
  { label: "Contact", shortLabel: "Contact", hash: "contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { activeSection, openChat, scrollToSection, prefersReducedMotion } = usePortfolio();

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

          {/* Center: Desktop Section Links with sliding gold underline */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = location.pathname === "/" && activeSection === item.hash;
              return (
                <button
                  key={item.hash}
                  type="button"
                  onClick={(e) => handleNavClick(e, item.hash)}
                  className={`relative px-2 xl:px-2.5 py-2 text-[13px] font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    isActive
                      ? "text-[var(--text)]"
                      : "text-[var(--muted)] hover:text-[var(--text)]"
                  }`}
                >
                  <span className="hidden xl:inline">{item.label}</span>
                  <span className="xl:hidden">{item.shortLabel}</span>
                  {isActive && (
                    <motion.span
                      layoutId={prefersReducedMotion ? undefined : "nav-active-underline"}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute left-2 right-2 bottom-1 h-[1.5px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </button>
              );
            })}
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
                  const isActive = location.pathname === "/" && activeSection === item.hash;
                  return (
                    <button
                      key={item.hash}
                      type="button"
                      onClick={(e) => handleNavClick(e, item.hash)}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium text-left cursor-pointer transition-colors ${
                        isActive
                          ? "bg-[var(--surface-2)] text-[var(--accent)]"
                          : "text-[var(--text)] hover:bg-[var(--surface-2)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="size-1.5 rounded-full bg-[var(--accent)]" />
                      )}
                    </button>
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
