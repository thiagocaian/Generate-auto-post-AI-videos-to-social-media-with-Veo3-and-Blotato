import React from "react";

/*
 * Home hero illustration (Dec 2026), drawn for Cytron in the site's flat style: a laptop being checked, a
 * shield that confirms it, a fake invoice on a hook (phishing), a lock, and a globe of attack points whose malware is stopped at the shield. Every part is its own
 * group so it can move on its own (classes hv-*, keyframes in app/globals.css). Decorative only: aria-hidden.
 * Motion stops for visitors who prefer reduced motion.
 */

const MINT = "#00e0b4";
const MINT_DEEP = "#00b893";
const MINT_SOFT = "#aaf5e6";
const PURPLE = "#5a3fd1";
const LILAC = "#C9CAFF";
const INK = "#0B1020";

function Gear({ cx, cy, r, color, className }: { cx: number; cy: number; r: number; color: string; className: string }) {
  return (
    <g className={className}>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth={r * 0.55} strokeDasharray={`${r * 0.5} ${r * 0.42}`} />
      <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke={color} strokeWidth={r * 0.36} />
    </g>
  );
}

function Plus({ x, y, color }: { x: number; y: number; color: string }) {
  return <path d={`M${x - 7} ${y}H${x + 7}M${x} ${y - 7}V${y + 7}`} stroke={color} strokeWidth="4" strokeLinecap="round" />;
}

function Cross({ x, y, color }: { x: number; y: number; color: string }) {
  return <path d={`M${x - 8} ${y - 8}L${x + 8} ${y + 8}M${x + 8} ${y - 8}L${x - 8} ${y + 8}`} stroke={color} strokeWidth="5" strokeLinecap="round" />;
}

