import type { CoverVariant } from "@/projects.config";

type ProjectCoverProps = {
  variant: CoverVariant;
  className?: string;
  /** Awalan unik untuk id gradien/clip agar beberapa sampul tidak bentrok. */
  idPrefix?: string;
};

type SvgId = (name: string) => string;

/**
 * Sampul ilustrasi bawaan untuk tiap proyek. Dipakai sampai thumbnail asli
 * ditambahkan di public/projects/<nama-repo>.<ekstensi>.
 * Semua ilustrasi dekoratif (aria-hidden) karena judul proyek ada di dekatnya.
 */
export function ProjectCover({
  variant,
  className,
  idPrefix = "cover",
}: ProjectCoverProps) {
  const uid: SvgId = (name) => `${idPrefix}-${name}`;

  return (
    <svg
      className={
        className
          ? `cover-art cover-art-${variant} ${className}`
          : `cover-art cover-art-${variant}`
      }
      viewBox="0 0 640 480"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {variant === "dashboard" && <DashboardCover uid={uid} />}
      {variant === "wallet" && <WalletCover uid={uid} />}
      {variant === "store" && <StoreCover uid={uid} />}
      {variant === "game" && <GameCover />}
      {variant === "wheel" && <WheelCover />}
      {variant === "balance" && <BalanceCover uid={uid} />}
      {variant === "cashier" && <CashierCover uid={uid} />}
    </svg>
  );
}

function DashboardCover({ uid }: { uid: SvgId }) {
  const clipId = uid("dashboard-clip");
  const menu = [
    "Ringkasan",
    "Katalog",
    "Produk",
    "Dapur",
    "Voucher",
    "Analitik",
    "JOIN",
  ];
  const kpis = [
    { label: "Omzet", bar: 56, sub: 34 },
    { label: "Pesanan", bar: 44, sub: 28 },
    { label: "Voucher", bar: 48, sub: 30 },
  ];
  const bars = [
    { x: 224, h: 46, fill: "#742835" },
    { x: 258, h: 82, fill: "#b25e24" },
    { x: 292, h: 38, fill: "#742835" },
    { x: 326, h: 66, fill: "#b25e24" },
    { x: 360, h: 94, fill: "#742835" },
  ];

  return (
    <>
      <defs>
        <clipPath id={clipId}>
          <rect x="70" y="78" width="500" height="324" rx="20" />
        </clipPath>
      </defs>

      <rect width="640" height="480" fill="#efe4da" />
      <circle cx="596" cy="40" r="126" fill="#f9f1e9" />
      <circle cx="34" cy="452" r="98" fill="#e7d6c7" />

      <rect x="78" y="90" width="500" height="324" rx="22" fill="#3b1a21" opacity="0.15" />
      <rect x="70" y="78" width="500" height="324" rx="20" fill="#fffbf7" />

      <g className="cover-dashboard-screen" clipPath={`url(#${clipId})`}>
        {/* Sidebar */}
        <rect x="70" y="78" width="112" height="324" fill="#742835" />
        <circle cx="94" cy="108" r="12" fill="#f3c98f" />
        <rect x="112" y="101" width="44" height="6" rx="3" fill="#fbeada" opacity="0.9" />
        <rect x="112" y="112" width="28" height="4" rx="2" fill="#fbeada" opacity="0.5" />
        {menu.map((label, index) => (
          <g key={label}>
            {index === 0 && (
              <rect
                x="82"
                y="140"
                width="88"
                height="22"
                rx="7"
                fill="#ffffff"
                opacity="0.16"
              />
            )}
            <text
              x="94"
              y={155 + index * 28}
              fontSize="10"
              fontWeight={index === 0 ? 700 : 500}
              fill={index === 0 ? "#ffffff" : "#f3d9cd"}
            >
              {label}
            </text>
          </g>
        ))}

        {/* Top bar */}
        <text x="200" y="103" fontSize="14" fontWeight="700" fill="#3b1a21">
          Ringkasan
        </text>
        <rect x="506" y="88" width="48" height="18" rx="9" fill="#f6e7dc" />
        <text
          x="530"
          y="100"
          textAnchor="middle"
          fontSize="8"
          fontWeight="600"
          fill="#742835"
        >
          Admin
        </text>
        <line x1="182" y1="118" x2="570" y2="118" stroke="#f1e6dc" />

        {/* KPI tiles */}
        {kpis.map((kpi, index) => {
          const x = 200 + index * 122;
          return (
            <g key={kpi.label} className="cover-dashboard-kpi">
              <rect
                x={x}
                y="134"
                width="108"
                height="64"
                rx="12"
                fill="#ffffff"
                stroke="#f2e6dc"
              />
              <text x={x + 12} y="154" fontSize="8" fill="#9a7d73">
                {kpi.label}
              </text>
              <rect x={x + 12} y="164" width={kpi.bar} height="8" rx="4" fill="#742835" />
              <rect
                x={x + 12}
                y="179"
                width={kpi.sub}
                height="5"
                rx="2.5"
                fill="#ead8cd"
              />
            </g>
          );
        })}

        {/* Bar chart */}
        <rect
          x="200"
          y="214"
          width="222"
          height="160"
          rx="14"
          fill="#ffffff"
          stroke="#f2e6dc"
        />
        <text x="214" y="234" fontSize="9" fill="#9a7d73">
          Omzet per kategori
        </text>
        <g stroke="#f6ede5">
          <line x1="214" y1="262" x2="408" y2="262" />
          <line x1="214" y1="294" x2="408" y2="294" />
          <line x1="214" y1="326" x2="408" y2="326" />
        </g>
        <g className="cover-dashboard-bars">
          {bars.map((bar) => (
            <rect
              key={bar.x}
              x={bar.x}
              y={350 - bar.h}
              width="22"
              height={bar.h}
              rx="5"
              fill={bar.fill}
            />
          ))}
        </g>
        <line x1="214" y1="350" x2="408" y2="350" stroke="#e9d9cd" />

        {/* Recent orders */}
        <rect
          x="436"
          y="214"
          width="116"
          height="160"
          rx="14"
          fill="#ffffff"
          stroke="#f2e6dc"
        />
        <text x="448" y="234" fontSize="9" fill="#9a7d73">
          Pesanan
        </text>
        {[0, 1, 2, 3, 4].map((row) => {
          const y = 252 + row * 23;
          return (
            <g key={row} className="cover-dashboard-order">
              <circle cx="455" cy={y + 6} r="5" fill="#f6e7dc" />
              <rect x="467" y={y} width="54" height="5" rx="2.5" fill="#e6d5ca" />
              <rect x="467" y={y + 10} width="32" height="4" rx="2" fill="#f0e4db" />
              <circle cx="536" cy={y + 6} r="3" fill="#b25e24" />
            </g>
          );
        })}
      </g>
    </>
  );
}

