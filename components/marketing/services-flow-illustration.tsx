import React from "react";

/*
 * Services hero illustration (Dec 2026), drawn for Cytron in the site's flat style. It tells the page's line
 * "Find the gaps. Fix them. Prove they're fixed." as one loop: a magnifier scans a website and marks gaps in red,
 * a wrench fixes each one (red turns into a green check), then a "Retest passed" badge appears.
 * Each part has an sf-* class; keyframes live in app/globals.css. Decorative only: aria-hidden.
 * With reduced motion it shows the finished state (all fixed, retest passed).
 */

const MINT = "#00e0b4";
const MINT_DEEP = "#00b893";
const MINT_SOFT = "#aaf5e6";
const PURPLE = "#5a3fd1";
const LILAC = "#C9CAFF";
const INK = "#0B1020";
const RED = "#ff5c7a";

const ROWS = [
  { y: 196, w1: 120, w2: 84 },
  { y: 264, w1: 96, w2: 110 },
  { y: 332, w1: 132, w2: 70 },
];

export default function ServicesFlowIllustration({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 520" className={className} aria-hidden="true" focusable="false">
      {/* background */}
      <circle className="sf-bg" cx="290" cy="270" r="210" fill={MINT_SOFT} opacity="0.75" />
      <g className="sf-twinkle">
        {[0, 1, 2].map((r) => [0, 1, 2].map((c) => (
          <path key={`${r}${c}`} d={`M${36 + c * 24} ${430 + r * 24}h14M${43 + c * 24} ${423 + r * 24}v14`} stroke={MINT_DEEP} strokeWidth="4" strokeLinecap="round" />
        )))}
      </g>
      <path d="M492 52l16 16M508 52l-16 16" stroke={PURPLE} strokeWidth="5" strokeLinecap="round" />
      <circle cx="96" cy="70" r="11" fill="none" stroke={MINT} strokeWidth="6" />

      <g className="sf-float">
        {/* browser window */}
        <rect x="64" y="104" width="420" height="300" rx="20" fill="#fff" stroke={INK} strokeWidth="4" />
        <path d="M64 124a20 20 0 0 1 20-20h380a20 20 0 0 1 20 20v22H64Z" fill="#F3F2FF" />
        <path d="M64 146H484" stroke={INK} strokeWidth="4" />
        <circle cx="90" cy="125" r="6" fill={RED} /><circle cx="110" cy="125" r="6" fill="#ffc857" /><circle cx="130" cy="125" r="6" fill={MINT} />
        <rect x="158" y="114" width="230" height="22" rx="11" fill="#fff" stroke={LILAC} strokeWidth="2" />
        <text x="174" y="129.5" fontSize="11" fill="#6b6f8a" fontFamily="Helvetica, Arial, sans-serif">yourbusiness.com.au</text>

        {/* scan progress bar */}
        <rect x="64" y="146" width="420" height="5" fill={LILAC} opacity="0.5" />
        <rect className="sf-progress" x="64" y="146" width="420" height="5" fill={MINT} />

        {/* findings */}
        {ROWS.map((r, i) => (
          <g key={i}>
            <rect x="92" y={r.y - 22} width="44" height="44" rx="12" fill={i === 1 ? "#ede9ff" : "#e6fbf6"} />
            <rect x="104" y={r.y - 9} width="20" height="18" rx="4" fill={i === 1 ? PURPLE : MINT_DEEP} />
            <rect x="152" y={r.y - 12} width={r.w1} height="9" rx="4.5" fill={INK} opacity="0.85" />
            <rect x="152" y={r.y + 5} width={r.w2} height="8" rx="4" fill={LILAC} />
            {i < 2 && <path d={`M92 ${r.y + 34}H456`} stroke="#eef0f7" strokeWidth="2" />}
            {/* status: neutral, then red (gap found), then green (fixed) */}
            <circle cx="430" cy={r.y} r="15" fill="#eef0f7" />
            <g className={`sf-red sf-r${i}`}>
              <circle cx="430" cy={r.y} r="15" fill={RED} />
              <path d={`M430 ${r.y - 7}V${r.y + 2}M430 ${r.y + 7}V${r.y + 7.2}`} stroke="#fff" strokeWidth="3.6" strokeLinecap="round" />
            </g>
            <g className={`sf-green sf-r${i}`}>
              <circle cx="430" cy={r.y} r="15" fill={MINT} />
              <path d={`M423 ${r.y}l5 5 9-10`} stroke="#fff" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </g>
          </g>
        ))}
      </g>

      {/* magnifier: finds the gaps */}
      <g className="sf-magnifier">
        <circle cx="330" cy="196" r="34" fill="#fff" fillOpacity="0.35" stroke={PURPLE} strokeWidth="9" />
        <circle cx="330" cy="196" r="24" fill="none" stroke="#fff" strokeWidth="3" opacity="0.7" />
        <path d="M355 221L384 250" stroke={PURPLE} strokeWidth="13" strokeLinecap="round" />
      </g>

      {/* wrench: fixes them */}
      <g className="sf-wrench">
        <g transform="rotate(-40 452 172)">
          <rect x="446" y="168" width="14" height="64" rx="7" fill={INK} />
          <path d="M440 150a22 22 0 1 0 26 0v16h-26Z" fill={INK} />
          <rect x="447" y="146" width="12" height="16" rx="3" fill="#fff" />
        </g>
      </g>

      {/* retest passed: proves it */}
      <g className="sf-passed">
        <rect x="292" y="392" width="216" height="58" rx="29" fill={PURPLE} />
        <circle cx="322" cy="421" r="17" fill={MINT} />
        <path d="M313 421l6 6 11-12" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="350" y="427" fontSize="17" fontWeight="700" letterSpacing="1.2" fill="#fff" fontFamily="Helvetica, Arial, sans-serif">RETEST PASSED</text>
      </g>
    </svg>
  );
}
