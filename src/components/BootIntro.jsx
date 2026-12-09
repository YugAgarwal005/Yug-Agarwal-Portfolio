import { useCallback, useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { usePortfolio } from "@/src/context/PortfolioContext";

const SOUND_STORAGE_KEY = "boot_intro_sound";

const TERMINAL_LINES = [
  { type: "cmd", prompt: "$ ", text: "whoami" },
  { type: "out", prefix: "  ", text: "yug_agarwal — developer & competitive programmer" },
  { type: "cmd", prompt: "$ ", text: "ratings --check" },
  { type: "out", prefix: "  ", text: "codeforces 1554 · codechef 1812 · leetcode 1914" },
  { type: "cmd", prompt: "$ ", text: "status" },
  { type: "status", prefix: "  ", dot: "● ", text: "open for internships" },
  { type: "cmd", prompt: "$ ", text: "./launch portfolio" },
];

const MODIFIER_KEYS = new Set([
  "Shift",
  "Control",
  "Alt",
  "Meta",
  "CapsLock",
  "NumLock",
  "ScrollLock",
  "Fn",
  "Tab",
]);

function readInitialSound(prefersReducedMotion) {
  if (prefersReducedMotion) return false;
  try {
    const saved = window.localStorage.getItem(SOUND_STORAGE_KEY);
    if (saved === "off") return false;
    if (saved === "on") return true;
  } catch {
    // Ignore storage access errors
  }
  return true;
}

export default function BootIntro() {
  const { introDone, markIntroDone, prefersReducedMotion, isTouchDevice } = usePortfolio();

  const [soundEnabled, setSoundEnabled] = useState(() => readInitialSound(prefersReducedMotion));
  const [lineChars, setLineChars] = useState(() =>
    prefersReducedMotion
      ? TERMINAL_LINES.map((l) => l.text.length)
      : TERMINAL_LINES.map(() => 0)
  );
  const [activeLineIdx, setActiveLineIdx] = useState(prefersReducedMotion ? TERMINAL_LINES.length - 1 : 0);
  // phase: "typing" | "fade-text" | "collapse-crt" | "gold-flash" | "beam-collapse" | "reduced-fade"
  const [phase, setPhase] = useState("typing");

  const toggleBtnRef = useRef(null);
  const progressBarRef = useRef(null);
  const soundEnabledRef = useRef(soundEnabled);
  const phaseRef = useRef(phase);
  const runIdRef = useRef(0);
  const timersRef = useRef(new Set());
  const progressRafRef = useRef(null);
  const startedAtRef = useRef(0);

  // Lazy Web Audio API state
  const audioRef = useRef({
    ctx: null,
    master: null,
    noiseBuffer: null,
    lastKeySoundAt: 0,
  });

  soundEnabledRef.current = soundEnabled;
  phaseRef.current = phase;

  const scheduleTimeout = useCallback((fn, delay) => {
    const id = window.setTimeout(() => {
      timersRef.current.delete(id);
      fn();
    }, delay);
    timersRef.current.add(id);
    return id;
  }, []);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) {
      window.clearTimeout(id);
    }
    timersRef.current.clear();
    if (progressRafRef.current) {
      cancelAnimationFrame(progressRafRef.current);
      progressRafRef.current = null;
    }
  }, []);

  // Lazy-init AudioContext + shared noise buffer + master gain (0.35)
  const ensureAudio = useCallback((forceResume = false) => {
    try {
      const store = audioRef.current;
      if (!store.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.value = 0.78;
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-6, ctx.currentTime);
        compressor.knee.setValueAtTime(12, ctx.currentTime);
        compressor.ratio.setValueAtTime(4, ctx.currentTime);
        compressor.attack.setValueAtTime(0.003, ctx.currentTime);
        compressor.release.setValueAtTime(0.12, ctx.currentTime);
        master.connect(compressor);
        compressor.connect(ctx.destination);

        const len = Math.floor(ctx.sampleRate * 0.6);
        const noiseBuffer = ctx.createBuffer(1, len, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < len; i++) {
          data[i] = Math.random() * 2 - 1;
        }

        store.ctx = ctx;
        store.master = master;
        store.noiseBuffer = noiseBuffer;
      }

      if (forceResume && store.ctx.state === "suspended") {
        store.ctx.resume().catch(() => {});
      }
      return store;
    } catch {
      return null;
    }
  }, []);

  const playKeystroke = useCallback(() => {
    if (!soundEnabledRef.current) return;
    try {
      const nowMs = performance.now();
      const store = audioRef.current;
      if (nowMs - store.lastKeySoundAt < 26) return;
      const ready = ensureAudio(false);
      if (!ready || !ready.ctx || ready.ctx.state !== "running") return;

      store.lastKeySoundAt = nowMs;
      const { ctx, master, noiseBuffer } = ready;
      const t = ctx.currentTime;

      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1200 + Math.random() * 1200, t);
      filter.Q.setValueAtTime(1.6, t);

      const gain = ctx.createGain();
      const peak = 0.2 + Math.random() * 0.1;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.linearRampToValueAtTime(peak, t + 0.002);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.015);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(master);

      src.start(t);
      src.stop(t + 0.014);
    } catch {
      // Ignore Web Audio autoplay/runtime errors
    }
  }, [ensureAudio]);

  const playEnterThunk = useCallback(() => {
    if (!soundEnabledRef.current) return;
    try {
      const ready = ensureAudio(false);
      if (!ready || !ready.ctx || ready.ctx.state !== "running") return;
      const { ctx, master } = ready;
      const t = ctx.currentTime;

      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(140, t);
      osc.frequency.exponentialRampToValueAtTime(72, t + 0.06);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.38, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.065);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 0.065);
    } catch {
      // Ignore Web Audio errors
    }
  }, [ensureAudio]);

  const playConfirmationClick = useCallback(() => {
    try {
      const ready = ensureAudio(true);
      if (!ready || !ready.ctx) return;
      const { ctx, master } = ready;
      const t = ctx.currentTime;

      const osc = ctx.createOscillator();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(980, t);
      osc.frequency.exponentialRampToValueAtTime(1420, t + 0.025);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.24, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.032);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 0.035);
    } catch {
      // Ignore Web Audio errors
    }
  }, [ensureAudio]);

  const playCloseSweep = useCallback(() => {
    if (!soundEnabledRef.current) return;
    try {
      const ready = ensureAudio(true);
      if (!ready || !ready.ctx) return;
      const { ctx, master, noiseBuffer } = ready;
      const t = ctx.currentTime;

      // Sine sweeping 520Hz -> 60Hz over 550ms
      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(520, t);
      osc.frequency.exponentialRampToValueAtTime(60, t + 0.55);

      const oscGain = ctx.createGain();
      oscGain.gain.setValueAtTime(0.36, t);
      oscGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);

      osc.connect(oscGain);
      oscGain.connect(master);
      osc.start(t);
      osc.stop(t + 0.56);

      // Bandpassed noise sweeping 3kHz -> 200Hz over 550ms
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer;

      const filter = ctx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(3000, t);
      filter.frequency.exponentialRampToValueAtTime(200, t + 0.55);
      filter.Q.setValueAtTime(1.6, t);

      const nGain = ctx.createGain();
      nGain.gain.setValueAtTime(0.24, t);
      nGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.55);

      src.connect(filter);
      filter.connect(nGain);
      nGain.connect(master);
      src.start(t);
      src.stop(t + 0.56);
    } catch {
      // Ignore Web Audio errors
    }
  }, [ensureAudio]);

  const playFlashTick = useCallback(() => {
    if (!soundEnabledRef.current) return;
    try {
      const ready = ensureAudio(false);
      if (!ready || !ready.ctx || ready.ctx.state !== "running") return;
      const { ctx, master } = ready;
      const t = ctx.currentTime;

      const osc = ctx.createOscillator();
      osc.type = "sine";
      osc.frequency.setValueAtTime(2000, t);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.32, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.025);

      osc.connect(gain);
      gain.connect(master);
      osc.start(t);
      osc.stop(t + 0.025);
    } catch {
      // Ignore Web Audio errors
    }
  }, [ensureAudio]);

  const finishIntro = useCallback(() => {
    clearAllTimers();
    markIntroDone();
    try {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
      document.body?.focus?.({ preventScroll: true });
    } catch {
      // Ignore focus errors
    }
  }, [clearAllTimers, markIntroDone]);

  const startClosingTransition = useCallback(
    (runId) => {
      if (runId !== runIdRef.current) return;
      if (phaseRef.current !== "typing") return;

      clearAllTimers();
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(1)";
      }

      if (prefersReducedMotion) {
        setPhase("reduced-fade");
        scheduleTimeout(() => {
          if (runId !== runIdRef.current) return;
          finishIntro();
        }, 300);
        return;
      }

      // Step 1: fade terminal text over 130ms
      setPhase("fade-text");

      // Step 2: collapse black overlay toward center over 580ms + CRT sweep sound
      scheduleTimeout(() => {
        if (runId !== runIdRef.current) return;
        setPhase("collapse-crt");
        playCloseSweep();

        // Step 3: 2px gold line flashes brighter for 120ms + 2kHz tick sound
        scheduleTimeout(() => {
          if (runId !== runIdRef.current) return;
          setPhase("gold-flash");
          playFlashTick();

          // Step 4: gold line collapses horizontally (scaleX -> 0) and fades over 240ms
          scheduleTimeout(() => {
            if (runId !== runIdRef.current) return;
            setPhase("beam-collapse");

            scheduleTimeout(() => {
              if (runId !== runIdRef.current) return;
              finishIntro();
            }, 240);
          }, 120);
        }, 580);
      }, 130);
    },
    [clearAllTimers, finishIntro, playCloseSweep, playFlashTick, prefersReducedMotion, scheduleTimeout]
  );

  // Idempotent skip handler (key, click, or tap outside sound toggle)
  const triggerSkip = useCallback(() => {
    if (introDone) return;
    if (phaseRef.current !== "typing") return;

    ensureAudio(true);
    // Immediately reveal all lines
    setLineChars(TERMINAL_LINES.map((l) => l.text.length));
    setActiveLineIdx(TERMINAL_LINES.length - 1);
    startClosingTransition(runIdRef.current);
  }, [ensureAudio, introDone, startClosingTransition]);

  // Main typing sequence + StrictMode double-mount guard
  useEffect(() => {
    if (introDone) return;

    const runId = ++runIdRef.current;
    startedAtRef.current = performance.now();

    if (prefersReducedMotion) {
      setLineChars(TERMINAL_LINES.map((l) => l.text.length));
      setActiveLineIdx(TERMINAL_LINES.length - 1);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(1)";
      }
      scheduleTimeout(() => {
        if (runId !== runIdRef.current) return;
        startClosingTransition(runId);
      }, 600);

      return () => {
        runIdRef.current++;
        clearAllTimers();
      };
    }

    setLineChars(TERMINAL_LINES.map(() => 0));
    setActiveLineIdx(0);
    setPhase("typing");

    // 60fps progress bar animation across typing + hold (~2820ms)
    const typingBudgetMs = 2820;
    const tickProgress = (now) => {
      if (runId !== runIdRef.current || phaseRef.current !== "typing") return;
      const pct = Math.min(1, (now - startedAtRef.current) / typingBudgetMs);
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${pct.toFixed(4)})`;
      }
      if (pct < 1) {
        progressRafRef.current = requestAnimationFrame(tickProgress);
      }
    };
    progressRafRef.current = requestAnimationFrame(tickProgress);

    // Hard deadline safeguard so total start-to-end duration never exceeds 4s
    scheduleTimeout(() => {
      if (runId !== runIdRef.current || phaseRef.current !== "typing") return;
      setLineChars(TERMINAL_LINES.map((l) => l.text.length));
      setActiveLineIdx(TERMINAL_LINES.length - 1);
      startClosingTransition(runId);
    }, 2880);

    let lineIdx = 0;
    let charIdx = 0;

    const step = () => {
      if (runId !== runIdRef.current || phaseRef.current !== "typing") return;
      const current = TERMINAL_LINES[lineIdx];
      if (!current) return;

      const isCmd = current.type === "cmd";
      const increment = isCmd ? 1 : 2;
      charIdx = Math.min(current.text.length, charIdx + increment);

      const snapshotLine = lineIdx;
      const snapshotChar = charIdx;
      setActiveLineIdx(snapshotLine);
      setLineChars((prev) => {
        const next = prev.slice();
        next[snapshotLine] = snapshotChar;
        return next;
      });

      if (isCmd) {
        playKeystroke();
      }

      if (charIdx < current.text.length) {
        const delay = isCmd
          ? Math.max(14, 26 + (Math.random() * 22 - 11))
          : Math.max(10, 14 + (Math.random() * 6 - 3));
        scheduleTimeout(step, delay);
      } else {
        // Finished current line
        if (lineIdx === TERMINAL_LINES.length - 1) {
          // Hold 350ms after last command with blinking cursor before closing transition
          playEnterThunk();
          scheduleTimeout(() => {
            if (runId !== runIdRef.current) return;
            startClosingTransition(runId);
          }, 350);
        } else {
          const pauseMs = isCmd ? 165 : 40;
          if (isCmd) playEnterThunk();
          lineIdx += 1;
          charIdx = 0;
          scheduleTimeout(step, pauseMs);
        }
      }
    };

    scheduleTimeout(step, 80);

    return () => {
      runIdRef.current++;
      clearAllTimers();
      try {
        if (audioRef.current.ctx && audioRef.current.ctx.state === "running") {
          audioRef.current.ctx.suspend().catch(() => {});
        }
      } catch {
        // Ignore cleanup errors
      }
    };
  }, [
    clearAllTimers,
    introDone,
    playEnterThunk,
    playKeystroke,
    prefersReducedMotion,
    scheduleTimeout,
    startClosingTransition,
  ]);

  // Global keydown & audio unlock listeners while overlay is mounted
  useEffect(() => {
    if (introDone) return;

    const onFirstPointerDown = () => {
      ensureAudio(true);
    };

    const onKeyDown = (e) => {
      ensureAudio(true);

      // Keep Sound Toggle keyboard operable without skipping intro
      if (toggleBtnRef.current && toggleBtnRef.current.contains(e.target)) {
        return;
      }

      if (MODIFIER_KEYS.has(e.key)) {
        return;
      }

      e.preventDefault();
      triggerSkip();
    };

    window.addEventListener("pointerdown", onFirstPointerDown, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onFirstPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [ensureAudio, introDone, triggerSkip]);

  const handleToggleSound = (e) => {
    e.stopPropagation();
    const next = !soundEnabled;
    setSoundEnabled(next);
    soundEnabledRef.current = next;
    try {
      window.localStorage.setItem(SOUND_STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Ignore storage errors
    }
    if (next) {
      playConfirmationClick();
    }
  };

  if (introDone) return null;

  const isTextHidden = phase !== "typing";
  const isBackdropCollapsed = phase === "collapse-crt" || phase === "gold-flash" || phase === "beam-collapse";
  const showBackdrop = phase !== "gold-flash" && phase !== "beam-collapse";
  const showGoldBeam = phase === "gold-flash" || phase === "beam-collapse";

  return (
    <div
      className="boot-intro-overlay fixed inset-0 z-[100] select-none overflow-hidden"
      onClick={triggerSkip}
      style={{
        opacity: phase === "reduced-fade" ? 0 : 1,
        transition: phase === "reduced-fade" ? "opacity 300ms ease" : undefined,
      }}
    >
      {/* Screen reader status */}
      <span className="sr-only" role="status" aria-live="polite">
        Loading portfolio
      </span>

      {/* Collapsing Dark CRT Backdrop (#0b0e11 + scanlines + vignette) */}
      {showBackdrop && (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#0b0e11]"
          style={{
            clipPath: isBackdropCollapsed ? "inset(49.7% 0)" : "inset(0)",
            transition: prefersReducedMotion
              ? undefined
              : "clip-path 580ms cubic-bezier(0.76, 0, 0.24, 1)",
          }}
        >
          <div className="boot-scanlines pointer-events-none absolute inset-0" />
          <div className="boot-vignette pointer-events-none absolute inset-0" />

          {/* Top-right Sound On/Off Pill Button */}
          <div
            className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20"
            style={{
              opacity: isTextHidden ? 0 : 1,
              transition: "opacity 130ms ease",
            }}
          >
            <button
              ref={toggleBtnRef}
              type="button"
              aria-pressed={soundEnabled}
              onClick={handleToggleSound}
              onPointerDown={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-semibold uppercase tracking-[0.08em] cursor-pointer transition-colors bg-[#12161b] text-[#ece9e2] border border-[rgba(255,255,255,0.16)] hover:border-[#f0b44c] hover:text-[#f0b44c]"
            >
              {soundEnabled ? (
                <Volume2 size={14} className="text-[#f0b44c]" aria-hidden="true" />
              ) : (
                <VolumeX size={14} className="text-[#9aa0a6]" aria-hidden="true" />
              )}
              <span>{soundEnabled ? "SOUND ON" : "SOUND OFF"}</span>
            </button>
          </div>

          {/* Centered Left-Aligned Terminal Block (height reserved up front via invisible clone) */}
          <div
            aria-hidden="true"
            className="relative z-10 w-full h-full flex items-center justify-center px-5 sm:px-6"
            style={{
              opacity: isTextHidden ? 0 : 1,
              transition: "opacity 130ms ease",
            }}
          >
            <div className="relative w-full max-w-[560px] text-[15px] sm:text-[18px] leading-[1.68] text-left">
              {/* Invisible ghost layout reservation so lines never jump */}
              <div className="invisible pointer-events-none select-none space-y-1.5" aria-hidden="true">
                {TERMINAL_LINES.map((line, i) => (
                  <div key={i} className="break-words whitespace-pre-wrap">
                    {line.type === "cmd" ? (
                      <>
                        <span>{line.prompt}</span>
                        <span className="font-semibold">{line.text}</span>
                      </>
                    ) : line.type === "status" ? (
                      <>
                        <span>{line.prefix}</span>
                        <span>{line.dot}</span>
                        <span>{line.text}</span>
                      </>
                    ) : (
                      <span>
                        {line.prefix}
                        {line.text}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              {/* Active Typed Lines */}
              <div className="absolute inset-0 space-y-1.5">
                {TERMINAL_LINES.map((line, i) => {
                  const count = lineChars[i] || 0;
                  const isVisible = i <= activeLineIdx || count > 0;
                  if (!isVisible) return null;

                  const visibleText = line.text.slice(0, count);
                  const showCursorHere = i === activeLineIdx && phase === "typing";

                  return (
                    <div key={i} className="break-words whitespace-pre-wrap">
                      {line.type === "cmd" ? (
                        <>
                          <span className="text-[#f0b44c] font-semibold">{line.prompt}</span>
                          <span className="text-[#ece9e2] font-semibold">{visibleText}</span>
                        </>
                      ) : line.type === "status" ? (
                        <>
                          <span className="text-[#9aa0a6]">{line.prefix}</span>
                          <span className="text-[#4fd1b5]">{line.dot}</span>
                          <span className="text-[#9aa0a6]">{visibleText}</span>
                        </>
                      ) : (
                        <span className="text-[#9aa0a6]">
                          {line.prefix}
                          {visibleText}
                        </span>
                      )}

                      {showCursorHere && (
                        <span
                          className="boot-cursor-blink inline-block w-[0.55em] h-[1.1em] bg-[#f0b44c] align-middle ml-0.5 -translate-y-[1px]"
                        />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Center Skip Prompt + 2px Gold Progress Hairline */}
          <div
            className="absolute inset-x-0 bottom-5 z-20 flex justify-center px-4"
            style={{
              opacity: isTextHidden ? 0 : 1,
              transition: "opacity 130ms ease",
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                triggerSkip();
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#9aa0a6] hover:text-[#ece9e2] transition-colors cursor-pointer px-3 py-1 rounded"
            >
              {isTouchDevice ? "TAP TO SKIP" : "PRESS ANY KEY OR CLICK TO SKIP"}
            </button>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[2px] bg-[rgba(255,255,255,0.06)]"
            style={{
              opacity: isTextHidden ? 0 : 1,
              transition: "opacity 130ms ease",
            }}
          >
            <div
              ref={progressBarRef}
              className="h-full w-full origin-left bg-[#f0b44c] will-change-transform"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      )}

      {/* Center 2px Full-Width Gold Flash & Horizontal Collapse Beam */}
      {showGoldBeam && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 right-0 top-1/2 -translate-y-1/2 h-[2px] origin-center bg-[#f0b44c] will-change-transform"
          style={{
            boxShadow:
              phase === "gold-flash"
                ? "0 0 24px 3px rgba(240, 180, 76, 0.92), 0 0 8px 1px rgba(255, 240, 200, 0.95)"
                : "0 0 14px 1px rgba(240, 180, 76, 0.65)",
            transform: phase === "beam-collapse" ? "scaleX(0)" : "scaleX(1)",
            opacity: phase === "beam-collapse" ? 0 : 1,
            transition:
              phase === "beam-collapse"
                ? "transform 240ms cubic-bezier(0.76, 0, 0.24, 1), opacity 240ms ease"
                : "box-shadow 120ms ease",
          }}
        />
      )}
    </div>
  );
}
