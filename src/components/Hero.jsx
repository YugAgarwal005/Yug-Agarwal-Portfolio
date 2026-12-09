import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/src/lib/site";
import { usePortfolio } from "@/src/context/PortfolioContext";

export default function Hero() {
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const litImgRef = useRef(null);
  const cursorRef = useRef(null);

  const [darkError, setDarkError] = useState(false);
  const [litError, setLitError] = useState(false);
  const [heroHovering, setHeroHovering] = useState(false);

  const { openContact, scrollToSection, prefersReducedMotion, isTouchDevice, introDone } =
    usePortfolio();

  // Desktop pointer spring/lerp spotlight + idle face breathing + gold ring cursor
  useEffect(() => {
    const heroEl = heroRef.current;
    const portraitEl = portraitWrapRef.current;
    const litEl = litImgRef.current;
    const cursorEl = cursorRef.current;
    if (!heroEl || !portraitEl || !litEl) return;

    if (prefersReducedMotion) {
      return;
    }

    // Touch devices: slow searchlight sweep + touch drag spotlight
    if (isTouchDevice) {
      let rafId = null;
      let startTime = performance.now();
      let dragging = false;
      let touchLastMoved = 0;
      let currX = 0;
      let currY = 0;
      let targetX = 0;
      let targetY = 0;
      let initialized = false;

      const tickTouch = (now) => {
        if (document.hidden) {
          rafId = null;
          return;
        }
        const rect = portraitEl.getBoundingClientRect();
        if (!initialized && rect.width > 0) {
          currX = rect.width * 0.5;
          currY = rect.height * 0.34;
          targetX = currX;
          targetY = currY;
          initialized = true;
        }

        const timeSinceTouch = now - touchLastMoved;
        if (!dragging && timeSinceTouch > 2000) {
          const t = (now - startTime) * 0.00055;
          targetX = rect.width * (0.5 + Math.sin(t) * 0.22);
          targetY = rect.height * (0.34 + Math.sin(t * 1.4) * 0.14);
        }

        currX += (targetX - currX) * 0.12;
        currY += (targetY - currY) * 0.12;
        const radius = dragging ? 245 : 195 + Math.sin(now * 0.0018) * 15;

        litEl.style.setProperty("--mx", `${currX.toFixed(1)}px`);
        litEl.style.setProperty("--my", `${currY.toFixed(1)}px`);
        litEl.style.setProperty("--mr", `${radius.toFixed(1)}px`);
        rafId = requestAnimationFrame(tickTouch);
      };

      const onTouchStart = (e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const rect = portraitEl.getBoundingClientRect();
        dragging = true;
        touchLastMoved = performance.now();
        targetX = touch.clientX - rect.left;
        targetY = touch.clientY - rect.top;
      };

      const onTouchMove = (e) => {
        const touch = e.touches[0];
        if (!touch) return;
        const rect = portraitEl.getBoundingClientRect();
        touchLastMoved = performance.now();
        targetX = touch.clientX - rect.left;
        targetY = touch.clientY - rect.top;
      };

      const onTouchEnd = () => {
        dragging = false;
        touchLastMoved = performance.now();
      };

      const onVisibility = () => {
        if (document.hidden && rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        } else if (!document.hidden && !rafId) {
          startTime = performance.now();
          rafId = requestAnimationFrame(tickTouch);
        }
      };

      rafId = requestAnimationFrame(tickTouch);
      heroEl.addEventListener("touchstart", onTouchStart, { passive: true });
      heroEl.addEventListener("touchmove", onTouchMove, { passive: true });
      heroEl.addEventListener("touchend", onTouchEnd, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);

      return () => {
        if (rafId) cancelAnimationFrame(rafId);
        heroEl.removeEventListener("touchstart", onTouchStart);
        heroEl.removeEventListener("touchmove", onTouchMove);
        heroEl.removeEventListener("touchend", onTouchEnd);
        document.removeEventListener("visibilitychange", onVisibility);
      };
    }

    // Desktop pointer spotlight anywhere over hero + gentle face breathing when idle
    const state = {
      currX: 0,
      currY: 0,
      currR: 220,
      targetX: 0,
      targetY: 0,
      targetR: 220,
      cursorX: -100,
      cursorY: -100,
      targetCursorX: -100,
      targetCursorY: -100,
      inside: false,
      lastMoveAt: 0,
      initialized: false,
    };

    let rafId = null;

    const tick = (now) => {
      if (document.hidden) {
        rafId = null;
        return;
      }

      const pRect = portraitEl.getBoundingClientRect();
      const faceX = pRect.width * 0.5;
      const faceY = pRect.height * 0.34;

      if (!state.initialized && pRect.width > 0) {
        state.currX = faceX;
        state.currY = faceY;
        state.targetX = faceX;
        state.targetY = faceY;
        state.initialized = true;
      }

      const idleMs = now - state.lastMoveAt;
      const isMoving = state.inside && idleMs < 240;
      const isIdle = !state.inside || idleMs > 1350;

      if (isIdle) {
        state.targetX = faceX;
        state.targetY = faceY;
        state.targetR = 212 + Math.sin(now * 0.002) * 16;
      } else if (isMoving) {
        state.targetR = 280;
      } else {
        state.targetR = 220;
      }

      // Smooth spring-like lerp trail
      state.currX += (state.targetX - state.currX) * 0.12;
      state.currY += (state.targetY - state.currY) * 0.12;
      state.currR += (state.targetR - state.currR) * 0.1;

      litEl.style.setProperty("--mx", `${state.currX.toFixed(1)}px`);
      litEl.style.setProperty("--my", `${state.currY.toFixed(1)}px`);
      litEl.style.setProperty("--mr", `${state.currR.toFixed(1)}px`);

      if (cursorEl) {
        state.cursorX += (state.targetCursorX - state.cursorX) * 0.24;
        state.cursorY += (state.targetCursorY - state.cursorY) * 0.24;
        const size = 30;
        cursorEl.style.transform = `translate3d(${(state.cursorX - size / 2).toFixed(1)}px, ${(state.cursorY - size / 2).toFixed(1)}px, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    const onPointerEnter = (e) => {
      const hRect = heroEl.getBoundingClientRect();
      const pRect = portraitEl.getBoundingClientRect();
      state.inside = true;
      state.lastMoveAt = performance.now();
      state.targetX = e.clientX - pRect.left;
      state.targetY = e.clientY - pRect.top;
      state.targetCursorX = e.clientX - hRect.left;
      state.targetCursorY = e.clientY - hRect.top;
      state.cursorX = state.targetCursorX;
      state.cursorY = state.targetCursorY;
      setHeroHovering(true);
    };

    const onPointerMove = (e) => {
      const hRect = heroEl.getBoundingClientRect();
      const pRect = portraitEl.getBoundingClientRect();
      if (!state.inside) {
        state.inside = true;
        setHeroHovering(true);
      }
      state.lastMoveAt = performance.now();
      state.targetX = e.clientX - pRect.left;
      state.targetY = e.clientY - pRect.top;
      state.targetCursorX = e.clientX - hRect.left;
      state.targetCursorY = e.clientY - hRect.top;
    };

    const onPointerLeave = () => {
      state.inside = false;
      setHeroHovering(false);
    };

    const onVisibility = () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    heroEl.addEventListener("pointerenter", onPointerEnter);
    heroEl.addEventListener("pointermove", onPointerMove);
    heroEl.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      heroEl.removeEventListener("pointerenter", onPointerEnter);
      heroEl.removeEventListener("pointermove", onPointerMove);
      heroEl.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [prefersReducedMotion, isTouchDevice]);

  const fadeUp = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
        transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="hero"
      ref={heroRef}
      aria-label="Introduction"
      className={`relative min-h-[100svh] flex flex-col justify-between overflow-x-clip ${
        !isTouchDevice && !prefersReducedMotion && heroHovering ? "md:cursor-none" : ""
      }`}
    >
      {/* Full-Height Portrait Background Layer (transparent alpha cutout over graph network) */}
      <div
        aria-hidden="true"
        className="hero-portrait-feather pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          ref={portraitWrapRef}
          className="relative h-[100svh] w-auto aspect-[4/5] left-1/2 md:left-[62%] -translate-x-1/2 top-0 opacity-55 md:opacity-100"
        >
          {!darkError && (
            <img
              src="/assets/portrait-dark.webp"
              alt=""
              width={1280}
              height={1600}
              fetchPriority="high"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setDarkError(true)}
              className="absolute inset-0 w-full h-full object-cover object-top select-none"
            />
          )}

          {!litError && (
            <img
              ref={litImgRef}
              src="/assets/portrait-lit.webp"
              alt=""
              width={1280}
              height={1600}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setLitError(true)}
              className={`absolute inset-0 w-full h-full object-cover object-top select-none ${
                prefersReducedMotion ? "opacity-55" : "hero-portrait-lit-mask"
              }`}
            />
          )}
        </div>
      </div>

      {/* Desktop Left-to-Right Contrast Scrim (92% bg fading to transparent by 55% width) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(to right, rgba(11, 14, 17, 0.92) 0%, rgba(11, 14, 17, 0.72) 26%, rgba(11, 14, 17, 0.25) 43%, transparent 55%)",
        }}
      />

      {/* Mobile Bottom-to-Top Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(to top, rgba(11, 14, 17, 0.96) 0%, rgba(11, 14, 17, 0.78) 44%, rgba(11, 14, 17, 0.28) 78%, rgba(11, 14, 17, 0.45) 100%)",
        }}
      />

      {/* Big Faded Editorial Name Watermark — above portrait layers, below foreground buttons */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute bottom-14 sm:bottom-16 right-3 sm:right-8 lg:right-12 z-[2] font-editorial font-semibold uppercase tracking-[-0.03em] leading-[0.86] text-right whitespace-nowrap text-[clamp(34px,10vw,64px)] sm:text-[clamp(64px,11vw,190px)]"
        style={{ color: "rgba(236, 233, 226, 0.10)" }}
      >
        YUG AGARWAL
      </div>

      {/* Custom Hero Gold Lens Ring Cursor with Tiny Center Dot (desktop pointer only) */}
      {!isTouchDevice && !prefersReducedMotion && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none absolute top-0 left-0 z-20 size-[30px] rounded-full flex items-center justify-center transition-opacity duration-150 will-change-transform ${
            heroHovering ? "opacity-100" : "opacity-0"
          }`}
          style={{
            border: "1px solid rgba(240, 180, 76, 0.85)",
            boxShadow: "0 0 14px rgba(240, 180, 76, 0.16)",
          }}
        >
          <span className="size-1 rounded-full bg-[var(--accent)]" />
        </div>
      )}

      {/* Top Spacer so content clears fixed Navbar nicely */}
      <div className="h-20 sm:h-24 shrink-0" aria-hidden="true" />

      {/* Main Left Vertically Centered Editorial Copy & Dual CTAs */}
      <div className="relative z-10 flex-1 flex items-end md:items-center py-8 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
          <motion.div
            {...fadeUp}
            className="max-w-3xl flex flex-col items-start gap-5 sm:gap-6 pb-8 md:pb-0"
          >
            <h1
              className="font-editorial font-medium tracking-[-0.025em] leading-[1.04] text-[var(--text)]"
              style={{ fontSize: "clamp(40px, 5.6vw, 88px)" }}
            >
              <span className="sr-only">Yug Agarwal — </span>
              Solving <em>hard</em> problems,
              <br />
              building <em>reliable</em> software.
            </h1>

            <p className="text-sm sm:text-base lg:text-[17px] font-normal tracking-wide text-[var(--muted)]">
              Software Developer &amp; Competitive Programmer · IIIT Bhubaneswar
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={(e) => openContact(e)}
                className="inline-flex items-center justify-center gap-1.5 h-11 px-6 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
              >
                <span>Get in touch</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </button>

              <a
                href={siteConfig.links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-11 px-5 rounded-lg text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors bg-transparent text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:bg-[var(--surface)]"
              >
                <span>Resume</span>
                <ArrowUpRight size={14} className="text-[var(--muted)]" aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Hero Hairline Strip */}
      <div className="relative z-10 w-full border-t border-[var(--border)]">
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-3.5 sm:py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-2 shrink-0" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-2)] opacity-60" />
              )}
              <span className="relative inline-flex rounded-full size-2 bg-[var(--accent-2)]" />
            </span>
            <span className="eyebrow-label text-[var(--text)]">
              OPEN FOR INTERNSHIPS
            </span>
          </div>

          <button
            type="button"
            onClick={() => scrollToSection("stats")}
            className="eyebrow-label inline-flex items-center gap-1.5 cursor-pointer transition-colors hover:text-[var(--accent)] text-[var(--muted)]"
          >
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={13} className="hero-scroll-arrow" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
