import { useLocation } from "react-router-dom";
import { PAGE_SECTIONS, usePortfolio } from "@/src/context/PortfolioContext";

export default function ScrollProgressRail() {
  const location = useLocation();
  const { activeSection, scrollProgress, scrollToSection } = usePortfolio();

  if (location.pathname !== "/") return null;

  return (
    <aside
      aria-label="Page section progress"
      className="hidden xl:flex fixed left-5 top-1/2 -translate-y-1/2 z-30 flex-col items-center gap-4 select-none"
    >
      {/* Vertical 1px progress line with gold fill */}
      <div
        className="relative w-px h-16 overflow-hidden"
        style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
      >
        <div
          className="absolute inset-0 w-full origin-top"
          style={{
            backgroundColor: "var(--accent)",
            transform: `scaleY(${Math.max(0.05, scrollProgress)})`,
            transition: "transform 80ms linear",
          }}
        />
      </div>

      {/* Numbered Section Markers 01 to 08 */}
      <ol className="flex flex-col items-center gap-2.5">
        {PAGE_SECTIONS.map((sec) => {
          const isActive = activeSection === sec.id;
          return (
            <li key={sec.id} className="relative group">
              <button
                type="button"
                onClick={() => scrollToSection(sec.id)}
                aria-label={`Jump to ${sec.number} ${sec.label}`}
                aria-current={isActive ? "location" : undefined}
                className="flex items-center gap-2 px-1 py-0.5 rounded text-[11px] font-semibold tracking-[0.08em] tabular-nums cursor-pointer transition-colors"
                style={{
                  color: isActive ? "var(--accent)" : "var(--muted)",
                }}
              >
                <span
                  className="size-1.5 rounded-full transition-all duration-200"
                  style={{
                    backgroundColor: isActive
                      ? "var(--accent)"
                      : "rgba(236, 233, 226, 0.24)",
                    transform: isActive ? "scale(1.35)" : "scale(1)",
                  }}
                />
                <span>{sec.number}</span>
              </button>

              {/* Hover / Focus Section Label Tooltip */}
              <span
                className="pointer-events-none absolute left-full top-1/2 -translate-y-1/2 ml-2.5 px-2.5 py-1 rounded-md text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-within:opacity-100 group-focus-within:translate-x-0 transition-all duration-150"
                style={{
                  backgroundColor: "var(--surface)",
                  color: "var(--text)",
                  border: "1px solid var(--border)",
                }}
              >
                {sec.label}
              </span>
            </li>
          );
        })}
      </ol>
    </aside>
  );
}
