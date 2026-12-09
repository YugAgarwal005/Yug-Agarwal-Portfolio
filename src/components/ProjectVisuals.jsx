export default function ProjectVisual({ id }) {
  switch (id) {
    case "codebyte":
      return (
        <svg viewBox="0 0 280 124" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Subtle coordinate grid */}
          <path d="M24 32H256M24 62H256M24 92H256" stroke="rgba(236,233,226,0.06)" strokeWidth="1" />
          {/* Progressive mastery track nodes */}
          <path className="pv-draw" d="M46 86L96 52L148 74L202 36L238 48" stroke="rgba(240,180,76,0.58)" strokeWidth="1.5" />
          <path d="M96 52L148 34L202 36" stroke="rgba(79,209,181,0.35)" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Code brackets flanking center */}
          <path d="M126 48L114 62L126 76" stroke="#ece9e2" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M154 48L166 62L154 76" stroke="#ece9e2" strokeOpacity="0.45" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="143" y1="46" x2="137" y2="78" stroke="#f0b44c" strokeWidth="1.6" strokeLinecap="round" />
          {/* Vertices */}
          <circle className="pv-pulse" cx="46" cy="86" r="4" fill="#12161b" stroke="#f0b44c" strokeWidth="1.5" />
          <circle className="pv-pulse" cx="96" cy="52" r="4.5" fill="#f0b44c" />
          <circle className="pv-pulse" cx="148" cy="34" r="3.5" fill="#4fd1b5" />
          <circle cx="148" cy="74" r="3.5" fill="#12161b" stroke="rgba(236,233,226,0.45)" strokeWidth="1.4" />
          <circle className="pv-pulse" cx="202" cy="36" r="5" fill="#12161b" stroke="#f0b44c" strokeWidth="1.8" />
          <circle cx="202" cy="36" r="2" fill="#f0b44c" />
          <circle className="pv-pulse" cx="238" cy="48" r="3.5" fill="#4fd1b5" />
        </svg>
      );

    case "leaklens":
      return (
        <svg viewBox="0 0 280 124" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Redacted field lines intercepted by shield */}
          <rect x="24" y="34" width="64" height="6" rx="3" fill="rgba(236,233,226,0.09)" />
          <rect className="pv-draw" x="24" y="50" width="48" height="6" rx="3" fill="rgba(240,180,76,0.22)" />
          <rect x="24" y="66" width="58" height="6" rx="3" fill="rgba(236,233,226,0.09)" />
          <rect x="192" y="42" width="64" height="6" rx="3" fill="rgba(236,233,226,0.08)" />
          <rect x="206" y="58" width="50" height="6" rx="3" fill="rgba(79,209,181,0.22)" />
          <rect x="198" y="74" width="58" height="6" rx="3" fill="rgba(236,233,226,0.08)" />
          {/* Concentric DLP verification rings + hex shield */}
          <circle cx="140" cy="62" r="46" stroke="rgba(240,180,76,0.16)" strokeWidth="1" strokeDasharray="4 4" />
          <path
            className="pv-draw"
            d="M140 22L172 36V64C172 84.5 157.8 98.5 140 105C122.2 98.5 108 84.5 108 64V36L140 22Z"
            fill="rgba(18,22,27,0.85)"
            stroke="#f0b44c"
            strokeWidth="1.6"
          />
          {/* Checksum lens crosshair inside shield */}
          <circle className="pv-pulse" cx="140" cy="60" r="14" stroke="rgba(240,180,76,0.65)" strokeWidth="1.3" />
          <line x1="140" y1="41" x2="140" y2="50" stroke="#4fd1b5" strokeWidth="1.4" />
          <line x1="140" y1="70" x2="140" y2="79" stroke="#4fd1b5" strokeWidth="1.4" />
          <line x1="121" y1="60" x2="130" y2="60" stroke="#4fd1b5" strokeWidth="1.4" />
          <line x1="150" y1="60" x2="159" y2="60" stroke="#4fd1b5" strokeWidth="1.4" />
          <circle className="pv-pulse" cx="140" cy="60" r="3" fill="#f0b44c" />
        </svg>
      );

    case "cfrater":
      return (
        <svg viewBox="0 0 280 124" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Axes & rating bands */}
          <path d="M36 22V100H248" stroke="rgba(236,233,226,0.18)" strokeWidth="1.2" />
          <path d="M36 46H244M36 73H244" stroke="rgba(236,233,226,0.06)" strokeWidth="1" strokeDasharray="3 3" />
          {/* Ensemble feature bars */}
          <rect className="pv-bar" x="54" y="76" width="12" height="24" rx="2" fill="rgba(236,233,226,0.09)" />
          <rect className="pv-bar" x="84" y="62" width="12" height="38" rx="2" fill="rgba(236,233,226,0.12)" />
          <rect className="pv-bar" x="114" y="54" width="12" height="46" rx="2" fill="rgba(240,180,76,0.18)" />
          <rect className="pv-bar" x="144" y="44" width="12" height="56" rx="2" fill="rgba(240,180,76,0.24)" />
          <rect className="pv-bar" x="174" y="36" width="12" height="64" rx="2" fill="rgba(240,180,76,0.32)" />
          <rect className="pv-bar" x="204" y="28" width="12" height="72" rx="2" fill="rgba(79,209,181,0.22)" />
          {/* Isotonic calibration curve */}
          <path
            className="pv-draw"
            d="M46 92C78 88 94 70 120 60C146 50 166 44 190 36C208 30 224 27 240 24"
            stroke="#f0b44c"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Calibrated vertices */}
          <circle className="pv-pulse" cx="90" cy="72" r="3.2" fill="#0b0e11" stroke="#f0b44c" strokeWidth="1.5" />
          <circle className="pv-pulse" cx="150" cy="48" r="3.8" fill="#f0b44c" />
          <circle className="pv-pulse" cx="210" cy="30" r="3.5" fill="#4fd1b5" />
        </svg>
      );

    case "inventory-management":
      return (
        <svg viewBox="0 0 280 124" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Relational table edges */}
          <path className="pv-draw" d="M62 42L140 62L218 42M62 84L140 62L218 84" stroke="rgba(236,233,226,0.2)" strokeWidth="1.2" />
          {/* Isometric central inventory cube */}
          <path d="M140 28L172 45V79L140 96L108 79V45L140 28Z" fill="rgba(18,22,27,0.9)" stroke="#f0b44c" strokeWidth="1.5" />
          <path d="M108 45L140 62L172 45M140 62V96" stroke="rgba(240,180,76,0.55)" strokeWidth="1.3" />
          {/* Satellite supplier & stock nodes */}
          <rect x="34" y="30" width="38" height="22" rx="5" fill="#12161b" stroke="rgba(236,233,226,0.2)" strokeWidth="1.2" />
          <rect x="34" y="72" width="38" height="22" rx="5" fill="#12161b" stroke="rgba(236,233,226,0.2)" strokeWidth="1.2" />
          <rect x="208" y="30" width="38" height="22" rx="5" fill="#12161b" stroke="rgba(240,180,76,0.38)" strokeWidth="1.2" />
          <rect x="208" y="72" width="38" height="22" rx="5" fill="#12161b" stroke="rgba(79,209,181,0.38)" strokeWidth="1.2" />
          <circle className="pv-pulse" cx="53" cy="41" r="2.5" fill="rgba(236,233,226,0.45)" />
          <circle className="pv-pulse" cx="53" cy="83" r="2.5" fill="rgba(236,233,226,0.45)" />
          <circle className="pv-pulse" cx="227" cy="41" r="2.5" fill="#f0b44c" />
          <circle className="pv-pulse" cx="227" cy="83" r="2.5" fill="#4fd1b5" />
        </svg>
      );

    case "contest-hub":
    default:
      return (
        <svg viewBox="0 0 280 124" className="w-full h-full" fill="none" aria-hidden="true">
          {/* Synchronized countdown orbital rings */}
          <circle cx="140" cy="62" r="44" stroke="rgba(236,233,226,0.1)" strokeWidth="1" />
          <circle className="pv-draw" cx="140" cy="62" r="30" stroke="rgba(240,180,76,0.38)" strokeWidth="1.3" strokeDasharray="16 6" />
          <circle cx="140" cy="62" r="14" stroke="rgba(236,233,226,0.22)" strokeWidth="1.2" />
          {/* Clock hands */}
          <path d="M140 62V42M140 62L155 70" stroke="#f0b44c" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="140" cy="62" r="2.8" fill="#f0b44c" />
          {/* Three synchronized judge platform nodes (CF, CC, LC) */}
          <line className="pv-draw" x1="64" y1="62" x2="96" y2="62" stroke="rgba(236,233,226,0.22)" strokeWidth="1" />
          <line className="pv-draw" x1="184" y1="62" x2="216" y2="62" stroke="rgba(236,233,226,0.22)" strokeWidth="1" />
          <circle className="pv-pulse" cx="56" cy="62" r="6" fill="#12161b" stroke="#f0b44c" strokeWidth="1.4" />
          <circle className="pv-pulse" cx="224" cy="62" r="6" fill="#12161b" stroke="#4fd1b5" strokeWidth="1.4" />
          <circle className="pv-pulse" cx="140" cy="18" r="4" fill="#f0b44c" />
          <circle className="pv-pulse" cx="170" cy="94" r="3.5" fill="#4fd1b5" />
          <circle cx="108" cy="92" r="3.5" fill="rgba(236,233,226,0.45)" />
        </svg>
      );
  }
}
