import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { usePortfolio } from "@/src/context/PortfolioContext";

const COURSEWORK = [
  "Data Structures & Algorithms",
  "Object-Oriented Programming",
  "Operating Systems",
  "DBMS",
  "SQL",
  "Computer Networks",
  "Distributed Systems",
  "Artificial Intelligence",
];

function CountUpCgpa({ active, reducedMotion }) {
  const target = 8.11;
  const [value, setValue] = useState(reducedMotion ? target : 0);

  useEffect(() => {
    if (reducedMotion) {
      setValue(target);
      return;
    }
    if (!active) return;

    const duration = 1200;
    const start = performance.now();
    let rafId = null;

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(eased * target);
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setValue(target);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [active, reducedMotion]);

  return (
    <span className="tabular-nums">
      CGPA {value.toFixed(2)}
    </span>
  );
}

function MagneticCourseChip({ label, index, prefersReducedMotion, isTouchDevice }) {
  const chipRef = useRef(null);
  const interactive = !prefersReducedMotion && !isTouchDevice;

  const handlePointerMove = (e) => {
    if (!interactive) return;
    const el = chipRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = ((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 6;
    const dy = ((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 6;
    const clampedX = Math.max(-6, Math.min(6, dx));
    const clampedY = Math.max(-6, Math.min(6, dy));
    el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${(clampedY - 3).toFixed(1)}px, 0)`;
  };

  const handlePointerLeave = () => {
    const el = chipRef.current;
    if (!el) return;
    el.style.transform = "";
  };

  return (
    <motion.span
      ref={chipRef}
      tabIndex={0}
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
      whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.42,
        delay: prefersReducedMotion ? 0 : index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="inline-flex items-center px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold select-none cursor-default transition-[transform,color,background-color,border-color] duration-200 bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)] hover:-translate-y-[3px] hover:border-[var(--accent)] hover:text-[var(--accent)] hover:bg-[rgba(240,180,76,0.08)] focus-visible:-translate-y-[3px] focus-visible:border-[var(--accent)] focus-visible:text-[var(--accent)] focus-visible:bg-[rgba(240,180,76,0.08)] focus-visible:outline-none"
    >
      {label}
    </motion.span>
  );
}

export default function Education() {
  const cardRef = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);
  const { prefersReducedMotion, isTouchDevice } = usePortfolio();

  const interactive = !prefersReducedMotion && !isTouchDevice;

  // Trigger CGPA count-up once when card scrolls into view
  useEffect(() => {
    if (prefersReducedMotion) {
      setHasEntered(true);
      return;
    }
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [prefersReducedMotion]);

  // Smooth spring tilt + rAF pointer spotlight (--mx/--my) on desktop
  useEffect(() => {
    if (!interactive) return;
    const card = cardRef.current;
    if (!card) return;

    const state = {
      hovering: false,
      mx: 180,
      my: 90,
      rx: 0,
      ry: 0,
      ty: 0,
      vx: 0,
      vy: 0,
      vty: 0,
      targetRx: 0,
      targetRy: 0,
      targetTy: 0,
      pendingMx: null,
      pendingMy: null,
    };

    let rafId = null;

    const tick = () => {
      if (state.pendingMx !== null && state.pendingMy !== null) {
        state.mx = state.pendingMx;
        state.my = state.pendingMy;
        card.style.setProperty("--mx", `${state.mx.toFixed(1)}px`);
        card.style.setProperty("--my", `${state.my.toFixed(1)}px`);
        state.pendingMx = null;
        state.pendingMy = null;
      }

      const stiffness = 0.16;
      const damping = 0.72;

      state.vx = (state.vx + (state.targetRx - state.rx) * stiffness) * damping;
      state.vy = (state.vy + (state.targetRy - state.ry) * stiffness) * damping;
      state.vty = (state.vty + (state.targetTy - state.ty) * stiffness) * damping;

      state.rx += state.vx;
      state.ry += state.vy;
      state.ty += state.vty;

      card.style.transform = `perspective(1000px) translate3d(0, ${state.ty.toFixed(2)}px, 0) rotateX(${state.rx.toFixed(2)}deg) rotateY(${state.ry.toFixed(2)}deg)`;

      const settled =
        !state.hovering &&
        Math.abs(state.rx) < 0.02 &&
        Math.abs(state.ry) < 0.02 &&
        Math.abs(state.ty) < 0.04 &&
        Math.abs(state.vx) < 0.02 &&
        Math.abs(state.vy) < 0.02;

      if (settled) {
        card.style.transform = "";
        rafId = null;
      } else {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(tick);
    };

    const onPointerEnter = (e) => {
      const rect = card.getBoundingClientRect();
      state.hovering = true;
      state.pendingMx = e.clientX - rect.left;
      state.pendingMy = e.clientY - rect.top;
      state.targetTy = -4;
      card.style.setProperty("--spotlight-opacity", "1");
      startLoop();
    };

    const onPointerMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      state.hovering = true;
      state.pendingMx = x;
      state.pendingMy = y;

      const px = (x / rect.width - 0.5) * 2; // -1 to 1
      const py = (y / rect.height - 0.5) * 2; // -1 to 1
      state.targetRy = Math.max(-3, Math.min(3, px * 3));
      state.targetRx = Math.max(-3, Math.min(3, -py * 3));
      state.targetTy = -4;
      card.style.setProperty("--spotlight-opacity", "1");
      startLoop();
    };

    const onPointerLeave = () => {
      state.hovering = false;
      state.targetRx = 0;
      state.targetRy = 0;
      state.targetTy = 0;
      card.style.setProperty("--spotlight-opacity", "0");
      startLoop();
    };

    card.addEventListener("pointerenter", onPointerEnter);
    card.addEventListener("pointermove", onPointerMove);
    card.addEventListener("pointerleave", onPointerLeave);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      card.removeEventListener("pointerenter", onPointerEnter);
      card.removeEventListener("pointermove", onPointerMove);
      card.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [interactive]);

  return (
    <section
      id="education"
      className="relative py-14 sm:py-20"
      aria-labelledby="education-heading"
    >
      <div className="container mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="flex flex-col gap-7 sm:gap-9">
          {/* Editorial Section Header */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2.5"
          >
            <div className="eyebrow-label text-[var(--accent)]">
              06 — Education
            </div>
            <h2
              id="education-heading"
              className="font-editorial text-3xl sm:text-4xl font-medium tracking-tight text-[var(--text)]"
            >
              Where I <em>studied</em>
            </h2>
          </motion.div>

          {/* Education Card */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div
              ref={cardRef}
              className="education-spotlight-card relative rounded-[20px] p-6 sm:p-8 lg:p-10 bg-[var(--surface)] border border-[var(--border)] overflow-hidden will-change-transform"
            >
              {/* Soft Left-Anchored Ambient Gold Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(460px circle at 6% 48%, rgba(240, 180, 76, 0.09), transparent 72%)",
                }}
              />

              {/* Cursor-Following Gold Spotlight + Border Highlight (desktop pointer only) */}
              {interactive && (
                <>
                  <div
                    aria-hidden="true"
                    className="education-spotlight-glow pointer-events-none absolute inset-0"
                  />
                  <div
                    aria-hidden="true"
                    className="education-spotlight-border pointer-events-none absolute inset-0 rounded-[20px]"
                  />
                </>
              )}

              <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-2 eyebrow-label text-[var(--muted)]">
                    <GraduationCap size={14} className="text-[var(--accent)]" aria-hidden="true" />
                    <span>Undergraduate Degree</span>
                  </div>

                  <h3 className="font-editorial text-2xl sm:text-[34px] lg:text-[40px] font-medium tracking-tight leading-[1.12] text-[var(--text)]">
                    B.Tech in Information Technology
                  </h3>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href="https://www.iiit-bh.ac.in"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/college relative inline-flex items-center gap-1 text-base sm:text-lg font-semibold text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                    >
                      <span className="relative">
                        IIIT Bhubaneswar
                        <span
                          aria-hidden="true"
                          className="absolute left-0 -bottom-0.5 h-[1.5px] w-full origin-left scale-x-0 bg-[var(--accent)] transition-transform duration-200 group-hover/college:scale-x-100"
                        />
                      </span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="text-[var(--accent)] transition-transform duration-200 group-hover/college:translate-x-0.5 group-hover/college:-translate-y-0.5"
                      />
                    </a>

                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--surface-2)] text-[var(--muted)] border border-[var(--border)]">
                      Pre-Final Year
                    </span>

                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-soft)] text-[var(--accent)] border border-[var(--accent-border)]">
                      <CountUpCgpa active={hasEntered} reducedMotion={prefersReducedMotion} />
                    </span>
                  </div>
                </div>

                {/* Circular Right-Edge Link Button */}
                <a
                  href="https://www.iiit-bh.ac.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit IIIT Bhubaneswar website"
                  className="group/btn self-start md:self-center size-12 rounded-full shrink-0 flex items-center justify-center transition-colors bg-[var(--surface-2)] text-[var(--text)] border border-[var(--border-strong)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <ArrowUpRight
                    size={18}
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                  />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Relevant Coursework Row */}
          <div className="space-y-3">
            <div className="eyebrow-label text-[var(--muted)]">
              RELEVANT COURSEWORK
            </div>
            <div className="flex flex-wrap gap-2.5">
              {COURSEWORK.map((course, idx) => (
                <MagneticCourseChip
                  key={course}
                  label={course}
                  index={idx}
                  prefersReducedMotion={prefersReducedMotion}
                  isTouchDevice={isTouchDevice}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
