/*
 * Flat page illustrations (Dec 2026 light style chosen by the owner): mint + purple, drawn from
 * scratch in SVG after a stock cyber-security series used only as a reference. The Cytron mark
 * replaces the generic shield. Motion lives in globals.css ("Flat style") and stops under
 * reduced motion. All decorative: aria-hidden.
 */

export const MINT = "#00e0b4";
export const MINT_SOFT = "#aaf5e6";
export const MINT_DEEP = "#00b893";
export const PURPLE = "#5a3fd1";
const INK = "#262626";
const PALE = "#e6f8f3";

/** Cytron mark (C ring + dot) drawn at any position/size inside an SVG. */
function Mark({ x, y, s, tile = true }: { x: number; y: number; s: number; tile?: boolean }) {
  const k = s / 1024;
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      {tile && <rect width="1024" height="1024" rx="224" fill="#0B1020" />}
      <path d="M713.1 309.2A280 280 0 1 0 713.1 714.8L611 607.6A132 132 0 1 1 611 416.4Z" fill="#fff" />
      <circle cx="725.5" cy="511.5" r="60" fill={MINT} />
    </g>
  );
}

function Frame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-square w-full max-w-[520px] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 560 560" className="h-full w-full overflow-visible">{children}</svg>
    </div>
  );
}

const Plus = ({ x, y }: { x: number; y: number }) => (
  <path d={`M${x + 10} ${y}h8v10h10v8h-10v10h-8v-10h-10v-8h10z`} />
);

/** 3x2 grid of plus signs, used as texture in every illustration. */
function PlusGrid({ x, y, color = PURPLE }: { x: number; y: number; color?: string }) {
  return (
    <g fill={color}>
      {[0, 1, 2].map((c) => [0, 1].map((r) => <Plus key={`${c}${r}`} x={x + c * 48} y={y + r * 44} />))}
    </g>
  );
}

/* ---------------- Security check: phone scanning, hook pulling a card, padlock closing ---------------- */
export function PhoneScan({ className = "" }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="300" cy="260" r="220" fill={MINT_SOFT} />
      <PlusGrid x={320} y={10} />
      <g className="fl-hook">
        <line x1="505" y1="-60" x2="505" y2="200" stroke={PURPLE} strokeWidth="3" />
        <circle cx="505" cy="205" r="6" fill="none" stroke={PURPLE} strokeWidth="3" />
        <path d="M505 211 V250 Q505 262 493 262 Q482 262 482 250 L486 244" fill="none" stroke={PURPLE} strokeWidth="3" strokeLinecap="round" />
      </g>
      <g className="fl-card">
        <rect x="400" y="250" width="150" height="96" rx="10" fill={MINT} />
        <rect x="415" y="263" width="34" height="30" rx="4" fill={PURPLE} />
        <circle cx="512" cy="278" r="11" fill={PALE} /><circle cx="526" cy="278" r="11" fill={INK} />
        <rect x="415" y="304" width="46" height="5" rx="2.5" fill={PALE} /><rect x="415" y="316" width="70" height="5" rx="2.5" fill={PALE} /><rect x="492" y="316" width="44" height="5" rx="2.5" fill={PALE} />
      </g>
      <rect x="215" y="150" width="190" height="370" rx="30" fill={INK} />
      <rect x="230" y="185" width="160" height="300" rx="4" fill={PURPLE} />
      <rect x="290" y="166" width="40" height="6" rx="3" fill={MINT} />
      <circle cx="310" cy="502" r="12" fill={MINT} />
      <path d="M310 210 L345 222 V248 C345 268 330 282 310 288 C290 282 275 268 275 248 V222 Z" fill="#fff" opacity=".95" />
      <path className="fl-draw" d="M294 248 L306 260 L328 236" fill="none" stroke={MINT_DEEP} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" pathLength={100} />
      <g>
        {[310, 345, 380, 415].map((y, i) => (
          <g key={y}>
            <rect x="250" y={y} width="20" height="20" rx="5" fill={i === 2 ? "#ffb020" : MINT} className="fl-tick" style={{ animationDelay: `${i * 0.5}s` }} />
            <rect x="280" y={y + 6} width={[90, 70, 80, 60][i]} height="8" rx="4" fill={PALE} />
          </g>
        ))}
      </g>
      <rect x="248" y="450" width="124" height="22" rx="11" fill={INK} />
      <text x="310" y="466" textAnchor="middle" fill="#fff" fontWeight="700" fontSize="13" letterSpacing="3">********</text>
      <clipPath id="fl-screen"><rect x="230" y="185" width="160" height="300" /></clipPath>
      <g clipPath="url(#fl-screen)"><rect className="fl-scan" x="230" y="160" width="160" height="26" fill={MINT} opacity=".35" /></g>
      <path className="fl-shackle" d="M150 395 V350 A40 40 0 0 1 230 350 V362" fill="none" stroke={PURPLE} strokeWidth="18" strokeLinecap="round" />
      <rect x="130" y="390" width="120" height="110" rx="14" fill={MINT} />
      <circle cx="190" cy="438" r="11" fill={INK} /><rect x="186" y="440" width="8" height="26" rx="4" fill={INK} />
    </Frame>
  );
}

