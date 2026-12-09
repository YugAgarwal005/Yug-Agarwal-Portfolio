import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
import { ExternalLink, Github, BookOpen, RotateCw, ArrowLeft } from "lucide-react";
import projects from "@/content/projects.json";
import { usePortfolio } from "@/src/context/PortfolioContext";
import ProjectModal from "./ProjectModal";
import ProjectVisual from "./ProjectVisuals";

function ProjectFlipCard({
  project,
  index,
  onOpenCaseStudy,
  onCardHoverChange,
  onCardPointerMove,
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const tiltRef = useRef(null);
  const glareRef = useRef(null);
  const hoveringRef = useRef(false);
  const flippedRef = useRef(false);
  const springRef = useRef({
    rx: 0,
    ry: 0,
    scale: 1,
    vx: 0,
    vy: 0,
    vs: 0,
    targetRx: 0,
    targetRy: 0,
    targetScale: 1,
    rafId: null,
    lastTime: 0,
  });

  const { prefersReducedMotion, isTouchDevice } = usePortfolio();
  const tiltEnabled = !prefersReducedMotion && !isTouchDevice;

  flippedRef.current = isFlipped;

  // Escape flips a flipped card back
  useEffect(() => {
    if (!isFlipped) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setIsFlipped(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isFlipped]);

  // Spring physics rAF loop (stiffness ~170, damping ~18) on .card-tilt
  const startSpringLoop = () => {
    const tiltEl = tiltRef.current;
    if (!tiltEl || !tiltEnabled) return;
    const s = springRef.current;
    if (s.rafId) return;
    s.lastTime = performance.now();

    const step = (now) => {
      const dt = Math.min(0.032, Math.max(0.008, (now - s.lastTime) / 1000));
      s.lastTime = now;

      const stiffness = 170;
      const damping = 18;

      const ax = stiffness * (s.targetRx - s.rx) - damping * s.vx;
      const ay = stiffness * (s.targetRy - s.ry) - damping * s.vy;
      const as = stiffness * (s.targetScale - s.scale) - damping * s.vs;

      s.vx += ax * dt;
      s.vy += ay * dt;
      s.vs += as * dt;

      s.rx += s.vx * dt;
      s.ry += s.vy * dt;
      s.scale += s.vs * dt;

      tiltEl.style.transform = `scale3d(${s.scale.toFixed(4)}, ${s.scale.toFixed(4)}, 1) rotateX(${s.rx.toFixed(2)}deg) rotateY(${s.ry.toFixed(2)}deg)`;

      // Box-shadow shifts opposite to tilt direction for depth
      const shadowX = (-s.ry * 1.6).toFixed(1);
      const shadowY = (s.rx * 1.6 + 22).toFixed(1);
      const shadowAlpha = hoveringRef.current ? 0.58 : 0.36;
      tiltEl.style.boxShadow = `${shadowX}px ${shadowY}px 44px -14px rgba(0, 0, 0, ${shadowAlpha})`;

      const settled =
        !hoveringRef.current &&
        Math.abs(s.rx - s.targetRx) < 0.03 &&
        Math.abs(s.ry - s.targetRy) < 0.03 &&
        Math.abs(s.scale - s.targetScale) < 0.001 &&
        Math.abs(s.vx) < 0.04 &&
        Math.abs(s.vy) < 0.04;

      if (settled) {
        tiltEl.style.transform = "scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg)";
        tiltEl.style.boxShadow = "";
        s.rafId = null;
      } else {
        s.rafId = requestAnimationFrame(step);
      }
    };

    s.rafId = requestAnimationFrame(step);
  };

  useEffect(() => {
    const s = springRef.current;
    return () => {
      if (s.rafId) cancelAnimationFrame(s.rafId);
    };
  }, []);

  // Reduce tilt target immediately if card flips while hovered
  useEffect(() => {
    if (!tiltEnabled) return;
    if (hoveringRef.current && isFlipped) {
      const s = springRef.current;
      s.targetRx = Math.max(-4, Math.min(4, s.targetRx));
      s.targetRy = Math.max(-4, Math.min(4, s.targetRy));
      startSpringLoop();
    }
  }, [isFlipped, tiltEnabled]);

  const handlePointerEnter = (e) => {
    if (!tiltEnabled) return;
    hoveringRef.current = true;
    springRef.current.targetScale = 1.03;
    onCardHoverChange(true, e.clientX, e.clientY);
    startSpringLoop();
  };

  const handlePointerMove = (e) => {
    if (!tiltEnabled) return;
    const el = tiltRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const py = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    const maxDeg = flippedRef.current ? 4 : 13;

    const ry = (px - 0.5) * 2 * maxDeg;
    const rx = (0.5 - py) * 2 * maxDeg;

    const s = springRef.current;
    hoveringRef.current = true;
    s.targetRx = rx;
    s.targetRy = ry;
    s.targetScale = 1.03;

    if (glareRef.current) {
      glareRef.current.style.opacity = flippedRef.current ? "0" : "1";
      glareRef.current.style.background = `radial-gradient(circle 250px at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(240, 180, 76, 0.18), transparent 72%)`;
    }

    const overAction =
      e.target instanceof Element && Boolean(e.target.closest("[data-no-flip]"));
    if (overAction) {
      onCardHoverChange(false);
    } else {
      onCardHoverChange(true, e.clientX, e.clientY);
      onCardPointerMove(e.clientX, e.clientY);
    }
    startSpringLoop();
  };

  const handlePointerLeave = () => {
    if (!tiltEnabled) return;
    hoveringRef.current = false;
    const s = springRef.current;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetScale = 1;
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
    onCardHoverChange(false);
    startSpringLoop();
  };

  const toggleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKeyDown = (e) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  };

  const crossfadeMode = prefersReducedMotion || isTouchDevice;

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.5,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="project-card-root"
    >
      {/* .card-scene (perspective: 1000px) — zero overflow:hidden/filter/opacity<1 */}
      <div className="card-scene h-[446px] sm:h-[456px]">
        {/* .card-tilt (receives rAF spring tilt + scale 1.03 + dynamic shadow) */}
        <div
          ref={tiltRef}
          role="button"
          tabIndex={0}
          aria-pressed={isFlipped}
          aria-label={`${project.title} — ${
            isFlipped
              ? "showing project details, press Enter or Escape to flip back"
              : "press Enter or click anywhere to flip for details"
          }`}
          onClick={toggleFlip}
          onKeyDown={handleKeyDown}
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={`card-tilt relative w-full h-full rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] ${
            tiltEnabled ? "cursor-none" : "cursor-pointer"
          }`}
        >
          {crossfadeMode ? (
            /* Touch & prefers-reduced-motion: crossfade without tilt */
            <div className="relative w-full h-full">
              <div
                aria-hidden={isFlipped}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isFlipped
                    ? "opacity-0 pointer-events-none z-0"
                    : "opacity-100 pointer-events-auto z-10"
                }`}
              >
                <FrontFace
                  project={project}
                  glareRef={glareRef}
                  hidden={isFlipped}
                  parallaxEnabled={false}
                  onDetailsClick={(e) => {
                    e.stopPropagation();
                    toggleFlip();
                  }}
                />
              </div>

              <div
                aria-hidden={!isFlipped}
                className={`absolute inset-0 transition-opacity duration-300 ${
                  isFlipped
                    ? "opacity-100 pointer-events-auto z-10"
                    : "opacity-0 pointer-events-none z-0"
                }`}
              >
                <BackFace
                  project={project}
                  hidden={!isFlipped}
                  onFlipBack={(e) => {
                    e.stopPropagation();
                    toggleFlip();
                  }}
                  onOpenCaseStudy={(e) => {
                    e.stopPropagation();
                    onOpenCaseStudy(project);
                  }}
                />
              </div>
            </div>
          ) : (
            /* .card-flip (separate element for rotateY 0 -> 180deg, 700ms cubic-bezier(.2,.8,.2,1)) */
            <div className={`card-flip relative w-full h-full ${isFlipped ? "is-flipped" : ""}`}>
              <div
                aria-hidden={isFlipped}
                className={`face-front ${
                  isFlipped ? "pointer-events-none z-0" : "pointer-events-auto z-10"
                }`}
              >
                <FrontFace
                  project={project}
                  glareRef={glareRef}
                  hidden={isFlipped}
                  parallaxEnabled={true}
                  onDetailsClick={(e) => {
                    e.stopPropagation();
                    toggleFlip();
                  }}
                />
              </div>

              <div
                aria-hidden={!isFlipped}
                className={`face-back ${
                  isFlipped ? "pointer-events-auto z-10" : "pointer-events-none z-0"
                }`}
              >
                <BackFace
                  project={project}
                  hidden={!isFlipped}
                  onFlipBack={(e) => {
                    e.stopPropagation();
                    toggleFlip();
                  }}
                  onOpenCaseStudy={(e) => {
                    e.stopPropagation();
                    onOpenCaseStudy(project);
                  }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

function FrontFace({ project, glareRef, hidden, parallaxEnabled, onDetailsClick }) {
  return (
    <div
      className="group/face relative w-full h-full rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-colors duration-200 bg-[var(--surface)] border border-[var(--border)] hover:border-[var(--accent)]"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* Clipped Background Glare Layer (keeps overflow-hidden isolated from preserve-3d children) */}
      <div className="pointer-events-none absolute inset-0 rounded-xl overflow-hidden">
        <div
          ref={glareRef}
          aria-hidden="true"
          className="absolute inset-0 opacity-0 transition-opacity duration-150"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-4" style={{ transformStyle: "preserve-3d" }}>
        {/* Category Eyebrow — translateZ(15px) */}
        <div
          className="eyebrow-label truncate text-[var(--accent)]"
          style={parallaxEnabled ? { transform: "translateZ(15px)" } : undefined}
        >
          {project.category}
        </div>

        {/* Unique Animated Geometric SVG Visual — translateZ(40px) */}
        <div
          className="w-full h-36 rounded-lg overflow-hidden flex items-center justify-center p-2 bg-[var(--surface-2)] border border-[var(--border)] shadow-[0_14px_24px_-16px_rgba(0,0,0,0.75)]"
          style={parallaxEnabled ? { transform: "translateZ(40px)" } : undefined}
        >
          <ProjectVisual id={project.id} />
        </div>

        {/* Title & Subtitle — Title at translateZ(25px) */}
        <div className="space-y-1.5 pt-1" style={{ transformStyle: "preserve-3d" }}>
          <h3
            className="font-editorial text-2xl font-medium tracking-tight leading-snug text-[var(--text)]"
            style={parallaxEnabled ? { transform: "translateZ(25px)" } : undefined}
          >
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed line-clamp-2 text-[var(--muted)]">
            {project.tagline}
          </p>
        </div>
      </div>

      {/* Bottom Flip / Details Affordance */}
      <div className="relative z-10 pt-4 flex items-center justify-between gap-2 border-t border-[var(--border)]">
        <span className="eyebrow-label truncate text-[var(--muted)]">
          {project.tech.slice(0, 3).join(" · ")}
        </span>

        <button
          type="button"
          tabIndex={hidden ? -1 : 0}
          onClick={onDetailsClick}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 cursor-pointer transition-colors bg-[var(--surface-2)] text-[var(--accent)] border border-[var(--border)] hover:border-[var(--accent-border)]"
        >
          <span>Details</span>
          <RotateCw size={12} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function BackFace({ project, hidden, onFlipBack, onOpenCaseStudy }) {
  return (
    <div className="relative w-full h-full rounded-xl p-5 sm:p-6 flex flex-col justify-between bg-[var(--surface-2)] border border-[var(--accent-border)]">
      <div className="space-y-3 overflow-hidden">
        {/* Back Header */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="eyebrow-label truncate text-[var(--accent)]">
              {project.category}
            </div>
            <h3 className="font-editorial text-xl font-medium tracking-tight mt-0.5 truncate text-[var(--text)]">
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            tabIndex={hidden ? -1 : 0}
            onClick={onFlipBack}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold shrink-0 cursor-pointer transition-colors bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--text)]"
            aria-label={`Flip ${project.title} card back to front`}
          >
            <ArrowLeft size={12} aria-hidden="true" />
            <span>Back</span>
          </button>
        </div>

        {/* Description */}
        <p className="text-[13px] sm:text-sm leading-relaxed line-clamp-4 text-[var(--text)]">
          {project.description}
        </p>

        {/* Tech Tags */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 rounded text-[11px] font-semibold bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {/* Action Buttons (stopPropagation so links/modal never flip card) */}
      <div
        data-no-flip
        className="pt-4 mt-3 space-y-2 border-t border-[var(--border)] cursor-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          tabIndex={hidden ? -1 : 0}
          onClick={onOpenCaseStudy}
          className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors bg-[var(--surface)] text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
        >
          <BookOpen size={13} className="text-[var(--accent)]" aria-hidden="true" />
          <span>View Case Study</span>
        </button>

        <div className="flex gap-2 items-center">
          <a
            href={project.link}
            target="_blank"
            rel="noreferrer"
            tabIndex={hidden ? -1 : 0}
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-colors bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] hover:border-[var(--accent-border)] hover:text-[var(--accent)]"
          >
            <Github size={13} aria-hidden="true" />
            <span>Source</span>
          </a>

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              tabIndex={hidden ? -1 : 0}
              onClick={(e) => e.stopPropagation()}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold transition-colors bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-[#0b0e11]"
            >
              <ExternalLink size={13} aria-hidden="true" />
              <span>Live App</span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [cursorVisible, setCursorVisible] = useState(false);
  const cursorRingRef = useRef(null);
  const { prefersReducedMotion, isTouchDevice } = usePortfolio();

  const handleCardHoverChange = (visible, x, y) => {
    if (prefersReducedMotion || isTouchDevice) return;
    setCursorVisible(visible);
    if (visible && typeof x === "number" && typeof y === "number" && cursorRingRef.current) {
      cursorRingRef.current.style.transform = `translate3d(${(x - 24).toFixed(1)}px, ${(y - 24).toFixed(1)}px, 0)`;
    }
  };

  const handleCardPointerMove = (x, y) => {
    if (prefersReducedMotion || isTouchDevice || !cursorRingRef.current) return;
    cursorRingRef.current.style.transform = `translate3d(${(x - 24).toFixed(1)}px, ${(y - 24).toFixed(1)}px, 0)`;
  };

  return (
    <section
      id="projects"
      className="relative py-14 sm:py-20"
      aria-labelledby="projects-heading"
    >
      {/* Custom "Flip" Gold Cursor Ring over Project Cards (desktop pointer only) */}
      {!isTouchDevice && !prefersReducedMotion && (
        <div
          ref={cursorRingRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-30 size-12 rounded-full flex items-center justify-center backdrop-blur-[2px] transition-opacity duration-150 will-change-transform ${
            cursorVisible ? "opacity-100 scale-100" : "opacity-0 scale-75"
          }`}
          style={{
            backgroundColor: "rgba(18, 22, 27, 0.72)",
            border: "1px solid rgba(240, 180, 76, 0.85)",
            boxShadow: "0 0 18px rgba(240, 180, 76, 0.2)",
          }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-[0.1em] text-[var(--accent)]">
            Flip
          </span>
        </div>
      )}

      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col gap-8 sm:gap-10">
          {/* Editorial Section Header */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <div className="eyebrow-label text-[var(--accent)]">
              03 — Projects
            </div>
            <h2
              id="projects-heading"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[var(--text)]"
            >
              Featured <em>Software</em> Projects
            </h2>
            <p className="text-sm sm:text-base max-w-2xl leading-relaxed text-[var(--muted)]">
              Full-stack platforms, a privacy-first browser extension, and an ML-powered tool built with disciplined architecture. Select any card to flip for stack and links.
            </p>
          </motion.div>

          {/* 5-Card Grid (3 + 2 on Desktop) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectFlipCard
                key={project.id || project.title}
                project={project}
                index={i}
                onOpenCaseStudy={setSelectedProject}
                onCardHoverChange={handleCardHoverChange}
                onCardPointerMove={handleCardPointerMove}
              />
            ))}
          </div>
        </div>

        {/* Dark Editorial Case Study Modal */}
        <ProjectModal
          project={selectedProject}
          isOpen={!!selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </section>
  );
}
