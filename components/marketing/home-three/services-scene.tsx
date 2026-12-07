"use client";

/*
 * Home hero — real-time 3D version of the services diagram (comparison
 * variant). One Cytron cloud processor chip in the centre, six service
 * tiles around it, animated data flowing chip → service. The lit service
 * pulses and the camera eases a little toward it; the mouse adds a gentle
 * parallax. Loaded lazily (next/dynamic, ssr:false) by ServicesStage3D,
 * which keeps the SVG diagram as the fallback.
 *
 * No strong glow: no bloom/post-processing, emissive is kept low.
 */

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei/web/Html.js";
import { RoundedBox } from "@react-three/drei/core/RoundedBox.js";
import { Environment } from "@react-three/drei/core/Environment.js";
import { Lightformer } from "@react-three/drei/core/Lightformer.js";
import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor.js";
import { Boxes, Briefcase, HeartHandshake, Store, Truck, Wrench, type LucideIcon } from "lucide-react";

const VIOLET = "#6d3ae0";
const PURPLE = "#A444BC";
const LILAC = "#E4B0EA";
const PALE = "#F9D6F9";

type Service = { id: string; label: string; short?: string; icon: LucideIcon; at: [number, number] };

/** Same order and rough layout as the SVG: office/trade/wholesale left, e-commerce/warehouse/NDIS right. */
const SERVICES: Service[] = [
  { id: "office", label: "Office / admin", icon: Briefcase, at: [-1.85, -2.25] },
  { id: "trade", label: "Trade", icon: Wrench, at: [-3.35, -0.2] },
  { id: "wholesale", label: "Wholesale", icon: Boxes, at: [-2.2, 2.15] },
  { id: "ecommerce", label: "E-commerce", icon: Store, at: [2.2, 2.15] },
  { id: "warehouse", label: "Warehouse / fulfilment", short: "Warehouse", icon: Truck, at: [3.35, -0.2] },
  { id: "ndis", label: "NDIS", icon: HeartHandshake, at: [1.85, -2.25] },
];
export const SCENE_SERVICE_COUNT = SERVICES.length;

const CAM_BASE = new THREE.Vector3(0, 7.3, 8.5);
const PACKETS_PER_LINE = 3;

/** Label texture for the chip's top plate (system font, no network). */
function useChipTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const g = c.getContext("2d")!;
    const grad = g.createLinearGradient(0, 0, 512, 512);
    grad.addColorStop(0, "#2a1577");
    grad.addColorStop(1, "#160b4f");
    g.fillStyle = grad;
    g.fillRect(0, 0, 512, 512);
    g.strokeStyle = "rgba(228,176,234,0.10)";
    g.lineWidth = 2;
    for (let i = 32; i < 512; i += 32) {
      g.beginPath();
      g.moveTo(i, 0);
      g.lineTo(i, 512);
      g.stroke();
      g.beginPath();
      g.moveTo(0, i);
      g.lineTo(512, i);
      g.stroke();
    }
    g.strokeStyle = "rgba(249,214,249,0.55)";
    g.lineWidth = 3;
    g.strokeRect(56, 56, 400, 400);
    g.fillStyle = "#F9D6F9";
    g.textAlign = "center";
    g.textBaseline = "middle";
    g.font = "600 76px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif";
    g.fillText("CYTRON", 256, 236);
    g.fillStyle = "rgba(217,212,240,0.85)";
    g.font = "500 30px ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif";
    g.fillText("CLOUD SERVER", 256, 306);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  }, []);
}

