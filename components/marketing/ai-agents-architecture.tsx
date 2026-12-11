"use client";

import React, { useEffect, useId, useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BarChart3, Boxes, Briefcase, ClipboardList, HeartHandshake, LayoutGrid, Printer, Repeat, ShoppingCart, Store, Truck, Wrench, type LucideIcon } from "lucide-react";

/*
 * Isometric "Cytron cloud processor" architecture for the /ai-agents hero.
 * Pure SVG. Packets and pulses use SMIL (animateMotion / animate), so the
 * browser runs them off the React render loop, and one call
 * (svg.pauseAnimations) pauses everything offscreen or for reduced motion.
 * Only transform, opacity and stroke-dashoffset are animated.
 */

const VB_W = 1450;
const VB_H = 1000;
const ISO_W = 52; // screen x per iso grid unit
const ISO_H = 30; // screen y per iso grid unit

type Pt = [number, number];

/** Route between two screen points along the two isometric axes (circuit style). */
function isoRoute(from: Pt, to: Pt): string {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const a = (dx / ISO_W + dy / ISO_H) / 2; // along (+W, +H)
  const mid: Pt = [from[0] + a * ISO_W, from[1] + a * ISO_H];
  return `M${from[0].toFixed(1)} ${from[1].toFixed(1)} L${mid[0].toFixed(1)} ${mid[1].toFixed(1)} L${to[0].toFixed(1)} ${to[1].toFixed(1)}`;
}

const CORE: Pt = [725, 500];
const AGENT: Pt = [725, 392];
const PORT_IN: Pt = [575, 560];
const PORT_RIGHT: Pt = [875, 560];
const PORT_BOTTOM: Pt = [725, 655];

type NodeDef = {
  id: string;
  label: string;
  short?: string;
  compact: boolean; // shown on small screens
  at: Pt;
  from: Pt;
  icon: LucideIcon;
  kind: "in" | "system" | "team";
};

const NODES: NodeDef[] = [
  { id: "orders", label: "Website orders", short: "Website orders", compact: true, at: [235, 520], from: PORT_IN, icon: ShoppingCart, kind: "in" },
  { id: "starshipit", label: "Starshipit & your systems", short: "Starshipit", compact: true, at: [1215, 470], from: PORT_RIGHT, icon: Truck, kind: "system" },
  { id: "stock", label: "Stock levels", compact: true, at: [1150, 735], from: PORT_RIGHT, icon: BarChart3, kind: "system" },
  { id: "warehouse", label: "Warehouse organisation", compact: false, at: [1105, 245], from: PORT_RIGHT, icon: LayoutGrid, kind: "system" },
  { id: "print", label: "Print orders", compact: true, at: [330, 770], from: PORT_BOTTOM, icon: Printer, kind: "team" },
  { id: "count", label: "Stock count", compact: false, at: [700, 815], from: PORT_BOTTOM, icon: ClipboardList, kind: "team" },
  { id: "repeat", label: "Repetitive tasks", compact: false, at: [395, 215], from: AGENT, icon: Repeat, kind: "team" },
];

/**
 * Home page variant: the same Cytron server in the centre, one separate
 * workflow per kind of business around it. Positions sit on the isometric axes
 * from the processor ports, so each route is a clean circuit line. Order is
 * the order the six services light up while scrolling.
 */
export const SERVICE_NODE_COUNT = 6;
const SERVICE_NODES: NodeDef[] = [
  { id: "office", label: "Office / admin", short: "Office / admin", compact: true, at: [413, 212], from: AGENT, icon: Briefcase, kind: "system" },
  { id: "trade", label: "Trade", compact: true, at: [263, 380], from: PORT_IN, icon: Wrench, kind: "system" },
  { id: "wholesale", label: "Wholesale", compact: true, at: [315, 710], from: PORT_IN, icon: Boxes, kind: "system" },
  { id: "ecommerce", label: "E-commerce", compact: true, at: [1135, 710], from: PORT_RIGHT, icon: Store, kind: "system" },
  { id: "warehouse", label: "Warehouse / fulfilment", short: "Warehouse", compact: true, at: [1187, 380], from: PORT_RIGHT, icon: Truck, kind: "system" },
  { id: "ndis", label: "NDIS", compact: true, at: [1037, 212], from: AGENT, icon: HeartHandshake, kind: "system" },
];

const CYCLE = 6; // seconds per full loop
const INBOUND_BEGINS = [0, 2, 4];
const IN_TRAVEL = 0.32; // fraction of cycle an inbound packet travels
const OUT_TRAVEL = 0.3;

