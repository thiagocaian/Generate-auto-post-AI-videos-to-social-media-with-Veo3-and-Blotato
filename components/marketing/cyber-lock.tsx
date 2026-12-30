/*
 * Animated hologram lock used in the dark page intros: a white circuit lock, dotted rings and
 * floating binary, after the reference image the owner chose (Dec 2026).
 * Drawn from scratch in SVG; motion lives in globals.css ("Cyber lock") and stops under
 * reduced motion. Purely decorative: aria-hidden.
 */

const CYAN = "#22e4ff";
const PINK = "#ff2bb4";

/** Circuit traces inside the lock body: [path, end dot x, end dot y]. */
const TRACES: [string, number, number][] = [
  ["M214 312 L246 312 L258 324 L276 324", 276, 324], ["M214 336 L234 336 L246 348", 246, 348],
  ["M214 360 L262 360 L272 350 L284 350", 284, 350], ["M214 384 L240 384", 240, 384],
  ["M214 406 L250 406 L262 418 L280 418", 280, 418], ["M214 430 L232 430 L244 442 L266 442", 266, 442],
  ["M214 454 L254 454", 254, 454], ["M236 476 L236 462 L262 462 L274 450", 274, 450],
  ["M386 312 L352 312 L342 322 L326 322", 326, 322], ["M386 336 L364 336 L354 346", 354, 346],
  ["M386 360 L340 360 L330 350 L318 350", 318, 350], ["M386 384 L360 384", 360, 384],
  ["M386 406 L350 406 L338 418 L322 418", 322, 418], ["M386 430 L368 430 L356 442 L334 442", 334, 442],
  ["M386 454 L346 454", 346, 454], ["M364 476 L364 462 L338 462 L326 450", 326, 450],
  ["M300 444 L300 476", 300, 476], ["M276 294 L276 304 L292 304", 292, 304], ["M324 294 L324 304 L308 304", 308, 304],
];
/** Traces on the shackle band. */
const SHACKLE_TRACES = [
  "M232 292 L232 246", "M238 270 L250 258 L250 236", "M368 292 L368 246", "M362 270 L350 258 L350 236",
  "M262 196 L276 210 L300 210", "M338 196 L324 210 L306 210",
];
/** Floating binary digits around the ring: [x, y, char, size]. */
const DIGITS: [number, number, string, number][] = [
  [96, 140, "1", 34], [140, 96, "0", 22], [470, 110, "0", 30], [520, 170, "1", 22], [52, 300, "0", 20],
  [548, 320, "1", 34], [90, 440, "1", 28], [520, 470, "0", 24], [180, 570, "1", 30], [300, 600, "0", 26], [420, 572, "1", 30],
];
const NODES: [number, number][] = [[140, 120], [250, 60], [120, 260], [470, 210], [420, 60], [150, 470], [60, 420], [470, 560], [560, 420]];
/** Soft out-of-focus lights behind the scene, for depth. */
const BOKEH: [number, number, number, number][] = [[90, 210, 70, 0.1], [520, 90, 90, 0.08], [540, 520, 80, 0.09], [70, 520, 60, 0.07], [300, 300, 150, 0.12]];

