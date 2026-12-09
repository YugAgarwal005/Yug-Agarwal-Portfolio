export default function Monogram({ size = 28, className = "", framed = true }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 36 36"
      width={size}
      height={size}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {framed && (
        <rect
          x="1"
          y="1"
          width="34"
          height="34"
          rx="8"
          fill="var(--surface)"
          stroke="var(--accent-border)"
          strokeWidth="1.2"
        />
      )}
      <path
        d="M7.5 10L13.5 18.5L19.5 10M13.5 18.5V26.5"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 26.5L23.75 10.5L29 26.5M20.4 21.2H27.1"
        stroke="var(--accent)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Two graph-vertex terminal nodes */}
      <circle cx="7.5" cy="10" r="2.1" fill="var(--accent)" />
      <circle cx="29" cy="26.5" r="2.1" fill="var(--accent)" />
    </svg>
  );
}
