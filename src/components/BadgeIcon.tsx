/** Original 3D-style mascot icon for the "Who am I?" card: a glossy code bubble with an "SA" tag. */
export default function BadgeIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Sunday Alabi code badge">
      <defs>
        <linearGradient id="bodyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f6f5" />
          <stop offset="0.55" stopColor="#cfd5d2" />
          <stop offset="1" stopColor="#8e9792" />
        </linearGradient>
        <linearGradient id="tagGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ff0a2" />
          <stop offset="1" stopColor="#3fae58" />
        </linearGradient>
        <radialGradient id="shine" cx="0.32" cy="0.22" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="6" stdDeviation="5" floodColor="#000" floodOpacity="0.55" />
        </filter>
      </defs>

      <g filter="url(#soft)">
        {/* speech-bubble body */}
        <path
          d="M28 22h64a18 18 0 0 1 18 18v34a18 18 0 0 1-18 18H58l-16 14v-14H28a18 18 0 0 1-18-18V40a18 18 0 0 1 18-18Z"
          fill="url(#bodyGrad)"
        />
        <path
          d="M28 22h64a18 18 0 0 1 18 18v34a18 18 0 0 1-18 18H58l-16 14v-14H28a18 18 0 0 1-18-18V40a18 18 0 0 1 18-18Z"
          fill="url(#shine)"
        />
        {/* </> */}
        <g fill="none" stroke="#1a1d1b" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M42 48 30 59l12 11" />
          <path d="M78 48l12 11-12 11" />
          <path d="M66 42 54 76" />
        </g>
      </g>

      {/* SA tag */}
      <g transform="rotate(-10 92 22)">
        <rect x="70" y="10" width="44" height="24" rx="12" fill="url(#tagGrad)" />
        <rect x="74" y="13" width="30" height="6" rx="3" fill="#fff" opacity="0.35" />
        <text x="92" y="27.5" textAnchor="middle" fontFamily="Onest, sans-serif" fontWeight="700" fontSize="13" fill="#0b1a10">
          SA
        </text>
      </g>
    </svg>
  );
}