function outBegin(i: number) {
  // Staggered so the processor seems to hand work out continuously.
  return (2.2 + i * 0.75) % CYCLE;
}

function nodeArrival(n: NodeDef, i: number) {
  return n.kind === "in" ? 0 : outBegin(i) + OUT_TRAVEL * CYCLE;
}

const PURPLE = "#A444BC";
const LILAC = "#E4B0EA";
const PALE = "#F9D6F9";
const TEXT = "#D9D4F0";

function Pill({ x, y, text, fontSize }: { x: number; y: number; text: string; fontSize: number }) {
  const w = text.length * fontSize * 0.56 + fontSize * 1.6;
  const h = fontSize * 1.9;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill="#140a4a" fillOpacity={0.88} stroke="#ffffff" strokeOpacity={0.14} />
      <text x={0} y={fontSize * 0.36} textAnchor="middle" fontSize={fontSize} fontWeight={600} fill={TEXT} style={{ fontFamily: "inherit", letterSpacing: "0.01em" }}>
        {text}
      </text>
    </g>
  );
}

function IsoPad({ x, y, hw = 62, hh = 36, depth = 12, accent = PURPLE }: { x: number; y: number; hw?: number; hh?: number; depth?: number; accent?: string }) {
  return (
    <g>
      <path d={`M${x - hw} ${y} L${x} ${y + hh} L${x} ${y + hh + depth} L${x - hw} ${y + depth} Z`} fill="#160b52" />
      <path d={`M${x} ${y + hh} L${x + hw} ${y} L${x + hw} ${y + depth} L${x} ${y + hh + depth} Z`} fill="#0f0740" />
      <path d={`M${x} ${y - hh} L${x + hw} ${y} L${x} ${y + hh} L${x - hw} ${y} Z`} fill="#22126b" stroke={accent} strokeOpacity={0.55} />
    </g>
  );
}

function Node({ n, i, compact, fs: fsOverride, state = "on", onSelect }: { n: NodeDef; i: number; compact: boolean; fs?: number; state?: "on" | "off" | "current"; onSelect?: () => void }) {
  const [x, y] = n.at;
  const accent = n.kind === "team" ? PURPLE : n.kind === "in" ? LILAC : PALE;
  const Icon = n.icon;
  const arrive = nodeArrival(n, i);
  const showLabel = !compact || n.compact;
  const fs = fsOverride ?? (compact ? 30 : 18);
  const dimmed = state === "off";
  return (
    <g
      style={{ opacity: dimmed ? 0.28 : 1, transition: "opacity 0.4s ease", cursor: onSelect ? "pointer" : undefined }}
      onClick={onSelect}
      onKeyDown={onSelect ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(); } } : undefined}
      role={onSelect ? "button" : undefined}
      tabIndex={onSelect ? 0 : undefined}
      aria-label={onSelect ? n.label : undefined}
    >
      {onSelect && <ellipse cx={x} cy={y - 20} rx={100} ry={120} fill="transparent" />}
      <IsoPad x={x} y={y} accent={accent} />
      {state === "current" && <ellipse cx={x} cy={y} rx={74} ry={43} fill="none" stroke={PALE} strokeWidth={3} />}
      {/* soft pulse on receipt */}
      <ellipse cx={x} cy={y} rx={62} ry={36} fill="none" stroke={accent} strokeWidth={2} opacity={0}>
        <animate
          attributeName="opacity"
          values="0;0.85;0;0"
          keyTimes="0;0.04;0.16;1"
          dur={`${n.kind === "in" ? 2 : CYCLE}s`}
          begin={`${arrive.toFixed(2)}s`}
          repeatCount="indefinite"
        />
      </ellipse>
      <line x1={x} y1={y} x2={x} y2={y - 34} stroke={accent} strokeOpacity={0.5} />
      <circle cx={x} cy={y - 66} r={32} fill="#1b0f5c" stroke={accent} strokeOpacity={0.9} strokeWidth={1.5} />
      <Icon size={30} x={x - 15} y={y - 81} color={accent} strokeWidth={1.8} />
      {showLabel && <Pill x={x} y={y + (compact ? 78 : 64)} text={compact && n.short ? n.short : n.label} fontSize={fs} />}
    </g>
  );
}

