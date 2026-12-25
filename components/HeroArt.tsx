export function HeroArt() {
  return (
    <svg
      className="hero-svg"
      viewBox="0 0 560 620"
      role="img"
      aria-labelledby="hero-art-title"
      preserveAspectRatio="xMidYMid slice"
    >
      <title id="hero-art-title">
        Ilustrasi perahu kertas berlayar di laut biru di bawah langit cerah
      </title>
      <defs>
        <linearGradient id="hero-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b9e1f4" />
          <stop offset="0.55" stopColor="#dcf1fb" />
          <stop offset="1" stopColor="#f2fafd" />
        </linearGradient>
        <linearGradient id="hero-sea-back" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#93cfe9" />
          <stop offset="1" stopColor="#5cb1d6" />
        </linearGradient>
        <linearGradient id="hero-sea-mid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f9cc7" />
          <stop offset="1" stopColor="#1f7eab" />
        </linearGradient>
        <linearGradient id="hero-sea-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0c6d98" />
          <stop offset="1" stopColor="#064a6b" />
        </linearGradient>
        <radialGradient id="hero-sun-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe3ae" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffe3ae" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-boat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#dcebf3" />
        </linearGradient>
      </defs>

      <rect width="560" height="620" fill="url(#hero-sky)" />

      {/* Sun */}
      <circle
        className="hero-sun-halo"
        cx="404"
        cy="156"
        r="132"
        fill="url(#hero-sun-glow)"
      />
      <circle cx="404" cy="156" r="62" fill="#f5c276" />

      {/* Clouds */}
      <g fill="#ffffff" className="hero-clouds">
        <rect x="92" y="174" width="118" height="20" rx="10" opacity="0.82" />
        <rect x="120" y="156" width="70" height="20" rx="10" opacity="0.82" />
        <rect x="326" y="90" width="86" height="16" rx="8" opacity="0.72" />
        <rect x="348" y="77" width="44" height="16" rx="8" opacity="0.72" />
      </g>

      {/* Birds */}
      <g
        className="hero-birds"
        fill="none"
        stroke="#2b6f8f"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
      >
        <path d="M118 264c9-8 15-8 22 0 7-8 13-8 22 0" />
        <path d="M330 238c7-6 12-6 18 0 6-6 11-6 18 0" />
      </g>

      {/* Sea */}
      <g className="hero-sea-layers">
        <path
          className="hero-wave hero-wave-back"
          d="M-20 362 C 86 330, 168 394, 260 362 S 434 330, 580 366 V640 H-20 Z"
          fill="url(#hero-sea-back)"
        />
        <path
          className="hero-wave hero-wave-mid"
          d="M-20 406 C 78 374, 170 434, 272 404 S 452 374, 580 410 V640 H-20 Z"
          fill="url(#hero-sea-mid)"
        />
        <path
          className="hero-wave hero-wave-front"
          d="M-20 464 C 98 432, 190 494, 302 460 S 474 430, 580 466 V640 H-20 Z"
          fill="url(#hero-sea-front)"
        />
        <path
          className="hero-wave hero-wave-deep"
          d="M-20 534 C 116 502, 232 556, 344 526 S 494 502, 580 532 V640 H-20 Z"
          fill="#052f47"
        />
      </g>

      {/* Moving surface ripples */}
      <g
        className="hero-ripples"
        fill="none"
        stroke="#c5e8f6"
        strokeWidth="2.5"
        strokeLinecap="round"
      >
        <path d="M34 386h28" />
        <path d="M84 397h16" />
        <path d="M438 387h36" />
        <path d="M466 416h22" />
        <path d="M28 451h34" />
        <path d="M420 456h20" />
        <path d="M82 501h25" />
        <path d="M450 510h30" />
        <path d="M45 552h38" />
        <path d="M374 548h27" />
      </g>

      {/* Sun reflection */}
      <g
        className="hero-glints"
        stroke="#ffe2b0"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.75"
      >
        <line x1="378" y1="398" x2="432" y2="398" />
        <line x1="390" y1="421" x2="420" y2="421" />
        <line x1="401" y1="442" x2="409" y2="442" />
      </g>

      {/* Dotted wake */}
      <path
        className="hero-wake"
        d="M42 522 C 92 506 132 522 190 506"
        fill="none"
        stroke="#bfe3f5"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1 16"
        opacity="0.75"
      />

      {/* Boat and shadow descend together during the dive */}
      <g className="hero-vessel-dive">
        <ellipse
          className="hero-boat-shadow"
          cx="270"
          cy="478"
          rx="94"
          ry="12"
          fill="#04344c"
        />

        {/* Paper boat */}
        <g className="hero-boat">
          {/* Sails */}
          <path d="M270 320 L270 438 L206 438 Z" fill="#ffffff" />
          <path d="M270 338 L270 438 L238 438 Z" fill="#dcebf3" />
          <path d="M280 352 L280 438 L332 438 Z" fill="#f7fbfd" />
          <path d="M280 374 L280 438 L306 438 Z" fill="#d2e5ef" />

          {/* Pennant */}
          <path
            className="hero-pennant"
            d="M270 322 L270 296 L298 304 Z"
            fill="#f0ad55"
          />

          {/* Hull */}
          <path
            d="M166 438 L374 438 L326 486 Q270 498 214 486 Z"
            fill="url(#hero-boat)"
          />
          <path d="M166 438 L270 438 L248 488 Q230 486 214 486 Z" fill="#eef6fa" />
          <path
            d="M270 438 L270 492"
            stroke="#b9d4e2"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path d="M290 438 L374 438 L352 466 Z" fill="#e8f2f8" />
        </g>
      </g>
    </svg>
  );
}