export function CyberLock({ className = "" }: { className?: string }) {
  return (
    <div className={`relative aspect-square w-full max-w-[540px] ${className}`} aria-hidden="true">
      <svg viewBox="0 0 600 600" className="h-full w-full overflow-visible">
        <defs>
          <filter id="cy-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="4" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="cy-blur8"><feGaussianBlur stdDeviation="12" /></filter>
          <filter id="cy-blur30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30" /></filter>
          <radialGradient id="cy-core" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".22" />
            <stop offset="55%" stopColor="#bfe9ff" stopOpacity=".08" />
            <stop offset="100%" stopColor="#bfe9ff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cy-body" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".16" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity=".04" />
          </linearGradient>
        </defs>

        {/* depth: blurred lights */}
        <g filter="url(#cy-blur30)">
          {BOKEH.map(([x, y, r, o], i) => <circle key={i} cx={x} cy={y} r={r} fill="#dff3ff" opacity={o} />)}
        </g>

        {/* network lines and nodes */}
        <g stroke="#ffffff" strokeOpacity=".22" strokeWidth="1" fill="none">
          <path d="M40 180 L140 120 L250 60 L330 20" /><path d="M140 120 L120 260 L40 330" />
          <path d="M560 120 L470 210 L570 300" /><path d="M470 210 L420 60" />
          <path d="M30 520 L150 470 L240 590" /><path d="M150 470 L60 420" />
          <path d="M580 500 L470 560 L360 600" /><path d="M470 560 L560 420" />
        </g>
        <g fill="#ffffff">
          {NODES.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" className="cy-node" style={{ animationDelay: `${i * 0.4}s` }} />)}
        </g>

        {/* floating digits */}
        <g fill="#ffffff" fontFamily="var(--font-plex), 'IBM Plex Mono', monospace" fontWeight="300">
          {DIGITS.map(([x, y, c, sz], i) => (
            <text key={i} x={x} y={y} fontSize={sz} className="cy-digit" style={{ animationDelay: `${(i * 0.7) % 5}s` }}>{c}</text>
          ))}
        </g>

        {/* rings: soft disc, segmented translucent band, thin bright line, dotted rings */}
        <circle cx="300" cy="300" r="260" fill="url(#cy-core)" />
        <circle cx="300" cy="300" r="230" fill="none" stroke="#ffffff" strokeOpacity=".1" strokeWidth="42" />
        <g className="cy-spin-slow">
          <circle cx="300" cy="300" r="230" fill="none" stroke="#ffffff" strokeOpacity=".16" strokeWidth="42" strokeDasharray="96 24" />
          <circle cx="300" cy="300" r="230" fill="none" stroke="#ffffff" strokeOpacity=".14" strokeWidth="42" strokeDasharray="60 300 120 245" />
        </g>
        <circle cx="300" cy="300" r="209" fill="none" stroke="#ffffff" strokeOpacity=".95" strokeWidth="3" filter="url(#cy-glow)" />
        <circle cx="300" cy="300" r="251" fill="none" stroke="#ffffff" strokeOpacity=".5" strokeWidth="1.5" />
        <g className="cy-spin">
          <circle cx="300" cy="300" r="258" fill="none" stroke="#ffffff" strokeOpacity=".85" strokeWidth="3.2" strokeLinecap="round" strokeDasharray="0.1 9" />
        </g>
        <g className="cy-spin-rev">
          <circle cx="300" cy="300" r="192" fill="none" stroke="#ffffff" strokeOpacity=".65" strokeWidth="2" strokeLinecap="round" strokeDasharray="0.1 7" />
        </g>
        <circle className="cy-ping" cx="300" cy="300" r="230" fill="none" stroke="#bff8ff" strokeWidth="2" />

        {/* lock */}
        <g filter="url(#cy-glow)" stroke="#ffffff" fill="none" strokeLinejoin="round" strokeLinecap="round">
          {/* shackle: thick band with an inner half-dome, closes every 4s */}
          <g className="cy-shackle">
            <path d="M222 292 L222 240 A78 78 0 0 1 378 240 L378 292 L344 292 L344 244 A44 44 0 0 0 256 244 L256 292 Z" strokeWidth="3" fill="#ffffff" fillOpacity=".08" />
            <path d="M268 262 A32 32 0 0 1 332 262 Z" strokeWidth="2.4" fill="#ffffff" fillOpacity=".1" />
            <g strokeWidth="1.5" strokeOpacity=".85">{SHACKLE_TRACES.map((d, i) => <path key={i} d={d} />)}</g>
          </g>
          {/* body */}
          <path d="M214 292 L386 292 Q396 292 396 302 L396 466 Q396 486 376 486 L224 486 Q204 486 204 466 L204 302 Q204 292 214 292 Z" strokeWidth="3.2" fill="url(#cy-body)" />
          {/* circuit traces */}
          <g strokeWidth="1.6" strokeOpacity=".9">
            {TRACES.map(([d], i) => <path key={i} d={d} />)}
          </g>
          <g fill="#ffffff" stroke="none">
            {TRACES.map(([, x, y], i) => <circle key={i} cx={x} cy={y} r="3.2" />)}
          </g>
        </g>
        {/* cyan pulses running along the traces */}
        <g strokeWidth="2.6" stroke="#9ff3ff" fill="none" strokeLinecap="round">
          {TRACES.map(([d], i) => <path key={i} d={d} className="cy-trace-in" style={{ animationDelay: `${(i * 0.37) % 4}s` }} />)}
        </g>
        {/* glowing keyhole with a soft bloom */}
        <g className="cy-lockglow">
          <circle cx="300" cy="388" r="70" fill="#ffffff" opacity=".28" filter="url(#cy-blur30)" />
          <circle cx="300" cy="380" r="30" fill="#ffffff" opacity=".55" filter="url(#cy-blur8)" />
        </g>
        <path d="M300 354 a20 20 0 1 1 -0.1 0 Z M290 390 L294 430 Q300 440 306 430 L310 390 Z" fill="#ffffff" filter="url(#cy-glow)" />
      </svg>
    </div>
  );
}

/** Columns of 0/1 falling behind the intro. Fixed strings so server and client render the same. */
const RAIN = Array.from({ length: 16 }, (_, i) => {
  let s = "";
  let x = (i + 1) * 9301;
  for (let j = 0; j < 48; j++) { x = (x * 49297 + 233280) % 1000003; s += x % 2 ? "1" : "0"; }
  return { s, dur: 9 + ((i * 7) % 10), delay: -((i * 3) % 10), op: 0.12 + ((i * 5) % 7) / 25 };
});

export function BinaryRain({ className = "" }: { className?: string }) {
  return (
    <div className={`cy-rain pointer-events-none absolute right-0 top-0 flex h-full justify-between ${className}`} aria-hidden="true">
      {RAIN.map((c, i) => (
        <span key={i} className="cy-col" style={{ animationDuration: `${c.dur}s`, animationDelay: `${c.delay}s`, opacity: c.op }}>{c.s}</span>
      ))}
    </div>
  );
}
