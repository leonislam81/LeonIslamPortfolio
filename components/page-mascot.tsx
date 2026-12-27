'use client'

export type MascotKind =
  | 'robot'
  | 'browser'
  | 'bag'
  | 'megaphone'
  | 'sheet'
  | 'puzzle'
  | 'leon'
  | 'box'
  | 'mail'
  | 'calendar'
  | 'rocket'
  | 'shield'

const faces: Record<MascotKind, { bubble: string }> = {
  robot: { bubble: 'Hi! I answer customers 24/7' },
  browser: { bubble: 'Your site, but smarter' },
  bag: { bubble: 'Ready to sell!' },
  megaphone: { bubble: 'Let’s get you customers!' },
  sheet: { bubble: 'Every cell, double-checked' },
  puzzle: { bubble: 'Pick your piece' },
  leon: { bubble: 'Hi, I’m Leon!' },
  box: { bubble: 'Your catalog, handled!' },
  mail: { bubble: 'Send it — I reply fast!' },
  calendar: { bubble: 'Pick a time that suits you' },
  rocket: { bubble: 'Let’s launch your project!' },
  shield: { bubble: 'Your data stays safe' },
}

function Eyes({ x = 100, y = 96 }: { x?: number; y?: number }) {
  return (
    <g className="mascot-eyes">
      <circle cx={x - 18} cy={y} r="7" fill="#0f172a" />
      <circle cx={x + 18} cy={y} r="7" fill="#0f172a" />
      <circle cx={x - 15.5} cy={y - 2.5} r="2.4" fill="#fff" />
      <circle cx={x + 20.5} cy={y - 2.5} r="2.4" fill="#fff" />
    </g>
  )
}

function Smile({ x = 100, y = 112 }: { x?: number; y?: number }) {
  return (
    <path
      d={`M ${x - 14} ${y} Q ${x} ${y + 14} ${x + 14} ${y}`}
      fill="none"
      stroke="#0f172a"
      strokeWidth="5"
      strokeLinecap="round"
    />
  )
}

function Cheeks({ x = 100, y = 110 }: { x?: number; y?: number }) {
  return (
    <g opacity="0.55">
      <ellipse cx={x - 34} cy={y} rx="9" ry="6" fill="#fda4af" />
      <ellipse cx={x + 34} cy={y} rx="9" ry="6" fill="#fda4af" />
    </g>
  )
}

