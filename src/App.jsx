/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Github, Linkedin, Mail, Code2, Terminal, ExternalLink, Globe, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { siteConfig } from "@/src/lib/site";
import { PortfolioProvider, usePortfolio } from "@/src/context/PortfolioContext";
import AlgorithmFieldCanvas from "@/src/components/AlgorithmFieldCanvas";
import Monogram from "@/src/components/Monogram";
import Navbar from "@/src/components/Navbar";
import ScrollProgressRail from "@/src/components/ScrollProgressRail";
import ContactModal from "@/src/components/ContactModal";
import BootIntro from "@/src/components/BootIntro";
import Home from "@/src/pages/Home";
import ChatPage from "@/src/pages/ChatPage";
import ChatWidget from "@/src/components/chat/ChatWidget";

const WORDMARK_CHARS = "YUG AGARWAL".split("");

// Smooth hash and top scrolling handler synced with Lenis across route changes
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  const { scrollToSection } = usePortfolio();
  const prevPathRef = useRef(pathname);

  useEffect(() => {
    const pathChanged = prevPathRef.current !== pathname;
    prevPathRef.current = pathname;

    if (hash) {
      const id = hash.replace("#", "");
      if (id === "chat") return;
      const timer = setTimeout(() => {
        scrollToSection(id);
      }, 120);
      return () => clearTimeout(timer);
    } else if (pathChanged) {
      if (pathname === "/") {
        scrollToSection("top");
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }
  }, [pathname, hash, scrollToSection]);

  return null;
}