function Chip({ activeRef }: { activeRef: React.MutableRefObject<number> }) {
  const tex = useChipTexture();
  const group = useRef<THREE.Group>(null);
  const plate = useRef<THREE.MeshStandardMaterial>(null);
  // Pins along the four sides, one instanced mesh.
  const pins = useMemo(() => {
    const out: [number, number, number, number][] = [];
    const n = 7;
    for (let i = 0; i < n; i++) {
      const t = -0.9 + (1.8 * i) / (n - 1);
      out.push([t, 1.32, 0, 0], [t, -1.32, 0, 0], [1.32, t, Math.PI / 2, 0], [-1.32, t, Math.PI / 2, 0]);
    }
    return out;
  }, []);
  const pinRef = useRef<THREE.InstancedMesh>(null);
  useEffect(() => {
    const m = pinRef.current;
    if (!m) return;
    const o = new THREE.Object3D();
    pins.forEach(([x, z, ry], i) => {
      o.position.set(x, 0.02, z);
      o.rotation.set(0, ry, 0);
      o.updateMatrix();
      m.setMatrixAt(i, o.matrix);
    });
    m.instanceMatrix.needsUpdate = true;
  }, [pins]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    if (group.current) group.current.position.y = Math.sin(t * 0.9) * 0.04;
    // The chip itself is "lit" at the intro (-1) and when everything is on (6).
    const a = activeRef.current;
    const focus = a < 0 || a >= SCENE_SERVICE_COUNT ? 1 : 0.35;
    if (plate.current) {
      const target = 0.18 + focus * 0.22 + Math.sin(t * 2.2) * 0.04 * focus;
      plate.current.emissiveIntensity = THREE.MathUtils.damp(plate.current.emissiveIntensity, target, 4, dt);
    }
  });

  return (
    <group ref={group}>
      {/* Base slab: metallic/glassy violet with a bevel */}
      <RoundedBox args={[2.5, 0.42, 2.5]} radius={0.12} smoothness={4} position={[0, 0.21, 0]} castShadow>
        <meshPhysicalMaterial color={VIOLET} metalness={0.75} roughness={0.22} clearcoat={1} clearcoatRoughness={0.15} envMapIntensity={1.1} />
      </RoundedBox>
      {/* Top inlay with the label */}
      <RoundedBox args={[1.9, 0.12, 1.9]} radius={0.05} smoothness={3} position={[0, 0.47, 0]}>
        <meshPhysicalMaterial color="#1b0f5c" metalness={0.4} roughness={0.35} clearcoat={0.6} />
      </RoundedBox>
      <mesh position={[0, 0.535, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[1.78, 1.78]} />
        <meshStandardMaterial ref={plate} map={tex} emissiveMap={tex} emissive="#ffffff" emissiveIntensity={0.3} roughness={0.5} metalness={0.2} />
      </mesh>
      <instancedMesh ref={pinRef} args={[undefined, undefined, pins.length]}>
        <boxGeometry args={[0.1, 0.06, 0.26]} />
        <meshStandardMaterial color={LILAC} metalness={0.9} roughness={0.3} />
      </instancedMesh>
    </group>
  );
}

function curveFor(at: [number, number]) {
  const end = new THREE.Vector3(at[0], 0.16, at[1]);
  const dir = end.clone().setY(0).normalize();
  const start = dir.clone().multiplyScalar(1.35).setY(0.2);
  const mid = start.clone().lerp(end, 0.5).setY(0.85);
  return new THREE.QuadraticBezierCurve3(start, mid, end);
}

/** Flow lines (plain THREE.Line, cheap) + travelling packets (one instanced mesh). */
function Flows({ activeRef }: { activeRef: React.MutableRefObject<number> }) {
  const curves = useMemo(() => SERVICES.map((s) => curveFor(s.at)), []);
  const lines = useMemo(
    () =>
      curves.map((c) => {
        const geo = new THREE.BufferGeometry().setFromPoints(c.getPoints(48));
        const mat = new THREE.LineBasicMaterial({ color: LILAC, transparent: true, opacity: 0.22 });
        return new THREE.Line(geo, mat);
      }),
    [curves],
  );
  const packets = useRef<THREE.InstancedMesh>(null);
  const tmp = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const levels = useRef(SERVICES.map(() => 0.3));

  useEffect(() => () => lines.forEach((l) => { l.geometry.dispose(); (l.material as THREE.Material).dispose(); }), [lines]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const a = activeRef.current;
    const m = packets.current;
    curves.forEach((c, i) => {
      const on = a >= SCENE_SERVICE_COUNT || a === i;
      const done = a > i;
      const target = on ? 1 : done ? 0.45 : 0.18;
      levels.current[i] = THREE.MathUtils.damp(levels.current[i], target, 5, dt);
      const lv = levels.current[i];
      (lines[i].material as THREE.LineBasicMaterial).opacity = 0.12 + lv * 0.6;
      if (!m) return;
      const speed = 0.18 + lv * 0.32;
      for (let k = 0; k < PACKETS_PER_LINE; k++) {
        const u = (t * speed + k / PACKETS_PER_LINE + i * 0.13) % 1;
        c.getPointAt(u, tmp.position);
        const s = 0.035 + lv * 0.045;
        tmp.scale.setScalar(s * (0.6 + Math.sin(u * Math.PI) * 0.6));
        tmp.updateMatrix();
        const idx = i * PACKETS_PER_LINE + k;
        m.setMatrixAt(idx, tmp.matrix);
        color.set(PALE).multiplyScalar(0.35 + lv * 0.65);
        m.setColorAt(idx, color);
      }
    });
    if (m) {
      m.instanceMatrix.needsUpdate = true;
      if (m.instanceColor) m.instanceColor.needsUpdate = true;
    }
  });

  return (
    <group>
      {lines.map((l, i) => (
        <primitive key={i} object={l} />
      ))}
      <instancedMesh ref={packets} args={[undefined, undefined, SERVICES.length * PACKETS_PER_LINE]}>
        <sphereGeometry args={[1, 12, 12]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
    </group>
  );
}