/* ---------------- Services: laptop with the Cytron mark, shield ticking, coin and lock ---------------- */
export function LaptopShield({ className = "" }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="280" cy="280" r="215" fill={MINT_SOFT} />
      <PlusGrid x={40} y={430} color={MINT_DEEP} />
      {/* diamond node on a wire */}
      <line x1="330" y1="0" x2="330" y2="80" stroke={INK} strokeWidth="2" />
      <g className="fl-bob"><path d="M330 80 L360 115 L330 150 L300 115 Z" fill={MINT} /><path d="M330 80 L360 115 L330 115 Z" fill={MINT_DEEP} /><path d="M300 115 L330 150 L330 115Z" fill={INK} opacity=".85" /></g>
      {/* laptop */}
      <rect x="95" y="190" width="330" height="215" rx="14" fill={INK} />
      <rect x="110" y="205" width="300" height="185" rx="4" fill={PURPLE} />
      <path d="M60 405 H460 Q460 430 435 430 H85 Q60 430 60 405Z" fill="#3a3a3a" />
      <rect x="225" y="405" width="70" height="8" rx="4" fill={INK} />
      {/* screen UI */}
      <rect x="128" y="222" width="70" height="10" rx="5" fill={PALE} opacity=".8" />
      <rect x="128" y="242" width="50" height="8" rx="4" fill={PALE} opacity=".5" />
      {[0, 1, 2].map((i) => <rect key={i} x={128} y={300 + i * 22} width={i === 1 ? 60 : 80} height="10" rx="5" fill={PALE} opacity=".55" />)}
      {/* big shield with tick */}
      <g className="fl-pop">
        <path d="M290 230 L370 258 V312 C370 356 336 386 290 398 C244 386 210 356 210 312 V258 Z" fill={MINT} />
        <path d="M290 230 L370 258 V312 C370 356 336 386 290 398 Z" fill={MINT_DEEP} />
        <path className="fl-draw" d="M252 312 L282 342 L334 288" fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" pathLength={100} />
      </g>
      <Mark x={430} y={150} s={64} />
      {/* lock and coins */}
      <g className="fl-float" style={{ animationDelay: ".6s" }}>
        <path d="M440 330 V308 A22 22 0 0 1 484 308 V330" fill="none" stroke={PURPLE} strokeWidth="10" />
        <rect x="428" y="328" width="68" height="58" rx="10" fill={PURPLE} />
        <circle cx="462" cy="352" r="7" fill="#fff" />
      </g>
      <g className="fl-float">
        <rect x="380" y="440" width="120" height="60" rx="6" fill={MINT} />
        <circle cx="440" cy="470" r="18" fill="#00785f" />
        <text x="440" y="479" textAnchor="middle" fill={PALE} fontWeight="700" fontSize="22">$</text>
      </g>
    </Frame>
  );
}