export default function HeroShieldIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 540" className={className} aria-hidden="true" focusable="false">
      <defs>
        <clipPath id="hv-screen-clip">
          <rect x="136" y="236" width="308" height="188" rx="10" />
        </clipPath>
        <radialGradient id="hv-glow-fill">
          <stop offset="0%" stopColor={MINT} stopOpacity="0.55" />
          <stop offset="100%" stopColor={MINT} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* background and decoration */}
      <circle className="hv-bg" cx="250" cy="320" r="200" fill={MINT_SOFT} opacity="0.75" />
      <g className="hv-twinkle">
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <Plus key={`${r}${c}`} x={470 + c * 24} y={40 + r * 24} color={MINT_DEEP} />))}
      </g>
      <Gear cx={230} cy={70} r={18} color={MINT} className="hv-gear" />
      <Gear cx={268} cy={98} r={11} color={PURPLE} className="hv-gear-rev" />
      <g className="hv-drift">
        <Cross x={64} y={252} color={PURPLE} />
        <Cross x={512} y={196} color={MINT} />
      </g>
      <g className="hv-drift-rev">
        <Cross x={500} y={490} color={PURPLE} />
        <circle cx="526" cy="334" r="10" fill="none" stroke={MINT} strokeWidth="6" />
        <circle cx="76" cy="470" r="10" fill="none" stroke={PURPLE} strokeWidth="6" />
      </g>

      {/* threat source: a globe with attack points, top left */}
      <g className="hv-attacker">
        <circle cx="92" cy="128" r="54" fill="#fff" stroke={PURPLE} strokeWidth="4" />
        <g fill="none" stroke={LILAC} strokeWidth="2.5">
          <ellipse cx="92" cy="128" rx="22" ry="54" />
          <path d="M92 74V182M38 128H146M45 101H139M45 155H139" />
        </g>
        <path d="M62 96C70 90 84 92 86 100C88 108 76 110 74 118C72 126 62 124 58 116C55 108 56 100 62 96Z" fill={MINT} opacity="0.9" />
        <path d="M100 112C108 106 124 110 128 120C132 132 122 146 112 150C104 152 100 142 104 134C106 128 96 120 100 112Z" fill={MINT} opacity="0.9" />
        <path d="M78 150C84 148 90 154 88 162C86 168 78 170 74 164C71 158 73 152 78 150Z" fill={MINT} opacity="0.9" />
        {[
          [70, 104, "0s"],
          [118, 126, "-0.7s"],
          [82, 158, "-1.4s"],
          [104, 92, "-2.1s"],
        ].map(([x, y, d]) => (
          <g key={`${x}-${y}`}>
            <circle className="hv-ping" cx={x as number} cy={y as number} r="6" fill="none" stroke="#ff5c7a" strokeWidth="2.5" style={{ animationDelay: d as string }} />
            <circle cx={x as number} cy={y as number} r="4.5" fill="#ff5c7a" />
          </g>
        ))}
      </g>

      {/* dashed paths the threats travel along */}
      <path className="hv-trail" d="M150 160L244 244" fill="none" stroke="#ff5c7a" strokeWidth="2.5" strokeDasharray="5 9" strokeLinecap="round" opacity="0.45" />
      <path className="hv-trail" d="M140 176L258 288" fill="none" stroke="#ff5c7a" strokeWidth="2.5" strokeDasharray="5 9" strokeLinecap="round" opacity="0.45" />

      {/* threats (malware) fly at the shield and are stopped there */}
      {[
        { cls: "hv-threat hv-threat-a", dx: 128, dy: 96 },
        { cls: "hv-threat hv-threat-b", dx: 150, dy: 140 },
      ].map((t) => (
        <g key={t.cls} className={t.cls} style={{ "--dx": `${t.dx}px`, "--dy": `${t.dy}px` } as React.CSSProperties}>
          <circle cx="121" cy="151" r="14" fill="#ff5c7a" />
          <circle cx="121" cy="151" r="19" fill="none" stroke="#ff5c7a" strokeWidth="2" opacity="0.35" />
          <ellipse cx="121" cy="153" rx="5" ry="6.5" fill="#fff" />
          <circle cx="121" cy="145" r="3.2" fill="#fff" />
          <path d="M115 150H111M127 150H131M115 156L111 158M127 156L131 158M117 143L114 140M125 143L128 140" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}

      <g className="hv-float">
        {/* laptop */}
        <rect x="110" y="210" width="360" height="240" rx="22" fill={INK} />
        <rect x="124" y="224" width="332" height="212" rx="14" fill="#fff" />
        <rect x="136" y="236" width="308" height="188" rx="10" fill={PURPLE} />
        <rect x="78" y="446" width="424" height="20" rx="10" fill={INK} />

        {/* screen content */}
        <g fill="none" stroke="#fff" strokeWidth="3">
          <path d="M160 258H206M160 280H196" />
          <circle cx="160" cy="258" r="5" fill={PURPLE} /><circle cx="206" cy="258" r="5" fill={PURPLE} />
          <circle cx="160" cy="280" r="5" fill={PURPLE} /><circle cx="196" cy="280" r="5" fill={PURPLE} />
        </g>
        <rect x="154" y="304" width="14" height="96" rx="3" fill={MINT} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x="180" y={306 + i * 19} width="64" height="7" rx="3.5" fill={MINT} />)}
        <g fill="none" stroke="#fff" strokeWidth="3">
          <path d="M396 254V300M418 254V318M440 254V296" />
          <circle cx="396" cy="254" r="5" fill={PURPLE} /><circle cx="396" cy="300" r="5" fill={PURPLE} />
          <circle cx="418" cy="254" r="5" fill={PURPLE} stroke={MINT} /><circle cx="418" cy="318" r="5" fill={PURPLE} stroke={MINT} />
          <circle cx="440" cy="254" r="5" fill={PURPLE} /><circle cx="440" cy="296" r="5" fill={PURPLE} />
        </g>
        <rect x="258" y="392" width="66" height="10" rx="2" fill={MINT} />
        <rect x="332" y="392" width="18" height="10" rx="2" fill="#fff" />
        <rect x="258" y="408" width="40" height="8" rx="2" fill={LILAC} />

        {/* scan line, clipped to the screen */}
        <g clipPath="url(#hv-screen-clip)">
          <rect className="hv-scan" x="136" y="212" width="308" height="26" fill={MINT_SOFT} opacity="0.5" />
          <rect className="hv-alert" x="136" y="236" width="308" height="188" fill="#ff5c7a" />
        </g>

        {/* shield */}
        <circle className="hv-glow" cx="300" cy="280" r="120" fill="url(#hv-glow-fill)" />
        <g className="hv-shield">
          <path d="M300 172L376 198V276C376 332 342 366 300 384C258 366 224 332 224 276V198Z" fill={LILAC} />
          <path d="M300 186L364 208V276C364 324 336 354 300 370C264 354 236 324 236 276V208Z" fill={MINT} />
          <path d="M300 186L364 208V276C364 324 336 354 300 370Z" fill={MINT_DEEP} />
          <path className="hv-check" d="M266 278L292 304L338 252" fill="none" stroke="#fff" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
        </g>

        {/* impact where a threat hits the shield */}
        <circle className="hv-impact hv-impact-a" cx="248" cy="246" r="16" fill="none" stroke="#ff5c7a" strokeWidth="5" />
        <circle className="hv-impact hv-impact-b" cx="262" cy="290" r="16" fill="none" stroke="#ff5c7a" strokeWidth="5" />

        {/* lock */}
        <g className="hv-lock">
          <path className="hv-shackle" d="M392 352V336A15 15 0 0 1 422 336V352" fill="none" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
          <rect x="380" y="350" width="54" height="46" rx="8" fill="#F3F2FF" />
          <circle cx="407" cy="368" r="6" fill={PURPLE} />
          <rect x="404.5" y="370" width="5" height="12" rx="2.5" fill={PURPLE} />
        </g>
      </g>

      {/* fake invoice on a hook (phishing) */}
      <g className="hv-swing">
        <path d="M408 0V98" stroke={PURPLE} strokeWidth="3" />
        <circle cx="408" cy="56" r="5" fill="#fff" stroke={PURPLE} strokeWidth="3" />
        <g transform="rotate(-8 408 110)">
          <path d="M372 106H444V186L435 180L426 186L417 180L408 186L399 180L390 186L381 180L372 186Z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <rect x="380" y="118" width="56" height="14" rx="3" fill={PURPLE} />
          <text x="408" y="128.5" textAnchor="middle" fontSize="9" fontWeight="700" letterSpacing="1.2" fill="#fff" fontFamily="Helvetica, Arial, sans-serif">INVOICE</text>
          <rect x="380" y="140" width="34" height="5" rx="2.5" fill={LILAC} />
          <rect x="380" y="150" width="44" height="5" rx="2.5" fill={LILAC} />
          <rect x="380" y="164" width="22" height="7" rx="2" fill={LILAC} />
          <text x="436" y="171" textAnchor="end" fontSize="10" fontWeight="700" fill="#ff5c7a" fontFamily="Helvetica, Arial, sans-serif">$$$</text>
          {/* "FAKE" stamp: this invoice is a scam */}
          <g transform="rotate(-18 408 158)" opacity="0.92">
            <rect x="383" y="148" width="50" height="19" rx="3" fill="#fff" fillOpacity="0.85" stroke="#ff5c7a" strokeWidth="2.6" />
            <text x="408" y="162.5" textAnchor="middle" fontSize="12" fontWeight="800" letterSpacing="1.5" fill="#ff5c7a" fontFamily="Helvetica, Arial, sans-serif">FAKE</text>
          </g>
          <circle className="hv-warn" cx="444" cy="106" r="10" fill="#ff5c7a" stroke="#fff" strokeWidth="2.5" />
          <path d="M444 100.5V107M444 110.6V110.8" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" />
        </g>
        {/* hook through the invoice */}
        <path d="M408 98V114a8 8 0 0 1-15 4" fill="none" stroke={PURPLE} strokeWidth="3.4" strokeLinecap="round" />
      </g>

    </svg>
  );
}