function ServiceTile({
  s,
  i,
  activeRef,
  active,
  compactLabels,
  onSelect,
}: {
  s: Service;
  i: number;
  activeRef: React.MutableRefObject<number>;
  active: number;
  compactLabels: boolean;
  onSelect?: (i: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const top = useRef<THREE.MeshPhysicalMaterial>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ringMat = useRef<THREE.MeshBasicMaterial>(null);
  const lift = useRef(0);
  const glow = useRef(0);
  const Icon = s.icon;
  const isOn = active === i || active >= SCENE_SERVICE_COUNT;
  const isCurrent = active === i;

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const a = activeRef.current;
    const cur = a === i;
    const on = cur || a >= SCENE_SERVICE_COUNT;
    lift.current = THREE.MathUtils.damp(lift.current, cur ? 0.22 : on ? 0.08 : 0, 5, dt);
    glow.current = THREE.MathUtils.damp(glow.current, cur ? 1 : on ? 0.55 : a > i ? 0.2 : 0, 5, dt);
    if (group.current) {
      group.current.position.y = lift.current + (cur ? Math.sin(t * 3) * 0.025 : 0);
      const sc = 1 + (cur ? 0.04 + Math.sin(t * 3) * 0.025 : 0);
      group.current.scale.setScalar(sc);
    }
    if (top.current) top.current.emissiveIntensity = 0.04 + glow.current * 0.2;
    if (ring.current && ringMat.current) {
      const p = (t * 0.6) % 1;
      ring.current.scale.setScalar(1 + p * 0.9);
      ringMat.current.opacity = cur ? (1 - p) * 0.45 : 0;
    }
  });

  const label = compactLabels && s.short ? s.short : s.label;
  const showLabel = !compactLabels || isCurrent;

  return (
    <group position={[s.at[0], 0, s.at[1]]}>
      <group ref={group}>
        <RoundedBox args={[1.25, 0.26, 1.25]} radius={0.08} smoothness={3} position={[0, 0.13, 0]}>
          <meshPhysicalMaterial
            ref={top}
            color="#20126a"
            emissive={PURPLE}
            emissiveIntensity={0.05}
            metalness={0.55}
            roughness={0.3}
            clearcoat={0.8}
            clearcoatRoughness={0.2}
          />
        </RoundedBox>
        <mesh position={[0, 0.268, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.36, 0.4, 48]} />
          <meshBasicMaterial color={LILAC} transparent opacity={0.55} toneMapped={false} />
        </mesh>
        <Html position={[0, 0.95, 0]} center zIndexRange={[20, 0]} style={{ pointerEvents: onSelect ? "auto" : "none" }}>
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => onSelect?.(i)}
            className="group flex select-none flex-col items-center gap-1.5 outline-none"
            style={{ cursor: onSelect ? "pointer" : "default" }}
          >
            <span
              className="grid place-items-center rounded-full border transition-colors duration-300"
              style={{
                width: compactLabels ? 30 : 42,
                height: compactLabels ? 30 : 42,
                background: isOn ? "rgba(43,21,122,0.92)" : "rgba(20,10,74,0.85)",
                borderColor: isOn ? PALE : "rgba(228,176,234,0.45)",
              }}
            >
              <Icon size={compactLabels ? 15 : 20} color={isOn ? PALE : LILAC} strokeWidth={1.8} />
            </span>
            {showLabel && (
              <span
                className="whitespace-nowrap rounded-full border px-2.5 py-0.5 font-medium transition-colors duration-300"
                style={{
                  fontSize: compactLabels ? 10 : 12.5,
                  background: "rgba(20,10,74,0.88)",
                  color: isOn ? "#ffffff" : "#D9D4F0",
                  borderColor: isOn ? "rgba(249,214,249,0.5)" : "rgba(255,255,255,0.14)",
                }}
              >
                {label}
              </span>
            )}
          </button>
        </Html>
      </group>
      <mesh ref={ring} position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.78, 0.82, 64]} />
        <meshBasicMaterial ref={ringMat} color={LILAC} transparent opacity={0} toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
}

/** Low-end guard: if the first ~3 s of frames average under 24 fps, hand back to the SVG. */
function FpsGuard({ onFail, enabled }: { onFail?: () => void; enabled: boolean }) {
  const acc = useRef({ t: 0, n: 0, done: false, skip: 20 });
  useFrame((_, dt) => {
    const a = acc.current;
    if (!enabled || a.done) return;
    if (a.skip > 0) {
      a.skip--; // ignore shader-compile frames
      return;
    }
    a.t += Math.min(dt, 0.5);
    a.n++;
    if (a.t >= 3) {
      a.done = true;
      if (a.n / a.t < 24) onFail?.();
    }
  });
  return null;
}

