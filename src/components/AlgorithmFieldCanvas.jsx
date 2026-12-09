import { useEffect, useRef } from "react";
import { usePortfolio } from "@/src/context/PortfolioContext";

const NODE_COUNT = 40;
const EDGE_DIST = 148;
const CURSOR_DIST = 180;
const GRID_STEP = 38;
const FRAME_INTERVAL = 1000 / 30; // Throttled to 30fps for low CPU/GPU usage

function createNodes(width, height) {
  const nodes = [];
  for (let i = 0; i < NODE_COUNT; i++) {
    // Deterministic-feeling spread across viewport
    const angle = (i * 2.39996) % (Math.PI * 2);
    const speed = 0.14 + (i % 5) * 0.032;
    nodes.push({
      x: ((i * 97.3 + 41) % 100) * 0.01 * width,
      y: ((i * 53.7 + 19) % 100) * 0.01 * height,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: i % 7 === 0 ? 2.1 : 1.5,
      gold: i % 7 === 0,
    });
  }
  return nodes;
}

export default function AlgorithmFieldCanvas() {
  const canvasRef = useRef(null);
  const { prefersReducedMotion, isTouchDevice } = usePortfolio();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let nodes = createNodes(width, height);
    let pointer = { x: -9999, y: -9999, active: false };
    let rafId = null;
    let lastTime = 0;
    let lastPointerTime = 0;
    let resizeTimer = null;

    const resize = () => {
      const prevW = width || 1;
      const prevH = height || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Rescale existing nodes smoothly
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].x = (nodes[i].x / prevW) * width;
        nodes[i].y = (nodes[i].y / prevH) * height;
      }
    };

    const drawDotGrid = () => {
      ctx.fillStyle = "rgba(236, 233, 226, 0.042)";
      for (let x = GRID_STEP / 2; x < width; x += GRID_STEP) {
        for (let y = GRID_STEP / 2; y < height; y += GRID_STEP) {
          ctx.fillRect(x, y, 1, 1);
        }
      }
    };

    const drawFrame = (advance) => {
      ctx.clearRect(0, 0, width, height);
      drawDotGrid();

      if (advance) {
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < -12) n.x = width + 12;
          else if (n.x > width + 12) n.x = -12;
          if (n.y < -12) n.y = height + 12;
          else if (n.y > height + 12) n.y = -12;
        }
      }

      // Draw graph edges between nearby nodes
      const edgeDistSq = EDGE_DIST * EDGE_DIST;
      ctx.lineWidth = 0.7;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < edgeDistSq) {
            const ratio = 1 - Math.sqrt(d2) / EDGE_DIST;
            ctx.strokeStyle = `rgba(236, 233, 226, ${(ratio * 0.075).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw interactive edges connecting cursor to nearby nodes
      const cursorDistSq = CURSOR_DIST * CURSOR_DIST;
      if (pointer.active && !prefersReducedMotion) {
        ctx.lineWidth = 0.85;
        for (let i = 0; i < nodes.length; i++) {
          const n = nodes[i];
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < cursorDistSq) {
            const ratio = 1 - Math.sqrt(d2) / CURSOR_DIST;
            ctx.strokeStyle = `rgba(240, 180, 76, ${(ratio * 0.24).toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(n.x, n.y);
            ctx.stroke();
          }
        }
      }

      // Draw vertices
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        let nearCursor = false;
        if (pointer.active && !prefersReducedMotion) {
          const dx = n.x - pointer.x;
          const dy = n.y - pointer.y;
          nearCursor = dx * dx + dy * dy < cursorDistSq;
        }
        ctx.fillStyle = nearCursor
          ? "rgba(240, 180, 76, 0.58)"
          : n.gold
            ? "rgba(240, 180, 76, 0.28)"
            : "rgba(236, 233, 226, 0.22)";
        ctx.beginPath();
        ctx.arc(n.x, n.y, nearCursor ? n.r + 0.5 : n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();

    if (prefersReducedMotion) {
      drawFrame(false);
      const onResizeStatic = () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          resize();
          drawFrame(false);
        }, 150);
      };
      window.addEventListener("resize", onResizeStatic, { passive: true });
      return () => {
        window.removeEventListener("resize", onResizeStatic);
        clearTimeout(resizeTimer);
      };
    }

    const tick = (now) => {
      if (document.hidden) {
        rafId = null;
        return;
      }
      if (now - lastTime >= FRAME_INTERVAL) {
        lastTime = now;
        drawFrame(true);
      }
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && !document.hidden) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      } else {
        startLoop();
      }
    };

    const onPointerMove = (e) => {
      const now = performance.now();
      if (now - lastPointerTime < 24) return;
      lastPointerTime = now;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
      }, 150);
    };

    startLoop();
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("resize", onResize, { passive: true });
    if (!isTouchDevice) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [prefersReducedMotion, isTouchDevice]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