function Character({ kind }: { kind: MascotKind }) {
  switch (kind) {
    case 'robot':
      return (
        <g>
          <line x1="100" y1="34" x2="100" y2="16" stroke="#a78bfa" strokeWidth="6" strokeLinecap="round" />
          <circle cx="100" cy="12" r="8" fill="#22d3ee" className="mascot-pulse" />
          <rect x="34" y="70" width="14" height="34" rx="7" fill="#7c3aed" />
          <rect x="152" y="70" width="14" height="34" rx="7" fill="#7c3aed" />
          <rect x="44" y="34" width="112" height="104" rx="30" fill="#ede9fe" />
          <rect x="44" y="34" width="112" height="104" rx="30" fill="url(#mascot-shade)" />
          <rect x="58" y="52" width="84" height="58" rx="20" fill="#1e1b4b" />
          <circle cx="84" cy="78" r="8" fill="#22d3ee" className="mascot-eyes" />
          <circle cx="116" cy="78" r="8" fill="#22d3ee" className="mascot-eyes" />
          <path d="M 88 96 Q 100 104 112 96" fill="none" stroke="#22d3ee" strokeWidth="4" strokeLinecap="round" />
          <rect x="70" y="142" width="60" height="34" rx="14" fill="#7c3aed" />
          <circle cx="100" cy="159" r="8" fill="#22d3ee" className="mascot-pulse" />
          <path d="M 66 150 Q 40 138 34 116" fill="none" stroke="#a78bfa" strokeWidth="11" strokeLinecap="round" />
          <path d="M 134 150 Q 162 140 166 112" fill="none" stroke="#a78bfa" strokeWidth="11" strokeLinecap="round" className="mascot-wave" />
        </g>
      )
    case 'browser':
      return (
        <g>
          <rect x="26" y="44" width="148" height="118" rx="20" fill="#e0f2fe" transform="rotate(-4 100 103)" opacity="0.55" />
          <rect x="30" y="36" width="140" height="124" rx="20" fill="#f0f9ff" />
          <rect x="30" y="36" width="140" height="124" rx="20" fill="url(#mascot-shade)" />
          <path d="M 30 56 a20 20 0 0 1 20 -20 h100 a20 20 0 0 1 20 20 v10 H 30 Z" fill="#0284c7" />
          <circle cx="48" cy="51" r="5" fill="#fda4af" />
          <circle cx="64" cy="51" r="5" fill="#fde68a" />
          <circle cx="80" cy="51" r="5" fill="#6ee7b7" />
          <rect x="96" y="44" width="60" height="14" rx="7" fill="#e0f2fe" opacity="0.85" />
          <Eyes y={102} />
          <Smile y={118} />
          <Cheeks y={116} />
          <path d="M 128 132 l14 20 l-8 2 l6 12 l-9 4 l-6 -12 l-8 7 Z" fill="#0f172a" className="mascot-cursor" />
        </g>
      )
    case 'bag':
      return (
        <g>
          <path d="M 72 62 a28 28 0 0 1 56 0" fill="none" stroke="#065f46" strokeWidth="10" strokeLinecap="round" />
          <path d="M 46 62 h108 l10 104 a14 14 0 0 1 -14 15 H 50 a14 14 0 0 1 -14 -15 Z" fill="#fdf2f8" />
          <path d="M 46 62 h108 l10 104 a14 14 0 0 1 -14 15 H 50 a14 14 0 0 1 -14 -15 Z" fill="url(#mascot-shade)" />
          <path d="M 46 62 h108 l3 30 H 43 Z" fill="#ec4899" />
          <circle cx="72" cy="77" r="6" fill="#065f46" />
          <circle cx="128" cy="77" r="6" fill="#065f46" />
          <Eyes y={122} />
          <Smile y={138} />
          <Cheeks y={136} />
          <g className="mascot-floaty">
            <rect x="138" y="30" width="46" height="30" rx="9" fill="#10b981" transform="rotate(14 161 45)" />
            <text x="161" y="50" textAnchor="middle" fontSize="15" fontWeight="900" fill="#fff" transform="rotate(14 161 45)">SALE</text>
          </g>
        </g>
      )
    case 'megaphone':
      return (
        <g>
          <path d="M 40 84 L 138 40 a12 12 0 0 1 17 11 v78 a12 12 0 0 1 -17 11 L 40 112 Z" fill="#fef3c7" />
          <path d="M 40 84 L 138 40 a12 12 0 0 1 17 11 v78 a12 12 0 0 1 -17 11 L 40 112 Z" fill="url(#mascot-shade)" />
          <ellipse cx="152" cy="90" rx="10" ry="42" fill="#f59e0b" />
          <rect x="30" y="80" width="22" height="36" rx="9" fill="#e11d48" />
          <path d="M 66 118 l10 44 a10 10 0 0 0 20 -3 l-8 -38 Z" fill="#e11d48" />
          <Eyes x={92} y={86} />
          <Smile x={92} y={102} />
          <Cheeks x={92} y={100} />
          <g stroke="#fbbf24" strokeWidth="6" strokeLinecap="round" fill="none" className="mascot-sound">
            <path d="M 172 62 q14 28 0 56" />
            <path d="M 186 48 q22 42 0 84" opacity="0.6" />
          </g>
        </g>
      )
    case 'sheet':
      return (
        <g>
          <rect x="38" y="26" width="124" height="148" rx="16" fill="#ecfdf5" />
          <rect x="38" y="26" width="124" height="148" rx="16" fill="url(#mascot-shade)" />
          <path d="M 38 42 a16 16 0 0 1 16 -16 h92 a16 16 0 0 1 16 16 v18 H 38 Z" fill="#059669" />
          {[86, 112, 138].map((y) => (
            <line key={y} x1="38" y1={y} x2="162" y2={y} stroke="#a7f3d0" strokeWidth="4" />
          ))}
          {[79, 121].map((x) => (
            <line key={x} x1={x} y1="60" x2={x} y2="174" stroke="#a7f3d0" strokeWidth="4" />
          ))}
          <Eyes y={98} />
          <Smile y={114} />
          <Cheeks y={112} />
          <g className="mascot-stamp">
            <circle cx="140" cy="152" r="21" fill="#10b981" />
            <path d="M 129 152 l8 8 l15 -16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )
    case 'puzzle':
      return (
        <g>
          <path
            d="M 58 44 h34 a16 16 0 1 1 32 0 h34 v34 a16 16 0 1 0 0 32 v34 h-34 a16 16 0 1 0 -32 0 H 58 v-34 a16 16 0 1 1 0 -32 Z"
            fill="#e0e7ff"
          />
          <path
            d="M 58 44 h34 a16 16 0 1 1 32 0 h34 v34 a16 16 0 1 0 0 32 v34 h-34 a16 16 0 1 0 -32 0 H 58 v-34 a16 16 0 1 1 0 -32 Z"
            fill="url(#mascot-shade)"
          />
          <circle cx="108" cy="44" r="7" fill="#6366f1" opacity="0.35" />
          <Eyes x={108} y={96} />
          <Smile x={108} y={112} />
          <Cheeks x={108} y={110} />
        </g>
      )
    case 'box':
      return (
        <g>
          <path d="M 100 30 L 162 62 L 100 94 L 38 62 Z" fill="#fed7aa" />
          <path d="M 38 62 L 100 94 V 168 L 38 136 Z" fill="#fdba74" />
          <path d="M 162 62 L 100 94 V 168 L 162 136 Z" fill="#fb923c" />
          <path d="M 100 30 L 100 94" stroke="#ea580c" strokeWidth="7" />
          <path d="M 69 46 L 131 78" stroke="#ea580c" strokeWidth="7" opacity="0.55" />
          <Eyes x={100} y={122} />
          <Smile x={100} y={138} />
          <Cheeks x={100} y={136} />
          <g className="mascot-floaty">
            <rect x="128" y="18" width="52" height="28" rx="9" fill="#0f172a" transform="rotate(10 154 32)" />
            <text x="154" y="37" textAnchor="middle" fontSize="13" fontWeight="900" fill="#fdba74" transform="rotate(10 154 32)">10 ASIN</text>
          </g>
        </g>
      )
    case 'mail':
      return (
        <g>
          <path d="M 22 150 Q 60 96 118 108" fill="none" stroke="#38bdf8" strokeWidth="5" strokeDasharray="2 12" strokeLinecap="round" className="mascot-sound" />
          <rect x="30" y="58" width="140" height="100" rx="18" fill="#f0f9ff" />
          <rect x="30" y="58" width="140" height="100" rx="18" fill="url(#mascot-shade)" />
          <path d="M 34 66 L 100 118 L 166 66" fill="none" stroke="#0284c7" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
          <Eyes y={126} />
          <Smile y={140} />
          <Cheeks y={138} />
          <g className="mascot-floaty">
            <path d="M 138 22 L 186 40 L 150 66 L 144 48 Z" fill="#facc15" />
            <path d="M 144 48 L 186 40 L 150 66" fill="none" stroke="#ca8a04" strokeWidth="4" strokeLinejoin="round" />
          </g>
          <circle cx="162" cy="62" r="17" fill="#e11d48" />
          <text x="162" y="69" textAnchor="middle" fontSize="17" fontWeight="900" fill="#fff">1</text>
        </g>
      )
    case 'calendar':
      return (
        <g>
          <rect x="56" y="18" width="12" height="30" rx="6" fill="#475569" />
          <rect x="132" y="18" width="12" height="30" rx="6" fill="#475569" />
          <rect x="34" y="34" width="132" height="140" rx="20" fill="#f8fafc" />
          <rect x="34" y="34" width="132" height="140" rx="20" fill="url(#mascot-shade)" />
          <path d="M 34 54 a20 20 0 0 1 20 -20 h92 a20 20 0 0 1 20 20 v22 H 34 Z" fill="#6366f1" />
          <Eyes y={112} />
          <Smile y={128} />
          <Cheeks y={126} />
          {[58, 82, 106, 130].map((x) => (
            <circle key={x} cx={x} cy="152" r="6" fill="#c7d2fe" />
          ))}
          <g className="mascot-stamp">
            <circle cx="146" cy="146" r="22" fill="#22c55e" />
            <path d="M 135 146 l8 8 l15 -16" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </g>
      )
    case 'rocket':
      return (
        <g>
          <path d="M 100 14 q44 34 44 92 l-16 34 H 72 L 56 106 q0 -58 44 -92 Z" fill="#f8fafc" />
          <path d="M 100 14 q44 34 44 92 l-16 34 H 72 L 56 106 q0 -58 44 -92 Z" fill="url(#mascot-shade)" />
          <path d="M 100 14 q20 15 32 40 H 68 q12 -25 32 -40 Z" fill="#e11d48" />
          <circle cx="100" cy="84" r="24" fill="#bae6fd" />
          <circle cx="100" cy="84" r="24" fill="none" stroke="#0369a1" strokeWidth="6" />
          <Eyes y={80} />
          <Smile y={94} />
          <path d="M 60 104 q-30 16 -34 48 l34 -12 Z" fill="#e11d48" />
          <path d="M 140 104 q30 16 34 48 l-34 -12 Z" fill="#e11d48" />
          <g className="mascot-pulse">
            <path d="M 82 142 q18 34 36 0 q-4 30 -18 44 q-14 -14 -18 -44 Z" fill="#f59e0b" />
            <path d="M 90 144 q10 20 20 0 q-3 16 -10 24 q-7 -8 -10 -24 Z" fill="#fde68a" />
          </g>
        </g>
      )
    case 'shield':
      return (
        <g>
          <path d="M 100 16 l58 20 v52 q0 58 -58 88 q-58 -30 -58 -88 V 36 Z" fill="#dbeafe" />
          <path d="M 100 16 l58 20 v52 q0 58 -58 88 q-58 -30 -58 -88 V 36 Z" fill="url(#mascot-shade)" />
          <path d="M 100 30 l44 15 v43 q0 44 -44 68 q-44 -24 -44 -68 V 45 Z" fill="#2563eb" opacity="0.16" />
          <Eyes y={92} />
          <Smile y={108} />
          <Cheeks y={106} />
          <g className="mascot-stamp">
            <circle cx="140" cy="140" r="21" fill="#059669" />
            <rect x="131" y="138" width="18" height="14" rx="3" fill="#fff" />
            <path d="M 134 138 v-5 a6 6 0 0 1 12 0 v5" fill="none" stroke="#fff" strokeWidth="4" />
          </g>
        </g>
      )
    case 'leon':
    default:
      return (
        <g>
          <circle cx="100" cy="86" r="52" fill="#fde68a" />
          <path d="M 48 82 a52 52 0 0 1 104 0 l0 -14 a52 40 0 0 0 -104 0 Z" fill="#1e293b" />
          <Eyes y={92} />
          <Smile y={108} />
          <Cheeks y={106} />
          <path d="M 52 190 q6 -52 48 -52 q42 0 48 52 Z" fill="#4f46e5" />
          <path d="M 88 140 h24 l-12 26 Z" fill="#f8fafc" />
          <path d="M 100 148 l-6 10 l6 26 l6 -26 Z" fill="#14b8a6" />
          <path d="M 146 158 q26 -6 30 -34" fill="none" stroke="#fde68a" strokeWidth="13" strokeLinecap="round" className="mascot-wave" />
        </g>
      )
  }
}

export function PageMascot({ kind }: { kind: MascotKind }) {
  return (
    <div className="relative mx-auto w-full max-w-[320px]">
      <style>{`
        @keyframes mascot-bob { 0%,100% { transform: translateY(0) rotate(-1.2deg); } 50% { transform: translateY(-14px) rotate(1.2deg); } }
        @keyframes mascot-blink { 0%, 92%, 100% { transform: scaleY(1); } 95% { transform: scaleY(0.12); } }
        @keyframes mascot-wave { 0%,100% { transform: rotate(0deg); } 50% { transform: rotate(-14deg); } }
        @keyframes mascot-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.35; } }
        @keyframes mascot-floaty { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-8px); } }
        @keyframes mascot-shadow { 0%,100% { transform: scaleX(1); opacity: .35; } 50% { transform: scaleX(.78); opacity: .2; } }
        .mascot-bob { animation: mascot-bob 3.6s ease-in-out infinite; transform-origin: 50% 60%; }
        .mascot-eyes { animation: mascot-blink 4.4s ease-in-out infinite; transform-origin: center; transform-box: fill-box; }
        .mascot-wave { animation: mascot-wave 1.8s ease-in-out infinite; transform-origin: bottom left; transform-box: fill-box; }
        .mascot-pulse { animation: mascot-pulse 1.6s ease-in-out infinite; }
        .mascot-floaty, .mascot-cursor, .mascot-stamp, .mascot-sound { animation: mascot-floaty 2.6s ease-in-out infinite; }
        .mascot-shadow { animation: mascot-shadow 3.6s ease-in-out infinite; transform-origin: center; }
        @media (prefers-reduced-motion: reduce) {
          .mascot-bob, .mascot-eyes, .mascot-wave, .mascot-pulse, .mascot-floaty, .mascot-cursor, .mascot-stamp, .mascot-sound, .mascot-shadow { animation: none !important; }
        }
      `}</style>
      <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2 rotate-[-2deg] rounded-2xl bg-white px-4 py-2 text-center text-sm font-black whitespace-nowrap text-slate-900 shadow-xl">
        {faces[kind].bubble}
        <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 bg-white" />
      </div>
      <svg viewBox="0 0 200 200" className="mascot-bob mt-10 w-full drop-shadow-[0_24px_32px_rgba(0,0,0,0.45)]" role="img" aria-label={`${kind} mascot`}>
        <defs>
          <linearGradient id="mascot-shade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#0f172a" stopOpacity="0.18" />
          </linearGradient>
        </defs>
        <Character kind={kind} />
      </svg>
      <div className="mascot-shadow mx-auto -mt-3 h-5 w-40 rounded-full bg-black blur-md" />
    </div>
  )
}