function Packet({ path, begin, travel, color, checked, mode }: { path: string; begin: number; travel: number; color: string; checked: boolean; mode: "in" | "out" }) {
  const b = `${begin.toFixed(2)}s`;
  return (
    <g opacity={0}>
      <animate attributeName="opacity" values="0;1;1;0;0" keyTimes={`0;0.03;${(travel - 0.02).toFixed(3)};${travel.toFixed(3)};1`} dur={`${CYCLE}s`} begin={b} repeatCount="indefinite" />
      <animateMotion path={path} dur={`${CYCLE}s`} begin={b} repeatCount="indefinite" keyPoints="0;1;1" keyTimes={`0;${travel.toFixed(3)};1`} calcMode="linear" />
      {/* small isometric card */}
      <g transform="translate(0 -12)">
        <path d="M-22 0 L0 -13 L22 0 L0 13 Z" fill={color} fillOpacity={0.95} />
        <path d="M-22 0 L0 13 L0 17 L-22 4 Z" fill={color} fillOpacity={0.55} />
        <path d="M0 13 L22 0 L22 4 L0 17 Z" fill={color} fillOpacity={0.4} />
        {mode === "in" && <path d="M-10 -1 L6 -9 M-6 3 L10 -5" stroke="#0A0038" strokeOpacity={0.55} strokeWidth={2} strokeLinecap="round" />}
        {checked && <path d="M-7 0 L-2 4 L8 -4" fill="none" stroke="#0A0038" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />}
      </g>
    </g>
  );
}

function Processor({ ids }: { ids: { core: string; top: string; inner: string } }) {
  const [cx, cy] = CORE;
  const hw = 210;
  const hh = 121;
  const d = 58;
  const top = `M${cx} ${cy - hh} L${cx + hw} ${cy} L${cx} ${cy + hh} L${cx - hw} ${cy} Z`;
  const left = `M${cx - hw} ${cy} L${cx} ${cy + hh} L${cx} ${cy + hh + d} L${cx - hw} ${cy + d} Z`;
  const right = `M${cx} ${cy + hh} L${cx + hw} ${cy} L${cx + hw} ${cy + d} L${cx} ${cy + hh + d} Z`;
  const k = 0.6;
  const inner = `M${cx} ${cy - hh * k} L${cx + hw * k} ${cy} L${cx} ${cy + hh * k} L${cx - hw * k} ${cy} Z`;
  const pins: React.ReactNode[] = [];
  for (let t = 0.12; t < 0.95; t += 0.11) {
    const lx = cx - hw + t * hw;
    const ly = cy + d + t * hh;
    pins.push(<line key={`l${t}`} x1={lx} y1={ly} x2={lx - 15} y2={ly + 9} stroke={LILAC} strokeOpacity={0.55} strokeWidth={3} strokeLinecap="round" />);
    const rx = cx + t * hw;
    const ry = cy + hh + d - t * hh;
    pins.push(<line key={`r${t}`} x1={rx} y1={ry} x2={rx + 15} y2={ry + 9} stroke={LILAC} strokeOpacity={0.4} strokeWidth={3} strokeLinecap="round" />);
  }
  return (
    <g>
      <ellipse cx={cx} cy={cy + 40} rx={300} ry={170} fill={`url(#${ids.core})`} />
      <path d={left} fill="#2a1677" />
      <path d={right} fill="#1c0e59" />
      {pins}
      <path d={top} fill={`url(#${ids.top})`} stroke={LILAC} strokeOpacity={0.5} />
      <path d={inner} fill={`url(#${ids.inner})`} stroke={PALE} strokeOpacity={0.45} />
      {/* circuit traces on the die, drawn in the top-face plane */}
      <g transform={`matrix(0.866 0.5 -0.866 0.5 ${cx} ${cy})`} opacity={0.5}>
        {[-90, -54, -18, 18, 54, 90].map((v) => (
          <line key={v} x1={-110} y1={v} x2={110} y2={v} stroke={PALE} strokeOpacity={0.18} strokeWidth={1.2} />
        ))}
      </g>
      {/* cloud mark lying on the chip */}
      <g transform={`matrix(0.866 0.5 -0.866 0.5 ${cx} ${cy + 6})`}>
        <path
          d="M-46 22 H40 A26 26 0 0 0 36 -30 A36 36 0 0 0 -32 -22 A24 24 0 0 0 -46 22 Z"
          fill="#0A0038"
          fillOpacity={0.55}
          stroke={PALE}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      </g>
    </g>
  );
}