function WalletCover({ uid }: { uid: SvgId }) {
  const bgId = uid("wallet-bg");
  const cardId = uid("wallet-card");
  const rows = [
    { y: 316, width: 58, sub: 34, fill: "#0b6a94" },
    { y: 340, width: 46, sub: 42, fill: "#0b6a94" },
    { y: 364, width: 64, sub: 28, fill: "#d99a4a" },
  ];

  return (
    <>
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9d8ee" />
          <stop offset="1" stopColor="#e4f4fb" />
        </linearGradient>
        <linearGradient id={cardId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c6e99" />
          <stop offset="1" stopColor="#1390bf" />
        </linearGradient>
      </defs>

      <rect width="640" height="480" fill={`url(#${bgId})`} />
      <circle cx="104" cy="84" r="122" fill="#ffffff" opacity="0.3" />
      <circle cx="568" cy="420" r="140" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
      <circle cx="568" cy="420" r="104" fill="none" stroke="#ffffff" strokeWidth="2" opacity="0.32" />

      {/* Floating cards */}
      <g className="cover-wallet-send">
      <rect x="60" y="306" width="126" height="62" rx="16" fill="#0b2433" opacity="0.08" />
      <rect x="54" y="298" width="126" height="62" rx="16" fill="#ffffff" opacity="0.95" />
      <circle cx="80" cy="329" r="14" fill="#0b6a94" />
      <path
        d="M80 335V323M75 328l5-5 5 5"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="102" y="326" fontSize="8.5" fontWeight="600" fill="#0b2433">
        Kirim saldo
      </text>
      <rect x="102" y="334" width="50" height="5" rx="2.5" fill="#d7e5ee" />
      </g>

      <g className="cover-wallet-topup">
      <rect x="462" y="120" width="128" height="62" rx="16" fill="#0b2433" opacity="0.08" />
      <rect x="456" y="112" width="128" height="62" rx="16" fill="#ffffff" opacity="0.95" />
      <circle cx="482" cy="143" r="14" fill="#f0ad55" />
      <path d="M475 143h14M482 136v14" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      <text x="504" y="140" fontSize="8.5" fontWeight="600" fill="#0b2433">
        Top up
      </text>
      <rect x="504" y="148" width="44" height="5" rx="2.5" fill="#d7e5ee" />
      </g>

      {/* Phone */}
      <ellipse className="cover-wallet-shadow" cx="320" cy="446" rx="92" ry="12" fill="#0b2433" opacity="0.18" />
      <g className="cover-wallet-phone">
      <rect x="220" y="62" width="200" height="356" rx="32" fill="#0b2433" />
      <rect x="228" y="70" width="184" height="340" rx="25" fill="#f4fafd" />
      <rect x="292" y="78" width="56" height="12" rx="6" fill="#0b2433" />

      {/* Greeting */}
      <text x="242" y="114" fontSize="12" fontWeight="700" fill="#0b2433">
        Halo!
      </text>
      <circle cx="386" cy="110" r="10" fill="#bfe3f5" />

      {/* Balance card */}
      <g className="cover-wallet-balance">
      <rect x="240" y="130" width="160" height="74" rx="16" fill={`url(#${cardId})`} />
      <text x="254" y="150" fontSize="9" fill="#cfeaf7">
        Saldo
      </text>
      <text x="254" y="174" fontSize="17" fontWeight="700" fill="#ffffff">
        Rp ••••••
      </text>
      <circle cx="378" cy="148" r="9" fill="#ffffff" opacity="0.22" />
      <path d="M374 148h8M378 144v8" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Quick actions */}
      <circle cx="268" cy="232" r="17" fill="#e2f2fa" />
      <path d="M261 232h14M268 225v14" stroke="#0b6a94" strokeWidth="2" strokeLinecap="round" />
      <text x="268" y="260" textAnchor="middle" fontSize="7.5" fill="#456376">
        Top up
      </text>

      <circle cx="320" cy="232" r="17" fill="#e2f2fa" />
      <path
        d="M320 240v-16M314 230l6-6 6 6"
        fill="none"
        stroke="#0b6a94"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="320" y="260" textAnchor="middle" fontSize="7.5" fill="#456376">
        Kirim
      </text>

      <circle cx="372" cy="232" r="17" fill="#e2f2fa" />
      <path
        d="M363 232l2-8h14l2 8M365 232v8h14v-8"
        fill="none"
        stroke="#0b6a94"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text x="372" y="260" textAnchor="middle" fontSize="7.5" fill="#456376">
        Bayar
      </text>

      {/* History */}
      <rect x="240" y="274" width="160" height="112" rx="14" fill="#ffffff" stroke="#e1eef5" />
      <text x="252" y="294" fontSize="8.5" fontWeight="600" fill="#456376">
        Riwayat
      </text>
      {rows.map((row) => (
        <g key={row.y}>
          <circle cx="262" cy={row.y} r="8" fill="#e3f2fa" />
          <rect x="276" y={row.y - 8} width={row.width} height="5" rx="2.5" fill="#d7e5ee" />
          <rect x="276" y={row.y + 1} width={row.sub} height="4" rx="2" fill="#e9f2f7" />
          <rect x="354" y={row.y - 5} width="30" height="6" rx="3" fill={row.fill} />
        </g>
      ))}
      <rect x="296" y="400" width="48" height="4" rx="2" fill="#0b2433" opacity="0.3" />
      </g>
    </>
  );
}