/* ---------------- Person at a desk, a magnifier sweeping the site ---------------- */
export function DeskCheck({ className = "" }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="300" cy="250" r="200" fill={MINT_SOFT} />
      <PlusGrid x={20} y={60} color={MINT_DEEP} />
      {/* monitor */}
      <rect x="250" y="150" width="230" height="160" rx="10" fill={INK} />
      <rect x="262" y="162" width="206" height="136" rx="3" fill="#fff" />
      <rect x="276" y="176" width="90" height="10" rx="5" fill={PURPLE} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="276" y={200 + i * 22} width="12" height="12" rx="3" fill={i === 2 ? "#ffb020" : MINT} className="fl-tick" style={{ animationDelay: `${i * 0.6}s` }} />
          <rect x="296" y={203 + i * 22} width={[110, 80, 120, 70][i]} height="7" rx="3.5" fill="#d9dbe3" />
        </g>
      ))}
      <rect x="355" y="310" width="20" height="40" fill={INK} /><rect x="320" y="348" width="90" height="10" rx="5" fill={INK} />
      {/* magnifier */}
      <g className="fl-sweep">
        <circle cx="440" cy="235" r="34" fill="#fff" fillOpacity=".35" stroke={PURPLE} strokeWidth="9" />
        <path d="M464 259 L498 293" stroke={PURPLE} strokeWidth="13" strokeLinecap="round" />
      </g>
      {/* desk */}
      <rect x="150" y="358" width="380" height="14" rx="7" fill={PURPLE} />
      <rect x="170" y="372" width="12" height="150" fill={PURPLE} /><rect x="498" y="372" width="12" height="150" fill={PURPLE} />
      {/* chair */}
      <rect x="100" y="300" width="22" height="150" rx="11" fill={INK} />
      <rect x="96" y="420" width="110" height="20" rx="10" fill={INK} />
      <rect x="146" y="440" width="10" height="60" fill={INK} /><rect x="110" y="498" width="84" height="8" rx="4" fill={INK} />
      {/* person (simple geometric) */}
      <circle cx="170" cy="225" r="28" fill="#f1c7a8" />
      <path d="M142 214 Q150 186 178 190 Q200 194 198 220 Q186 206 160 212 Z" fill={INK} />
      <path d="M128 270 Q130 250 170 250 Q210 250 214 280 L222 360 L136 360 Z" fill={PURPLE} />
      <path d="M200 285 L262 330" stroke={PURPLE} strokeWidth="20" strokeLinecap="round" />
      <circle cx="266" cy="333" r="10" fill="#f1c7a8" />
      <path d="M140 360 L140 420 L230 420 L240 500" fill="none" stroke={INK} strokeWidth="24" strokeLinejoin="round" strokeLinecap="round" />
      <Mark x={60} y={180} s={46} />
    </Frame>
  );
}

/* ---------------- Pricing: protected card payment ---------------- */
export function SecurePayment({ className = "" }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="280" cy="270" r="210" fill={MINT_SOFT} />
      <PlusGrid x={380} y={20} />
      {/* receipt */}
      <g className="fl-float" style={{ animationDelay: ".4s" }}>
        <path d="M110 120 H260 V330 L245 318 L230 330 L215 318 L200 330 L185 318 L170 330 L155 318 L140 330 L125 318 L110 330 Z" fill="#fff" stroke="#e1e4ea" strokeWidth="2" />
        <rect x="130" y="145" width="80" height="10" rx="5" fill={PURPLE} />
        {[0, 1, 2, 3].map((i) => <g key={i}><rect x="130" y={175 + i * 26} width="70" height="7" rx="3.5" fill="#d9dbe3" /><rect x="214" y={175 + i * 26} width="26" height="7" rx="3.5" fill={MINT_DEEP} /></g>)}
        <rect x="130" y="290" width="110" height="3" fill={INK} opacity=".3" />
      </g>
      {/* card */}
      <g className="fl-card-tilt">
        <rect x="200" y="250" width="250" height="155" rx="16" fill={PURPLE} />
        <rect x="200" y="285" width="250" height="26" fill={INK} opacity=".55" />
        <rect x="222" y="330" width="44" height="34" rx="6" fill="#ffd36b" />
        <text x="222" y="388" fill={PALE} fontWeight="700" fontSize="15" letterSpacing="3">**** **** 4821</text>
        <circle cx="400" cy="350" r="20" fill={MINT} /><circle cx="424" cy="350" r="20" fill={MINT_DEEP} opacity=".9" />
      </g>
      {/* shield with the mark */}
      <g className="fl-pop">
        <path d="M400 180 L470 204 V252 C470 290 440 316 400 326 C360 316 330 290 330 252 V204 Z" fill={MINT} />
        <path d="M400 180 L470 204 V252 C470 290 440 316 400 326 Z" fill={MINT_DEEP} />
        <Mark x={372} y={222} s={56} tile={false} />
      </g>
      {/* coins */}
      <g>
        {[0, 1, 2].map((i) => <ellipse key={i} cx="150" cy={470 - i * 14} rx="46" ry="14" fill={i % 2 ? MINT_DEEP : MINT} />)}
        <ellipse cx="150" cy="442" rx="46" ry="14" fill={MINT} className="fl-coin" />
      </g>
    </Frame>
  );
}