function LeadAgent() {
  const [x, y] = AGENT;
  return (
    <g>
      <line x1={x} y1={CORE[1]} x2={x} y2={y + 40} stroke={LILAC} strokeOpacity={0.6} strokeDasharray="3 5" />
      <circle cx={x} cy={y} r={40} fill="none" stroke={LILAC} strokeWidth={2} opacity={0.6}>
        <animate attributeName="r" values="40;74" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.6;0" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx={x} cy={y} r={40} fill="#2b157a" stroke={PALE} strokeWidth={2} />
      <circle cx={x} cy={y - 10} r={11} fill={PALE} />
      <path d={`M${x - 20} ${y + 24} A20 18 0 0 1 ${x + 20} ${y + 24}`} fill={PALE} />
      {/* check beat: tick pops each time an inbound order is validated */}
      <g transform={`translate(${x + 44} ${y - 34})`} opacity={0}>
        <animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;0.06;0.3;0.42;1" dur="2s" begin={`${(IN_TRAVEL * CYCLE).toFixed(2)}s`} repeatCount="indefinite" />
        <circle r={16} fill={PALE} />
        <path d="M-7 0 L-2 5 L8 -5" fill="none" stroke="#0A0038" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
}

function Grid() {
  const lines: React.ReactNode[] = [];
  const step = ISO_W * 2;
  for (let i = -20; i <= 20; i++) {
    const x0 = CORE[0] + i * step;
    // lines along +slope and -slope through x0 on the core row
    lines.push(<line key={`a${i}`} x1={x0 - 1200} y1={CORE[1] - (1200 * ISO_H) / ISO_W} x2={x0 + 1200} y2={CORE[1] + (1200 * ISO_H) / ISO_W} />);
    lines.push(<line key={`b${i}`} x1={x0 - 1200} y1={CORE[1] + (1200 * ISO_H) / ISO_W} x2={x0 + 1200} y2={CORE[1] - (1200 * ISO_H) / ISO_W} />);
  }
  return (
    <g stroke="#ffffff" strokeOpacity={0.045} strokeWidth={1}>
      {lines}
    </g>
  );
}

export default function HeroArchitecture({
  reduced,
  fine,
  compact = false,
  className = "",
  variant = "agents",
  active = SERVICE_NODE_COUNT,
  paused = false,
  onSelectService,
}: {
  reduced: boolean;
  fine: boolean;
  compact?: boolean;
  className?: string;
  /** "agents" is the /ai-agents diagram; "services" is the home page one. */
  variant?: "agents" | "services";
  /** services only: index of the current service (-1 none yet, SERVICE_NODE_COUNT all lit). */
  active?: number;
  /** Hold the SMIL animation (off-screen, reduced motion, or while the home hero is not playing). */
  paused?: boolean;
  /** services only: the home hero jumps to this service when a node is clicked. */
  onSelectService?: (index: number) => void;
}) {
  const uid = useId().replace(/:/g, "");
  const gCore = `arch-core-glow-${uid}`;
  const gTop = `arch-top-${uid}`;
  const gInner = `arch-inner-${uid}`;
  const services = variant === "services";
  const wrapRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  // Pause SMIL offscreen; reduced motion shows one composed frame.
  useEffect(() => {
    const svg = svgRef.current;
    const wrap = wrapRef.current;
    if (!svg || !wrap) return;
    if (reduced) {
      svg.pauseAnimations();
      try {
        svg.setCurrentTime(3.05);
      } catch {}
      return;
    }
    if (paused) {
      svg.pauseAnimations();
      try {
        svg.setCurrentTime(3.05);
      } catch {}
      return;
    }
    svg.unpauseAnimations();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()), { threshold: 0 });
    io.observe(wrap);
    return () => io.disconnect();
  }, [reduced, paused]);

  // Gentle mouse tilt of the whole stage (fine pointer only).
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.7 });
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.7 });
  const rotateY = useTransform(sx, (v) => v * 4);
  const rotateX = useTransform(sy, (v) => v * -3);
  useEffect(() => {
    const host = wrapRef.current?.closest("[data-arch-host]") as HTMLElement | null;
    if (!host || !fine || reduced) {
      px.set(0);
      py.set(0);
      return;
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      px.set(((e.clientX - r.left) / r.width) * 2 - 1);
      py.set(((e.clientY - r.top) / r.height) * 2 - 1);
    };
    const leave = () => {
      px.set(0);
      py.set(0);
    };
    host.addEventListener("pointermove", move);
    host.addEventListener("pointerleave", leave);
    return () => {
      host.removeEventListener("pointermove", move);
      host.removeEventListener("pointerleave", leave);
    };
  }, [fine, reduced, px, py]);

  const nodes = (services ? SERVICE_NODES : NODES).map((n, i) => ({ n, i, path: n.kind === "in" ? isoRoute(n.at, n.from) : isoRoute(n.from, n.at) }));
  const viewBox = compact ? "110 90 1230 880" : `0 0 ${VB_W} ${VB_H}`;

  return (
    <div
      ref={wrapRef}
      className={`relative h-full w-full overflow-hidden bg-[#0A0038] ${className}`}
      data-arch
      role={services ? "group" : "img"}
      aria-label={
        services
          ? "How Cytron works: one Cytron cloud processor in the centre, with a separate workflow for each kind of business, running independently: office and admin, trade, wholesale, e-commerce, warehouse and fulfilment, and NDIS. Select a service to read how Cytron automation handles it."
          : "How Cytron works: website orders flow into the Cytron cloud processor, where the lead agent checks them and sends them to Starshipit and your systems, updates stock levels and warehouse organisation, and hands print orders, stock counts and repetitive tasks to each team."
      }
    >
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,#24106a_0%,#0A0038_70%)]" aria-hidden="true" />
      <motion.div className="absolute inset-0" style={{ rotateX, rotateY, transformPerspective: 1400 }}>
        <svg ref={svgRef} viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className="h-full w-full" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id={gCore} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={PURPLE} stopOpacity={0.38} />
              <stop offset="100%" stopColor={PURPLE} stopOpacity={0} />
            </radialGradient>
            <linearGradient id={gTop} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#3a1f95" />
              <stop offset="100%" stopColor="#24116b" />
            </linearGradient>
            <linearGradient id={gInner} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={PURPLE} stopOpacity={0.9} />
              <stop offset="100%" stopColor="#4a2399" stopOpacity={0.9} />
            </linearGradient>
          </defs>

          <Grid />

          {/* circuit routes with a slow flowing dash */}
          {nodes.map(({ n, i, path }) => {
            const off = services && i > active;
            return (
              <g key={`r-${n.id}`} style={{ opacity: off ? 0.25 : 1, transition: "opacity 0.4s ease" }}>
                <path d={path} fill="none" stroke={n.kind === "team" ? PURPLE : LILAC} strokeOpacity={0.35} strokeWidth={2} />
                <path d={path} fill="none" stroke={n.kind === "team" ? PURPLE : PALE} strokeOpacity={0.55} strokeWidth={2} strokeDasharray="6 22">
                  <animate attributeName="stroke-dashoffset" from="56" to="0" dur="1.6s" repeatCount="indefinite" />
                </path>
              </g>
            );
          })}

          <Processor ids={{ core: gCore, top: gTop, inner: gInner }} />

          {/* inbound orders (the /ai-agents diagram only) */}
          {!services &&
            INBOUND_BEGINS.map((b) => (
              <Packet key={`in-${b}`} path={nodes[0].path} begin={b} travel={IN_TRAVEL} color={LILAC} checked={false} mode="in" />
            ))}

          {/* outbound: checked orders to systems, tasks to teams. On the home page a
              service's packets only run once that service has lit up. */}
          {nodes
            .filter(({ n }) => n.kind !== "in")
            .map(({ n, i, path }) => (
              <g key={`out-${n.id}`} style={services ? { opacity: i <= active ? 1 : 0, transition: "opacity 0.4s ease" } : undefined}>
                <Packet path={path} begin={outBegin(i)} travel={OUT_TRAVEL} color={n.kind === "team" ? PURPLE : PALE} checked={n.kind === "system"} mode="out" />
              </g>
            ))}

          {nodes.map(({ n, i }) => (
            <Node
              key={n.id}
              n={n}
              i={i}
              compact={compact}
              fs={services ? (compact ? 36 : 20) : undefined}
              state={services ? (i > active ? "off" : i === active ? "current" : "on") : "on"}
              onSelect={services && onSelectService ? () => onSelectService(i) : undefined}
            />
          ))}

          <LeadAgent />
          <Pill x={AGENT[0]} y={AGENT[1] - (compact ? 80 : 68)} text={compact ? "Lead agent" : "Cytron lead agent"} fontSize={services ? (compact ? 36 : 20) : compact ? 30 : 18} />
          <Pill x={CORE[0]} y={CORE[1] + 121 + 58 + (compact ? 50 : 40)} text="Cytron cloud processor" fontSize={services ? (compact ? 36 : 20) : compact ? 30 : 18} />
        </svg>
      </motion.div>
    </div>
  );
}