function StoreCover({ uid }: { uid: SvgId }) {
  const bannerId = uid("store-banner");
  const clipId = uid("store-clip");
  const pastryIcons = ["cake", "donut", "croissant", "cupcake"] as const;

  return (
    <>
      <defs>
        <linearGradient id={bannerId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#742835" />
          <stop offset="1" stopColor="#a14552" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="64" y="70" width="512" height="340" rx="22" />
        </clipPath>
      </defs>

      <rect width="640" height="480" fill="#f6ede3" />
      <circle cx="596" cy="54" r="112" fill="#fbf4ec" />
      <circle cx="34" cy="446" r="92" fill="#ecdfd3" />

      <rect x="72" y="82" width="512" height="340" rx="24" fill="#4a2315" opacity="0.14" />
      <rect x="64" y="70" width="512" height="340" rx="22" fill="#fffaf5" />

      <g className="cover-store-screen" clipPath={`url(#${clipId})`}>
        {/* Top bar */}
        <circle cx="92" cy="93" r="11" fill="#742835" />
        <circle cx="92" cy="93" r="4" fill="#f3c98f" />
        <text x="110" y="98" fontSize="13" fontWeight="700" fill="#742835">
          Dapur Manis
        </text>
        <text x="388" y="97" fontSize="8.5" fill="#7d6059">
          Katalog
        </text>
        <text x="436" y="97" fontSize="8.5" fill="#7d6059">
          Tentang
        </text>
        <text x="484" y="97" fontSize="8.5" fill="#7d6059">
          Kontak
        </text>
        <rect x="524" y="84" width="30" height="18" rx="9" fill="#742835" />
        <path
          d="M533 98v-7a5 5 0 0 1 10 0v7"
          fill="none"
          stroke="#f7dfb3"
          strokeWidth="1.6"
        />
        <line x1="64" y1="116" x2="576" y2="116" stroke="#f0e3d8" />

        {/* Hero banner */}
        <rect x="88" y="132" width="250" height="144" rx="16" fill={`url(#${bannerId})`} />
        <circle cx="296" cy="222" r="52" fill="#ffffff" opacity="0.09" />
        <text x="106" y="170" fontSize="19" fontWeight="700" fill="#fdf4ea">
          Kue &amp; pastry,
        </text>
        <text x="106" y="193" fontSize="19" fontWeight="700" fill="#fdf4ea">
          dibuat hangat
        </text>
        <rect x="106" y="212" width="96" height="24" rx="12" fill="#f5d9a8" />
        <text
          x="154"
          y="228"
          textAnchor="middle"
          fontSize="9"
          fontWeight="700"
          fill="#5a1f2a"
        >
          Lihat menu
        </text>

        {/* Cupcake */}
        <g className="cover-store-cupcake">
        <circle cx="298" cy="218" r="16" fill="#fbe9dc" />
        <circle cx="286" cy="224" r="11" fill="#fbe9dc" />
        <circle cx="310" cy="224" r="11" fill="#fbe9dc" />
        <circle cx="298" cy="201" r="6" fill="#f0ad55" />
        <path d="M278 228 H318 L310 258 Q298 264 286 258 Z" fill="#f3c98f" />
        <path
          d="M288 232 L293 258 M298 232 V260 M308 232 L303 258"
          stroke="#d99f5f"
          strokeWidth="2"
          strokeLinecap="round"
        />
        </g>

        {/* Product cards */}
        {pastryIcons.map((icon, index) => {
          const x = 88 + index * 116;
          const cx = x + 52;
          const tint = ["#fbeedf", "#f9e3e3", "#fdf3e6", "#f6e7da"][index];
          return (
            <g key={icon} className="cover-store-product">
              <rect
                x={x}
                y="292"
                width="104"
                height="92"
                rx="12"
                fill="#ffffff"
                stroke="#f1e4d9"
              />
              <circle cx={cx} cy="318" r="15" fill={tint} />
              {icon === "cake" && (
                <>
                  <rect x={cx - 8} y="314" width="16" height="13" rx="2" fill="#b25e24" />
                  <rect x={cx - 8} y="318" width="16" height="3" fill="#fbeedf" />
                  <circle cx={cx} cy="311" r="3" fill="#c96a5a" />
                </>
              )}
              {icon === "donut" && (
                <>
                  <circle cx={cx} cy="318" r="9" fill="#d99a5f" />
                  <circle cx={cx} cy="318" r="3.2" fill="#fbeedf" />
                </>
              )}
              {icon === "croissant" && (
                <path
                  d={`M${cx - 9} 322 Q${cx} 308 ${cx + 9} 322 M${cx - 3} 317 Q${cx} 313 ${cx + 3} 317`}
                  fill="none"
                  stroke="#b25e24"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              )}
              {icon === "cupcake" && (
                <>
                  <circle cx={cx} cy="315" r="7" fill="#e7a55f" />
                  <path
                    d={`M${cx - 7} 320 H${cx + 7} L${cx + 5} 327 H${cx - 5} Z`}
                    fill="#b25e24"
                  />
                </>
              )}
              <rect x={x + 25} y="344" width="54" height="5" rx="2.5" fill="#e4d2c4" />
              <rect x={x + 25} y="355" width="32" height="5" rx="2.5" fill="#b25e24" />
            </g>
          );
        })}
      </g>
    </>
  );
}

function GameCover() {
  const plantRows = [350, 374, 398];
  const plantCols = [324, 352, 380, 408, 436, 464, 492, 514];

  return (
    <g className="cover-game-world" shapeRendering="crispEdges">
      <rect width="640" height="480" fill="#a9dbf0" />

      {/* Sun */}
      <g className="cover-game-sun">
        <rect x="428" y="62" width="96" height="96" fill="#f7d27c" opacity="0.42" />
        <rect x="448" y="80" width="56" height="56" fill="#f4c464" />
      </g>

      {/* Clouds */}
      <g className="cover-game-clouds" fill="#ffffff" opacity="0.92">
        <rect x="84" y="96" width="112" height="16" />
        <rect x="100" y="80" width="64" height="16" />
        <rect x="68" y="112" width="64" height="16" />
        <rect x="288" y="82" width="80" height="12" />
        <rect x="304" y="70" width="48" height="12" />
      </g>

      {/* Hills */}
      <path
        d="M0 280 H48 V264 H112 V248 H176 V240 H240 V248 H304 V256 H368 V248 H432 V240 H496 V248 H560 V256 H640 V336 H0 Z"
        fill="#84c4a6"
      />
      <path
        d="M0 304 H80 V288 H160 V280 H240 V288 H320 V296 H400 V288 H480 V280 H560 V288 H640 V352 H0 Z"
        fill="#6db38f"
      />

      {/* Ground */}
      <rect y="336" width="640" height="144" fill="#5ca57d" />
      <rect y="352" width="640" height="8" fill="#529873" />

      {/* Tree */}
      <g className="cover-game-tree">
      <rect x="552" y="264" width="16" height="86" fill="#7a4a33" />
      <rect x="520" y="208" width="72" height="40" fill="#3f8a63" />
      <rect x="528" y="184" width="56" height="32" fill="#47956d" />
      <rect x="504" y="232" width="104" height="32" fill="#3a8260" />
      <rect x="536" y="192" width="24" height="16" fill="#57a67c" />
      </g>

      {/* Farmhouse */}
      <rect x="96" y="240" width="104" height="76" fill="#f3e2c8" />
      <rect x="96" y="240" width="104" height="8" fill="#e3cfb2" />
      <rect x="80" y="224" width="136" height="16" fill="#b54a3f" />
      <rect x="96" y="208" width="104" height="16" fill="#b54a3f" />
      <rect x="120" y="192" width="56" height="16" fill="#b54a3f" />
      <rect x="152" y="276" width="24" height="40" fill="#7a4a33" />
      <rect x="164" y="304" width="6" height="6" fill="#f4c464" />
      <rect x="112" y="260" width="16" height="16" fill="#f4c464" />
      <rect x="180" y="260" width="16" height="16" fill="#f4c464" />
      <rect x="119" y="260" width="2" height="16" fill="#b54a3f" />
      <rect x="187" y="260" width="2" height="16" fill="#b54a3f" />

      {/* Fence */}
      <g fill="#c9a27a">
        <rect x="24" y="340" width="8" height="40" />
        <rect x="48" y="340" width="8" height="40" />
        <rect x="72" y="340" width="8" height="40" />
        <rect x="16" y="352" width="72" height="6" />
        <rect x="16" y="368" width="72" height="6" />
      </g>

      {/* Field */}
      <rect x="304" y="336" width="232" height="90" fill="#9a6a47" />
      <g fill="#845838">
        <rect x="312" y="348" width="216" height="8" />
        <rect x="312" y="372" width="216" height="8" />
        <rect x="312" y="396" width="216" height="8" />
      </g>
      <g className="cover-game-crops">
        {plantRows.flatMap((rowY) =>
          plantCols.map((colX) => (
            <g key={`${rowY}-${colX}`}>
              <rect x={colX} y={rowY - 10} width="4" height="10" fill="#2f7355" />
              <rect x={colX - 4} y={rowY - 12} width="6" height="5" fill="#57a67c" />
              <rect x={colX + 3} y={rowY - 8} width="6" height="5" fill="#57a67c" />
            </g>
          )),
        )}
      </g>

      {/* Hotbar HUD */}
      <rect x="226" y="382" width="188" height="36" rx="8" fill="#0b2433" opacity="0.84" />
      {[0, 1, 2, 3, 4].map((slot) => {
        const x = 235 + slot * 35;
        return (
          <g key={slot}>
            <rect
              x={x}
              y="389"
              width="30"
              height="22"
              rx="4"
              fill="#f8f3e8"
              opacity={slot === 0 ? 1 : 0.82}
              stroke={slot === 0 ? "#f4c464" : "none"}
              strokeWidth="2"
            />
            {slot === 0 && (
              <>
                <rect x={x + 7} y="399" width="13" height="3" fill="#9a6a47" />
                <rect x={x + 17} y="393" width="3" height="13" fill="#7a4a33" />
              </>
            )}
            {slot === 1 && (
              <>
                <rect x={x + 12} y="396" width="5" height="9" fill="#3f8a63" />
                <rect x={x + 9} y="394" width="6" height="4" fill="#57a67c" />
              </>
            )}
            {slot === 2 && <rect x={x + 9} y="396" width="12" height="9" fill="#4aa9d2" />}
            {slot === 3 && <rect x={x + 10} y="395" width="10" height="10" fill="#f0ad55" />}
            {slot === 4 && <rect x={x + 9} y="395" width="12" height="10" fill="#e9dcc8" />}
          </g>
        );
      })}
    </g>
  );
}

function WheelCover() {
  const wedges = [
    { d: "M320 238 L320 98 A140 140 0 0 1 418.99 139.01 Z", fill: "#0b6a94" },
    { d: "M320 238 L418.99 139.01 A140 140 0 0 1 460 238 Z", fill: "#bfe3f5" },
    { d: "M320 238 L460 238 A140 140 0 0 1 418.99 336.99 Z", fill: "#f0ad55" },
    { d: "M320 238 L418.99 336.99 A140 140 0 0 1 320 378 Z", fill: "#ffffff" },
    { d: "M320 238 L320 378 A140 140 0 0 1 221.01 336.99 Z", fill: "#0f7fae" },
    { d: "M320 238 L221.01 336.99 A140 140 0 0 1 180 238 Z", fill: "#9bd2eb" },
    { d: "M320 238 L180 238 A140 140 0 0 1 221.01 139.01 Z", fill: "#e6a74b" },
    { d: "M320 238 L221.01 139.01 A140 140 0 0 1 320 98 Z", fill: "#f4fafd" },
  ];

  return (
    <>
      <rect width="640" height="480" fill="#e6f3fa" />
      <circle cx="92" cy="404" r="122" fill="#d3ebf7" opacity="0.75" />
      <circle cx="560" cy="86" r="98" fill="#d3ebf7" opacity="0.75" />

      {/* Confetti */}
      <rect x="72" y="70" width="10" height="10" rx="2" fill="#f0ad55" transform="rotate(18 77 75)" />
      <rect x="560" y="404" width="10" height="10" rx="2" fill="#0b6a94" transform="rotate(-22 565 409)" />
      <circle cx="146" cy="256" r="5" fill="#9bd2eb" />
      <circle cx="500" cy="282" r="5" fill="#f0ad55" />
      <circle cx="594" cy="250" r="4" fill="#bfe3f5" />
      <circle cx="40" cy="188" r="4" fill="#0f7fae" opacity="0.5" />

      {/* Wheel */}
      <circle cx="320" cy="246" r="150" fill="#0b2433" opacity="0.1" />
      <g className="cover-wheel-segments">
        {wedges.map((wedge, index) => (
          <path
            key={index}
            d={wedge.d}
            fill={wedge.fill}
            stroke="#ffffff"
            strokeWidth="2"
          />
        ))}
      </g>
      <circle cx="320" cy="238" r="146" fill="none" stroke="#ffffff" strokeWidth="8" />
      <circle cx="320" cy="238" r="36" fill="#ffffff" stroke="#d7ebf5" strokeWidth="5" />
      <circle cx="320" cy="238" r="11" fill="#0b2433" />
      <circle cx="320" cy="238" r="4" fill="#f0ad55" />

      {/* Pointer */}
      <g className="cover-wheel-pointer">
        <path d="M320 68 L342 104 L298 104 Z" fill="#0b2433" />
        <circle cx="320" cy="76" r="4" fill="#f0ad55" />
      </g>

      {/* Name chips */}
      <g className="cover-wheel-chip cover-wheel-chip-one">
        <rect x="36" y="120" width="112" height="38" rx="12" fill="#0b2433" opacity="0.08" />
        <rect x="32" y="114" width="112" height="38" rx="12" fill="#ffffff" />
        <circle cx="51" cy="133" r="8" fill="#0f7fae" />
        <rect x="65" y="128" width="54" height="6" rx="3" fill="#d7e5ee" />
        <rect x="65" y="139" width="34" height="5" rx="2.5" fill="#e9f2f7" />
      </g>
      <g className="cover-wheel-chip cover-wheel-chip-two">
        <rect x="44" y="344" width="102" height="34" rx="11" fill="#0b2433" opacity="0.08" />
        <rect x="40" y="338" width="102" height="34" rx="11" fill="#ffffff" />
        <circle cx="58" cy="355" r="7" fill="#f0ad55" />
        <rect x="72" y="351" width="48" height="5" rx="2.5" fill="#d7e5ee" />
        <rect x="72" y="361" width="28" height="4" rx="2" fill="#e9f2f7" />
      </g>
      <g className="cover-wheel-chip cover-wheel-chip-three">
        <rect x="504" y="156" width="112" height="38" rx="12" fill="#0b2433" opacity="0.08" />
        <rect x="500" y="150" width="112" height="38" rx="12" fill="#ffffff" />
        <circle cx="519" cy="169" r="8" fill="#f0ad55" />
        <rect x="533" y="164" width="54" height="6" rx="3" fill="#d7e5ee" />
        <rect x="533" y="175" width="34" height="5" rx="2.5" fill="#e9f2f7" />
      </g>
      <g className="cover-wheel-chip cover-wheel-chip-four">
        <rect x="504" y="354" width="96" height="34" rx="11" fill="#0b2433" opacity="0.08" />
        <rect x="500" y="348" width="96" height="34" rx="11" fill="#ffffff" />
        <circle cx="518" cy="365" r="7" fill="#0b6a94" />
        <rect x="532" y="361" width="44" height="5" rx="2.5" fill="#d7e5ee" />
        <rect x="532" y="371" width="26" height="4" rx="2" fill="#e9f2f7" />
      </g>
    </>
  );
}

function BalanceCover({ uid }: { uid: SvgId }) {
  const bgId = uid("balance-bg");
  const gaugeId = uid("balance-gauge");
  return (
    <>
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cfeaf7" />
          <stop offset="1" stopColor="#eef8fd" />
        </linearGradient>
        <linearGradient id={gaugeId} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0b6a94" />
          <stop offset="1" stopColor="#53b0d6" />
        </linearGradient>
      </defs>

      <rect width="640" height="480" fill={`url(#${bgId})`} />
      <circle cx="86" cy="392" r="132" fill="#ffffff" opacity="0.38" />
      <circle cx="566" cy="86" r="104" fill="#ffffff" opacity="0.38" />

      <rect x="178" y="74" width="300" height="356" rx="30" fill="#0b2433" opacity="0.1" />
      <rect x="170" y="62" width="300" height="356" rx="30" fill="#ffffff" />

      <text x="192" y="100" fontSize="12" fontWeight="700" fill="#0b2433">
        Berat badan ideal
      </text>

      {/* Gender toggle */}
      <rect x="382" y="82" width="66" height="26" rx="13" fill="#e6f2fa" />
      <rect x="384" y="84" width="32" height="22" rx="11" fill="#0b6a94" />
      <text x="400" y="99" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ffffff">
        L
      </text>
      <text x="432" y="99" textAnchor="middle" fontSize="9" fontWeight="600" fill="#4d6b7d">
        P
      </text>

      {/* Gauge */}
      <path
        d="M242 214 A78 78 0 0 1 398 214"
        fill="none"
        stroke="#e4f0f7"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <path
        d="M242 214 A78 78 0 0 1 380 164"
        fill="none"
        stroke={`url(#${gaugeId})`}
        strokeWidth="16"
        strokeLinecap="round"
      />
      <g className="cover-balance-needle">
        <line x1="320" y1="214" x2="355" y2="173" stroke="#0b2433" strokeWidth="4" strokeLinecap="round" />
        <circle cx="320" cy="214" r="8" fill="#0b2433" />
        <circle cx="320" cy="214" r="3" fill="#f0ad55" />
      </g>
      <text x="320" y="256" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0b2433">
        Perkiraan BBI
      </text>

      {/* Sliders */}
      <text x="192" y="292" fontSize="9" fill="#4d6b7d">
        Tinggi badan
      </text>
      <rect x="192" y="302" width="256" height="8" rx="4" fill="#e4f0f7" />
      <rect className="cover-balance-fill cover-balance-fill-one" x="192" y="302" width="160" height="8" rx="4" fill="#0b6a94" />
      <circle className="cover-balance-thumb cover-balance-thumb-one" cx="352" cy="306" r="9" fill="#ffffff" stroke="#0b6a94" strokeWidth="3" />

      <text x="192" y="332" fontSize="9" fill="#4d6b7d">
        Berat badan
      </text>
      <rect x="192" y="342" width="256" height="8" rx="4" fill="#e4f0f7" />
      <rect className="cover-balance-fill cover-balance-fill-two" x="192" y="342" width="112" height="8" rx="4" fill="#0b6a94" />
      <circle className="cover-balance-thumb cover-balance-thumb-two" cx="304" cy="346" r="9" fill="#ffffff" stroke="#0b6a94" strokeWidth="3" />

      {/* Button */}
      <rect x="192" y="370" width="256" height="30" rx="15" fill="#0b6a94" />
      <text
        x="320"
        y="389"
        textAnchor="middle"
        fontSize="10"
        fontWeight="600"
        fill="#ffffff"
      >
        Hitung sekarang
      </text>
    </>
  );
}

function CashierCover({ uid }: { uid: SvgId }) {
  const bgId = uid("cashier-bg");
  const clipId = uid("cashier-clip");
  const orderItems = [
    { name: "Cake Tart", qty: "×2" },
    { name: "Croissant", qty: "×3" },
    { name: "Donat Gourmet", qty: "×1" },
    { name: "Brownies", qty: "×2" },
  ];
  const receiptRows = [70, 54, 62, 46, 58];

  return (
    <>
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0c3046" />
          <stop offset="1" stopColor="#082335" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect x="80" y="70" width="480" height="340" rx="20" />
        </clipPath>
      </defs>

      <rect width="640" height="480" fill={`url(#${bgId})`} />
      <circle cx="86" cy="70" r="120" fill="#2b8bb8" opacity="0.22" />
      <circle cx="574" cy="430" r="130" fill="#2b8bb8" opacity="0.16" />

      <rect x="88" y="82" width="480" height="340" rx="22" fill="#000000" opacity="0.28" />
      <rect x="80" y="70" width="480" height="340" rx="20" fill="#fbf7f1" />

      <g clipPath={`url(#${clipId})`}>
        {/* Top bar */}
        <rect x="80" y="70" width="480" height="42" fill="#0b3b55" />
        <circle cx="102" cy="91" r="5" fill="#f0ad55" />
        <circle cx="118" cy="91" r="5" fill="#7fc5e3" />
        <circle cx="134" cy="91" r="5" fill="#e8f4fa" opacity="0.7" />
        <text x="156" y="95" fontSize="11" fontWeight="600" fill="#e8f4fa">
          Dapur Manis POS
        </text>
        <rect x="500" y="83" width="44" height="16" rx="8" fill="#ffffff" opacity="0.15" />
        <text
          x="522"
          y="94"
          textAnchor="middle"
          fontSize="8"
          fontWeight="600"
          fill="#e8f4fa"
        >
          Kasir
        </text>

        {/* Order panel */}
        <text x="100" y="140" fontSize="12" fontWeight="700" fill="#0b2433">
          Pesanan baru
        </text>
        {orderItems.map((item, index) => {
          const y = 164 + index * 28;
          return (
            <g key={item.name} className="cover-cashier-order">
              <text x="100" y={y} fontSize="9.5" fontWeight="600" fill="#33505f">
                {item.name}
              </text>
              <text x="236" y={y} fontSize="9" fill="#7c939f">
                {item.qty}
              </text>
              <rect x="282" y={y - 7} width="52" height="7" rx="3.5" fill="#e6d7c9" />
              <line x1="100" y1={y + 10} x2="334" y2={y + 10} stroke="#f0e6dc" />
            </g>
          );
        })}
        <line x1="100" y1="284" x2="334" y2="284" stroke="#e3d5c8" />
        <text x="100" y="307" fontSize="11" fontWeight="700" fill="#0b2433">
          Total
        </text>
        <rect x="270" y="297" width="64" height="12" rx="6" fill="#0b6a94" />

        <rect x="100" y="342" width="112" height="34" rx="11" fill="#0b6a94" />
        <text
          x="156"
          y="363"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#ffffff"
        >
          Bayar
        </text>
        <rect x="222" y="342" width="112" height="34" rx="11" fill="#f1e4d8" />
        <text
          x="278"
          y="363"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="#5a2a33"
        >
          Simpan
        </text>

        {/* Receipt */}
        <g className="cover-cashier-receipt">
        <rect x="372" y="128" width="178" height="272" rx="14" fill="#0b2433" opacity="0.08" />
        <rect
          x="366"
          y="122"
          width="178"
          height="272"
          rx="14"
          fill="#ffffff"
          stroke="#efe4d8"
        />
        <text
          x="455"
          y="147"
          textAnchor="middle"
          fontSize="11"
          fontWeight="700"
          letterSpacing="1.8"
          fill="#0b2433"
        >
          DAPUR MANIS
        </text>
        <text x="455" y="162" textAnchor="middle" fontSize="8" fill="#7c939f">
          Struk pesanan
        </text>
        <line
          x1="382"
          y1="176"
          x2="528"
          y2="176"
          stroke="#dbe7ee"
          strokeDasharray="4 5"
        />
        {receiptRows.map((width, index) => {
          const y = 192 + index * 14;
          return (
            <g key={y}>
              <rect x="382" y={y - 4} width={width} height="5" rx="2.5" fill="#dbe7ee" />
              <rect x="496" y={y - 4} width="32" height="5" rx="2.5" fill="#c3d6e0" />
            </g>
          );
        })}
        <line
          x1="382"
          y1="264"
          x2="528"
          y2="264"
          stroke="#dbe7ee"
          strokeDasharray="4 5"
        />
        <text x="382" y="282" fontSize="9" fontWeight="700" fill="#0b2433">
          Total
        </text>
        <rect x="482" y="274" width="46" height="8" rx="4" fill="#0b6a94" />

        {/* Decorative QR */}
        <rect x="414" y="294" width="56" height="56" rx="6" fill="#0b2433" />
        <g fill="#ffffff">
          <rect x="422" y="302" width="10" height="10" />
          <rect x="452" y="302" width="10" height="10" />
          <rect x="422" y="332" width="10" height="10" />
          <rect x="444" y="332" width="6" height="6" />
          <rect x="454" y="322" width="6" height="6" />
          <rect x="438" y="316" width="6" height="6" />
          <rect x="448" y="340" width="6" height="6" />
          <rect x="434" y="324" width="5" height="5" />
        </g>
        <g fill="#0b2433">
          <rect x="425" y="305" width="4" height="4" />
          <rect x="455" y="305" width="4" height="4" />
          <rect x="425" y="335" width="4" height="4" />
        </g>
        <text x="455" y="372" textAnchor="middle" fontSize="8" fill="#7c939f">
          Terima kasih
        </text>
        </g>
      </g>
    </>
  );
}