/* ---------------- Contact: person on a sofa with a laptop, a message going out ---------------- */
export function SofaContact({ className = "" }: { className?: string }) {
  return (
    <Frame className={className}>
      <circle cx="290" cy="270" r="205" fill={MINT_SOFT} />
      <PlusGrid x={30} y={40} color={MINT_DEEP} />
      {/* message bubble */}
      <g className="fl-send">
        <rect x="330" y="70" width="150" height="90" rx="18" fill="#fff" stroke="#e1e4ea" strokeWidth="2" />
        <path d="M360 160 L352 186 L384 160Z" fill="#fff" />
        <rect x="352" y="94" width="90" height="10" rx="5" fill={PURPLE} />
        <rect x="352" y="116" width="106" height="8" rx="4" fill="#d9dbe3" />
        <rect x="352" y="132" width="70" height="8" rx="4" fill="#d9dbe3" />
      </g>
      {/* sofa */}
      <rect x="70" y="300" width="420" height="120" rx="30" fill={PURPLE} />
      <rect x="40" y="320" width="70" height="140" rx="26" fill="#4a32b8" />
      <rect x="450" y="320" width="70" height="140" rx="26" fill="#4a32b8" />
      <rect x="90" y="400" width="380" height="60" rx="18" fill="#4a32b8" />
      <rect x="80" y="460" width="18" height="40" fill={INK} /><rect x="462" y="460" width="18" height="40" fill={INK} />
      {/* person */}
      <circle cx="250" cy="250" r="30" fill="#f1c7a8" />
      <path d="M220 240 Q226 210 256 214 Q282 218 280 246 Q266 232 238 238 Z" fill={INK} />
      <path d="M205 300 Q205 278 250 278 Q296 278 298 304 L304 400 L200 400 Z" fill={MINT} />
      <path d="M220 400 L330 400 L330 440" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M232 410 L350 412 L360 470" fill="none" stroke={INK} strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" opacity=".85" />
      {/* laptop on lap */}
      <path d="M260 330 L360 300 L380 370 L280 400 Z" fill={INK} />
      <path d="M268 336 L354 310 L370 364 L284 390 Z" fill="#fff" />
      <Mark x={300} y={330} s={34} />
      <path d="M280 400 L400 380 L404 392 L284 412Z" fill="#3a3a3a" />
      {/* plant */}
      <rect x="500" y="440" width="44" height="60" rx="8" fill={MINT_DEEP} />
      <path d="M522 440 C500 400 470 400 480 380 C500 390 515 410 522 440 C530 400 550 390 560 370 C566 400 540 420 522 440Z" fill={MINT} />
    </Frame>
  );
}

/** Australian flag, drawn inline so it looks the same on every device (no emoji). */
export function AustraliaFlag({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 60 30" className={className} role="img" aria-label="Australian flag">
      <rect width="60" height="30" fill="#012169" />
      <clipPath id="au-canton"><rect width="30" height="15" /></clipPath>
      <g clipPath="url(#au-canton)">
        <path d="M0 0L30 15M30 0L0 15" stroke="#fff" strokeWidth="3" />
        <path d="M0 0L30 15M30 0L0 15" stroke="#C8102E" strokeWidth="1.2" />
        <path d="M15 0V15M0 7.5H30" stroke="#fff" strokeWidth="5" />
        <path d="M15 0V15M0 7.5H30" stroke="#C8102E" strokeWidth="3" />
      </g>
      <polygon points="15.00,18.00 15.84,20.76 18.52,19.69 16.88,22.07 19.39,23.50 16.51,23.70 16.95,26.55 15.00,24.43 13.05,26.55 13.49,23.70 10.61,23.50 13.12,22.07 11.48,19.69 14.16,20.76" fill="#fff" />
      <polygon points="45.00,22.40 45.39,23.69 46.64,23.19 45.88,24.30 47.05,24.97 45.70,25.06 45.91,26.39 45.00,25.40 44.09,26.39 44.30,25.06 42.95,24.97 44.12,24.30 43.36,23.19 44.61,23.69" fill="#fff" />
      <polygon points="37.50,12.40 37.89,13.69 39.14,13.19 38.38,14.30 39.55,14.97 38.20,15.06 38.41,16.39 37.50,15.40 36.59,16.39 36.80,15.06 35.45,14.97 36.62,14.30 35.86,13.19 37.11,13.69" fill="#fff" />
      <polygon points="45.00,3.40 45.39,4.69 46.64,4.19 45.88,5.30 47.05,5.97 45.70,6.06 45.91,7.39 45.00,6.40 44.09,7.39 44.30,6.06 42.95,5.97 44.12,5.30 43.36,4.19 44.61,4.69" fill="#fff" />
      <polygon points="51.50,10.40 51.89,11.69 53.14,11.19 52.38,12.30 53.55,12.97 52.20,13.06 52.41,14.39 51.50,13.40 50.59,14.39 50.80,13.06 49.45,12.97 50.62,12.30 49.86,11.19 51.11,11.69" fill="#fff" />
      <polygon points="48.00,16.10 48.27,16.93 49.14,16.93 48.43,17.44 48.71,18.27 48.00,17.76 47.29,18.27 47.57,17.44 46.86,16.93 47.73,16.93" fill="#fff" />
    </svg>
  );
}