/** Camera eases a little toward the lit service, plus mouse parallax. */
function CameraRig({ activeRef, pointer }: { activeRef: React.MutableRefObject<number>; pointer: React.MutableRefObject<[number, number]> }) {
  const { camera, size } = useThree();
  const look = useMemo(() => new THREE.Vector3(0, 0, -0.3), []);
  const want = useMemo(() => new THREE.Vector3(), []);
  const wantLook = useMemo(() => new THREE.Vector3(), []);
  const narrow = size.width < 640;
  useFrame((_, dt) => {
    const a = activeRef.current;
    const s = a >= 0 && a < SCENE_SERVICE_COUNT ? SERVICES[a] : null;
    const fx = s ? s.at[0] : 0;
    const fz = s ? s.at[1] : 0;
    const [px, py] = pointer.current;
    const base = narrow ? 1.08 : 1;
    want.set(CAM_BASE.x * base + fx * 0.16 * (narrow ? 0.5 : 1) + px * 0.55, CAM_BASE.y * base - py * 0.35, CAM_BASE.z * base + fz * 0.14);
    const k = narrow ? 0.5 : 1;
    wantLook.set(fx * 0.12 * k, 0, -0.3 + fz * 0.1 * k);
    camera.position.x = THREE.MathUtils.damp(camera.position.x, want.x, 2.2, dt);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, want.y, 2.2, dt);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, want.z, 2.2, dt);
    look.x = THREE.MathUtils.damp(look.x, wantLook.x, 2.2, dt);
    look.z = THREE.MathUtils.damp(look.z, wantLook.z, 2.2, dt);
    camera.lookAt(look);
  });
  return null;
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <circleGeometry args={[6.5, 64]} />
      <meshStandardMaterial color="#120848" metalness={0.2} roughness={0.9} transparent opacity={0.55} />
    </mesh>
  );
}

function Grid() {
  const g = useMemo(() => {
    const grid = new THREE.GridHelper(14, 28, "#3a2a8a", "#2a1c70");
    const mats = Array.isArray(grid.material) ? grid.material : [grid.material];
    mats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.22;
      m.depthWrite = false;
    });
    return grid;
  }, []);
  return <primitive object={g} position={[0, 0, 0]} />;
}

function Scene({
  active,
  compactLabels,
  onSelect,
  pointer,
}: {
  active: number;
  compactLabels: boolean;
  onSelect?: (i: number) => void;
  pointer: React.MutableRefObject<[number, number]>;
}) {
  const activeRef = useRef(active);
  activeRef.current = active;
  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 8, 5]} intensity={1.1} color="#f2e8ff" />
      <pointLight position={[-5, 3, -3]} intensity={9} color={PURPLE} distance={14} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.2} color="#c9b6ff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#E4B0EA" position={[-5, 2, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#6d3ae0" position={[5, 1, -2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
      </Environment>
      <Floor />
      <Grid />
      <Chip activeRef={activeRef} />
      <Flows activeRef={activeRef} />
      {SERVICES.map((s, i) => (
        <ServiceTile key={s.id} s={s} i={i} activeRef={activeRef} active={active} compactLabels={compactLabels} onSelect={onSelect} />
      ))}
      <CameraRig activeRef={activeRef} pointer={pointer} />
    </>
  );
}

export default function ServicesScene({
  active,
  playing,
  fine,
  compactLabels,
  onSelect,
  onReady,
  onFail,
  guard = true,
}: {
  active: number;
  /** Run the low-fps guard (off with ?three=1 for testing). */
  guard?: boolean;
  /** false = off-screen / hidden tab: the render loop stops. */
  playing: boolean;
  fine: boolean;
  compactLabels: boolean;
  onSelect?: (i: number) => void;
  onReady?: () => void;
  /** Called if the device can't hold a steady frame rate. */
  onFail?: () => void;
}) {
  const pointer = useRef<[number, number]>([0, 0]);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fine) return;
    const el = host.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 2 - 1;
      const y = ((e.clientY - r.top) / r.height) * 2 - 1;
      pointer.current = [Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y))];
    };
    const onLeave = () => (pointer.current = [0, 0]);
    window.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, [fine]);

  return (
    <div ref={host} className="absolute inset-0">
      <Canvas
        frameloop={playing ? "always" : "never"}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true, powerPreference: "default", failIfMajorPerformanceCaveat: true }}
        camera={{ fov: 34, position: CAM_BASE.toArray() as [number, number, number], near: 0.1, far: 60 }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          onReady?.();
        }}
        style={{ touchAction: "pan-y" }}
      >
        <PerformanceMonitor flipflops={3} onFallback={() => guard && onFail?.()}>
          <Scene active={active} compactLabels={compactLabels} onSelect={onSelect} pointer={pointer} />
          <FpsGuard enabled={guard} onFail={onFail} />
        </PerformanceMonitor>
      </Canvas>
    </div>
  );
}