function Footer() {
  const footerRef = useRef(null);
  const wordmarkWrapRef = useRef(null);
  const wordmarkRowRef = useRef(null);
  const letterRefs = useRef([]);

  const [fontSize, setFontSize] = useState(112);
  const [letterOffsets, setLetterOffsets] = useState([]);

  const { openChat, openContact, scrollToSection, prefersReducedMotion, isTouchDevice } =
    usePortfolio();
  const location = useLocation();

  const handleSectionLink = (e, id) => {
    if (location.pathname === "/") {
      e.preventDefault();
      scrollToSection(id);
      window.history.pushState(null, "", `#${id}`);
    }
  };

  // Scale single-line "YUG AGARWAL" cleanly to span 100% of the container width + record letter offsets for unified glow
  useEffect(() => {
    const wrap = wordmarkWrapRef.current;
    const row = wordmarkRowRef.current;
    if (!wrap || !row) return;

    const fit = () => {
      const container = row.parentElement;
      if (!container) return;
      const cs = window.getComputedStyle(container);
      const padL = parseFloat(cs.paddingLeft) || 0;
      const padR = parseFloat(cs.paddingRight) || 0;
      const targetWidth = container.clientWidth - padL - padR;
      if (targetWidth <= 0) return;

      // Measure natural width of "YUG AGARWAL" at 100px
      row.style.fontSize = "100px";
      row.style.width = "max-content";
      const naturalWidth = row.getBoundingClientRect().width;
      if (naturalWidth <= 0) return;

      const computed = Math.max(20, (targetWidth / naturalWidth) * 100 * 0.992);
      setFontSize(computed);
      row.style.fontSize = `${computed}px`;
      row.style.width = "100%";

      requestAnimationFrame(() => {
        const rowLeft = row.getBoundingClientRect().left;
        const offsets = WORDMARK_CHARS.map((_, idx) => {
          const el = letterRefs.current[idx];
          if (!el) return 0;
          return el.getBoundingClientRect().left - rowLeft;
        });
        setLetterOffsets(offsets);
      });
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(wrap);
    if (row.parentElement) ro.observe(row.parentElement);

    let cancelled = false;
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) fit();
      });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, []);

  // Cursor-following 260px gold radial glow across the footer wordmark
  useEffect(() => {
    const footer = footerRef.current;
    const row = wordmarkRowRef.current;
    if (!footer || !row || prefersReducedMotion || isTouchDevice) return;

    let rafId = null;
    let pointerX = 0;
    let pointerY = 0;
    let glow = 0;

    const updateVars = () => {
      const rect = row.getBoundingClientRect();
      const lx = pointerX - rect.left;
      const ly = pointerY - rect.top;
      row.style.setProperty("--wx", `${lx.toFixed(1)}px`);
      row.style.setProperty("--wy", `${ly.toFixed(1)}px`);
      row.style.setProperty("--fglow", String(glow));
      rafId = null;
    };

    const onPointerMove = (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      glow = 1;
      if (!rafId) rafId = requestAnimationFrame(updateVars);
    };

    const onPointerLeave = () => {
      glow = 0;
      if (!rafId) rafId = requestAnimationFrame(updateVars);
    };

    footer.addEventListener("pointermove", onPointerMove);
    footer.addEventListener("pointerleave", onPointerLeave);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      footer.removeEventListener("pointermove", onPointerMove);
      footer.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReducedMotion, isTouchDevice]);

  return (
    <footer
      ref={footerRef}
      className="relative overflow-hidden pt-14 sm:pt-16 pb-20 sm:pb-28 md:pb-36"
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        color: "var(--muted)",
      }}
    >
      {/* Interactive Footer Content (z-10 above giant wordmark) */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-12 pb-12">
          {/* Branding & Monogram */}
          <div className="md:col-span-5 space-y-4">
            <div className="space-y-2.5">
              <Link
                to="/"
                onClick={(e) => {
                  if (location.pathname === "/") {
                    e.preventDefault();
                    scrollToSection("top");
                  }
                }}
                className="inline-flex items-center gap-2.5 group"
              >
                <Monogram size={30} />
                <span className="font-editorial text-xl font-medium tracking-tight text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
                  {siteConfig.name}
                </span>
              </Link>
              <p className="text-sm leading-relaxed max-w-sm text-[var(--muted)]">
                {siteConfig.role} · Pre-Final Year @ IIIT Bhubaneswar
              </p>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="size-9 rounded-lg flex items-center justify-center transition-colors bg-[var(--surface-2)] border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                title="GitHub"
                aria-label="GitHub"
              >
                <Github size={16} />
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="size-9 rounded-lg flex items-center justify-center transition-colors bg-[var(--surface-2)] border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                title="LinkedIn"
                aria-label="LinkedIn"
              >
                <Linkedin size={16} />
              </a>
              <a
                href={siteConfig.links.gmailCompose}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 rounded-lg flex items-center justify-center transition-colors bg-[var(--surface-2)] border border-[var(--border)] text-[var(--muted)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                title={`Email me (${siteConfig.links.email})`}
                aria-label="Email me on Gmail"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Navigation Links Grid */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 text-xs">
            <div className="space-y-3">
              <h4 className="eyebrow-label" style={{ color: "var(--text)" }}>
                Sections
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <Link
                    to="/#achievements"
                    onClick={(e) => handleSectionLink(e, "achievements")}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    Achievements
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#projects"
                    onClick={(e) => handleSectionLink(e, "projects")}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    Featured Projects
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#cp"
                    onClick={(e) => handleSectionLink(e, "cp")}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    Competitive Programming
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#skills"
                    onClick={(e) => handleSectionLink(e, "skills")}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    Technical Skills
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#education"
                    onClick={(e) => handleSectionLink(e, "education")}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    Education
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#about"
                    onClick={(e) => handleSectionLink(e, "about")}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    About Me
                  </Link>
                </li>
                <li>
                  <Link
                    to="/#contact"
                    onClick={(e) => handleSectionLink(e, "contact")}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="eyebrow-label" style={{ color: "var(--text)" }}>
                Coding Profiles
              </h4>
              <ul className="space-y-2.5 tabular-nums">
                <li>
                  <a
                    href={siteConfig.links.codeforces}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
                  >
                    <Code2 size={13} /> Codeforces (1554)
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.codechef}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
                  >
                    <Globe size={13} /> CodeChef (4★ 1812)
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.leetcode}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
                  >
                    <Terminal size={13} /> LeetCode (1914)
                  </a>
                </li>
                <li>
                  <a
                    href={siteConfig.links.codolio}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink size={13} /> Codolio Tracker
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3 col-span-2 sm:col-span-1">
              <h4 className="eyebrow-label" style={{ color: "var(--text)" }}>
                Direct Contact
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <button
                    type="button"
                    onClick={(e) => openContact(e)}
                    className="font-semibold inline-flex items-center gap-1 cursor-pointer text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
                  >
                    <span>Get in touch</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </button>
                </li>
                <li>
                  <a
                    href={siteConfig.links.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium flex items-center gap-1 transition-colors hover:text-[var(--accent)] text-[var(--text)]"
                  >
                    <span>View Resume (PDF)</span>
                    <ExternalLink size={12} />
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={openChat}
                    className="font-medium cursor-pointer hover:text-[var(--accent)] transition-colors"
                  >
                    AI Assistant
                  </button>
                </li>
                <li className="pt-1 space-y-1.5">
                  <div className="text-[11px] text-[var(--muted)] select-all">
                    {siteConfig.links.email}
                  </div>
                  <a
                    href={siteConfig.links.gmailCompose}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold transition-colors bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
                  >
                    <Mail size={12} aria-hidden="true" />
                    <span>Email me</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div
          className="pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs"
          style={{ borderTop: "1px solid var(--border)" }}
        >
          <div style={{ color: "var(--muted)" }}>
            © {new Date().getFullYear()} Yug Agarwal. All rights reserved.
          </div>
          <div className="flex items-center gap-2" style={{ color: "var(--text)" }}>
            <span
              className="size-2 rounded-full shrink-0"
              style={{ backgroundColor: "var(--accent-2)" }}
              aria-hidden="true"
            />
            <span>Open for Summer / Fall Software Engineering Internships</span>
          </div>
        </div>
      </div>

      {/* Giant Edge-to-Edge Wordmark at Very Bottom (z-0 behind interactive content, bottom ~11% cropped) */}
      <div
        ref={wordmarkWrapRef}
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-0 z-0 overflow-hidden"
        style={{ transform: "translateY(11%)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <div
            ref={wordmarkRowRef}
            className="flex items-baseline justify-between w-full whitespace-nowrap"
            style={{
              fontSize: `${fontSize}px`,
              "--wx": "50%",
              "--wy": "50%",
              "--fglow": "0",
            }}
          >
            {WORDMARK_CHARS.map((ch, idx) => {
              const offsetPx = letterOffsets[idx] ?? 0;
              return (
                <motion.span
                  key={idx}
                  ref={(el) => {
                    letterRefs.current[idx] = el;
                  }}
                  initial={prefersReducedMotion ? false : { y: 40, opacity: 0 }}
                  whileInView={prefersReducedMotion ? undefined : { y: 0, opacity: 1 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.52,
                    delay: prefersReducedMotion ? 0 : idx * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="footer-wordmark-text inline-block"
                  style={{
                    "--fx": `calc(var(--wx) - ${offsetPx.toFixed(1)}px)`,
                    "--fy": "var(--wy)",
                  }}
                >
                  {ch === " " ? "\u00A0" : ch}
                </motion.span>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PortfolioProvider>
        <ScrollToHash />
        <div
          className="relative min-h-screen flex flex-col"
          style={{ backgroundColor: "var(--bg)", color: "var(--text)" }}
        >
          {/* Algorithm Field animated dot-grid + 40-node graph network */}
          <AlgorithmFieldCanvas />

          {/* Subtle 3% film-grain editorial overlay */}
          <div className="film-grain-overlay" aria-hidden="true" />

          {/* Floating glass pill Navbar */}
          <Navbar />

          {/* Desktop left-edge vertical scroll progress rail */}
          <ScrollProgressRail />

          {/* Main Content Layer (no z-index isolation so Hero portrait mix-blend-mode: lighten blends with graph canvas) */}
          <main className="relative flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/chat" element={<ChatPage />} />
            </Routes>
          </main>

          {/* Floating AI Chat Widget (z-50 above rail & navbar) */}
          <ChatWidget />

          {/* Global Contact Modal (z-[70] above ChatWidget & Progress Rail) */}
          <ContactModal />

          {/* Editorial Footer */}
          <Footer />

          {/* Boot-Terminal Intro Overlay (z-[100] above all layers) */}
          <BootIntro />
        </div>
      </PortfolioProvider>
    </BrowserRouter>
  );
}
