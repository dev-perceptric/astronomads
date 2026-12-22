/** The horizon under the hero: the last light, three dunes, and one traveler with a lantern. */
export default function Dunes({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 1600 360" preserveAspectRatio="xMidYMax slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="dune-far" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a3a62" />
          <stop offset="1" stopColor="#231f42" />
        </linearGradient>
        <linearGradient id="dune-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2b2549" />
          <stop offset="1" stopColor="#13142b" />
        </linearGradient>
        <linearGradient id="dune-near" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#15152f" />
          <stop offset="0.75" stopColor="#111321" />
        </linearGradient>
        <radialGradient id="lantern">
          <stop offset="0" stopColor="#ffd9a6" stopOpacity="0.75" />
          <stop offset="0.35" stopColor="#f0a878" stopOpacity="0.26" />
          <stop offset="1" stopColor="#f0a878" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g className="nm-dune" style={{ ['--sink' as string]: '84px' }}>
      <path d="M0 150C170 96 300 84 452 122C560 150 640 146 760 112C930 62 1080 60 1230 108C1370 152 1480 148 1600 116V360H0Z" fill="url(#dune-far)" />
      <path d="M760 112C930 62 1080 60 1230 108C1130 100 1060 112 990 160C940 194 850 200 800 236C850 180 840 140 760 112Z" fill="#17152f" opacity="0.5" />
      </g>
      <g className="nm-dune" style={{ ['--sink' as string]: '42px' }}>
      <path d="M0 226C130 214 240 176 372 164C520 152 640 210 800 222C980 236 1120 176 1290 172C1420 170 1520 196 1600 214V420H0Z" fill="url(#dune-mid)" />
      <path d="M372 164C520 152 640 210 800 222C660 226 560 226 480 262C420 290 330 300 250 330C330 270 420 220 372 164Z" fill="#0c0d20" opacity="0.6" />
      <path d="M0 226C130 214 240 176 372 164C520 152 640 210 800 222C980 236 1120 176 1290 172C1420 170 1520 196 1600 214" fill="none" stroke="#e6a889" strokeOpacity="0.28" strokeWidth="1.2" />
      {/* The traveler, on the crest of the middle dune: walks along it as you scroll */}
      <g className="nm-traveler">
      <circle cx="1262" cy="150" r="58" fill="url(#lantern)" />
      <g fill="#07080f">
        <path d="M1240 174C1241 160 1243 148 1247 141C1246 134 1249 129 1253 129C1257 129 1260 134 1259 140C1264 149 1266 161 1267 173Z" />
        <path d="M1235 175L1239 133L1240.6 133L1237 175Z" />
        <path d="M1256 144L1267 147L1267 149L1256 149Z" />
      </g>
      <path d="M1266.6 148V151" stroke="#07080f" strokeWidth="1" />
      <rect x="1264.2" y="151" width="5" height="6.5" rx="1.4" fill="#ffdfae" />
      </g>
      </g>
      <path d="M0 300C210 262 420 262 640 292C860 322 1040 318 1240 284C1380 260 1500 262 1600 276V360H0Z" fill="url(#dune-near)" />
    </svg>
  );
}
