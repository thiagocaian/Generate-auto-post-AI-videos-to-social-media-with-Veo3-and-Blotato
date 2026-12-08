"use client";

/*
 * Home scroll story — real-time 3D services scene (comparison variant).
 * One Cytron cloud processor chip in the centre and six glass service
 * tiles around it. The camera travels a CatmullRom path, one stop per
 * chapter, driven by the scrub-smoothed scroll progress and eased toward
 * it every frame. Only the lit service's line carries data.
 *
 * Cost control:
 *  - glass: MeshTransmissionMaterial fed by ONE shared 256 px buffer
 *    (rendered once per frame for all six tiles), 4 samples;
 *  - ContactShadows rendered once (frames=1);
 *  - lines in one LineSegments and data particles in one Points — two
 *    draw calls for all flows;
 *  - AdaptiveDpr: resolution drops while the camera is moving;
 *  - tier 1 (phones): opaque env-reflective tiles, no MSAA, fewer
 *    particles, no bloom.
 * No strong glow: emissive stays low; bloom (desktop only) is subtle.
 */

import React, { Suspense, lazy, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei/web/Html.js";
import { RoundedBox } from "@react-three/drei/core/RoundedBox.js";
import { Environment } from "@react-three/drei/core/Environment.js";
import { Lightformer } from "@react-three/drei/core/Lightformer.js";
import { PerformanceMonitor } from "@react-three/drei/core/PerformanceMonitor.js";
import { AdaptiveDpr } from "@react-three/drei/core/AdaptiveDpr.js";
import { ContactShadows } from "@react-three/drei/core/ContactShadows.js";
import { MeshTransmissionMaterial } from "@react-three/drei/core/MeshTransmissionMaterial.js";
import { useFBO } from "@react-three/drei/core/Fbo.js";
import { Boxes, Briefcase, HeartHandshake, Store, Truck, Wrench, type LucideIcon } from "lucide-react";

const SceneEffects = lazy(() => import("./scene-effects"));

const VIOLET = "#6d3ae0";
const PURPLE = "#A444BC";
const LILAC = "#C9CAFF"; // logo periwinkle (lib/brand.ts)
const PALE = "#FFFFFF"; // logo white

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

type Tier = 1 | 2;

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
    // While a service has the focus, the chip's label plate steps right back
    // so it never competes with the chapter copy.
    const focus = a < 0 || a >= SCENE_SERVICE_COUNT ? 1 : 0;
    if (plate.current) {
      const target = 0.04 + focus * 0.36 + Math.sin(t * 2.2) * 0.04 * focus;
      plate.current.emissiveIntensity = THREE.MathUtils.damp(plate.current.emissiveIntensity, target, 4, dt);
      const c = THREE.MathUtils.damp(plate.current.color.r, 0.35 + focus * 0.65, 4, dt);
      plate.current.color.setRGB(c, c, c);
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

/* ------------------------------------------------------------------ */
/* Flows: lines (one LineSegments) + data particles (one Points).      */
/* ------------------------------------------------------------------ */

function curveFor(at: [number, number]) {
  const end = new THREE.Vector3(at[0], 0.2, at[1]);
  const dir = end.clone().setY(0).normalize();
  const start = dir.clone().multiplyScalar(1.35).setY(0.24);
  const mid = start.clone().lerp(end, 0.5).setY(0.85);
  return new THREE.QuadraticBezierCurve3(start, mid, end);
}

function useDotTexture() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 64;
    const g = c.getContext("2d")!;
    const r = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    r.addColorStop(0, "rgba(255,255,255,1)");
    r.addColorStop(0.35, "rgba(255,255,255,0.75)");
    r.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = r;
    g.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }, []);
}

const LINE_SEGS = 40;

function Flows({ activeRef, perLine }: { activeRef: React.MutableRefObject<number>; perLine: number }) {
  const curves = useMemo(() => SERVICES.map((s) => curveFor(s.at)), []);
  const dot = useDotTexture();
  const levels = useRef(SERVICES.map(() => 0));
  const seeds = useMemo(() => Array.from({ length: SERVICES.length * perLine }, (_, i) => ((i * 0.618034) % 1) * 0.9), [perLine]);

  const lineGeo = useMemo(() => {
    const pos: number[] = [];
    curves.forEach((c) => {
      const pts = c.getPoints(LINE_SEGS);
      for (let k = 0; k < LINE_SEGS; k++) pos.push(pts[k].x, pts[k].y, pts[k].z, pts[k + 1].x, pts[k + 1].y, pts[k + 1].z);
    });
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(pos.length), 3));
    return g;
  }, [curves]);

  const pointGeo = useMemo(() => {
    const n = SERVICES.length * perLine;
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(new Float32Array(n * 3), 3));
    return g;
  }, [perLine]);

  useEffect(() => () => { lineGeo.dispose(); pointGeo.dispose(); dot.dispose(); }, [lineGeo, pointGeo, dot]);

  const lilac = useMemo(() => new THREE.Color(LILAC), []);
  const pale = useMemo(() => new THREE.Color(PALE), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const a = activeRef.current;
    const lc = lineGeo.getAttribute("color") as THREE.BufferAttribute;
    const pp = pointGeo.getAttribute("position") as THREE.BufferAttribute;
    const pc = pointGeo.getAttribute("color") as THREE.BufferAttribute;
    curves.forEach((c, i) => {
      // Only the current service's line is lit; all of them softly at the close.
      const target = a === i ? 1 : a >= SCENE_SERVICE_COUNT ? 0.5 : 0;
      levels.current[i] = THREE.MathUtils.damp(levels.current[i], target, 4, dt);
      const lv = levels.current[i];
      const li = 0.1 + lv * 0.75;
      for (let k = 0; k < LINE_SEGS * 2; k++) {
        const idx = i * LINE_SEGS * 2 + k;
        lc.setXYZ(idx, lilac.r * li, lilac.g * li, lilac.b * li);
      }
      const speed = 0.16 + lv * 0.22;
      for (let k = 0; k < perLine; k++) {
        const idx = i * perLine + k;
        const u = (t * speed + k / perLine + seeds[idx] * 0.08) % 1;
        c.getPointAt(u, tmp);
        pp.setXYZ(idx, tmp.x, tmp.y, tmp.z);
        // Fade in/out at the ends of the line; invisible when the line is off.
        const f = lv * Math.sin(u * Math.PI) * (0.55 + seeds[idx] * 0.5);
        pc.setXYZ(idx, pale.r * f, pale.g * f, pale.b * f);
      }
    });
    lc.needsUpdate = true;
    pp.needsUpdate = true;
    pc.needsUpdate = true;
  });

  return (
    <group>
      <lineSegments geometry={lineGeo}>
        <lineBasicMaterial vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
      </lineSegments>
      <points geometry={pointGeo} frustumCulled={false}>
        <pointsMaterial
          map={dot}
          size={perLine > 20 ? 0.12 : 0.15}
          sizeAttenuation
          vertexColors
          transparent
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          toneMapped={false}
        />
      </points>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Glass: one shared low-res buffer for all six transmission tiles.    */
/* ------------------------------------------------------------------ */

type GlassRegistry = React.MutableRefObject<Set<THREE.Object3D>>;

function useGlassBuffer(enabled: boolean, registry: GlassRegistry, toneRef: React.MutableRefObject<THREE.Color>) {
  const fbo = useFBO(256, 256, { samples: 0 });
  useFrame((state) => {
    if (!enabled) return;
    const { gl, scene, camera } = state;
    const oldBg = scene.background;
    const oldTone = gl.toneMapping;
    registry.current.forEach((o) => (o.visible = false));
    scene.background = toneRef.current;
    gl.toneMapping = THREE.NoToneMapping;
    gl.setRenderTarget(fbo);
    gl.render(scene, camera);
    gl.setRenderTarget(null);
    gl.toneMapping = oldTone;
    scene.background = oldBg;
    registry.current.forEach((o) => (o.visible = true));
  });
  return fbo.texture;
}

function ServiceTile({
  s,
  i,
  activeRef,
  active,
  narrow,
  tier,
  buffer,
  registry,
  onSelect,
}: {
  s: Service;
  i: number;
  activeRef: React.MutableRefObject<number>;
  active: number;
  narrow: boolean;
  tier: Tier;
  buffer: THREE.Texture;
  registry: GlassRegistry;
  onSelect?: (i: number) => void;
}) {
  const group = useRef<THREE.Group>(null);
  const glassMesh = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.MeshStandardMaterial>(null);
  const shell = useRef<THREE.MeshPhysicalMaterial>(null);
  const ring = useRef<THREE.Mesh>(null);
  const ringMat = useRef<THREE.MeshBasicMaterial>(null);
  const lift = useRef(0);
  const glow = useRef(0);
  const Icon = s.icon;
  const isOn = active === i || active >= SCENE_SERVICE_COUNT;
  const isCurrent = active === i;

  useEffect(() => {
    const m = glassMesh.current;
    if (!m || tier !== 2) return;
    const reg = registry.current;
    reg.add(m);
    return () => void reg.delete(m);
  }, [tier, registry]);

  useFrame((state, dt) => {
    const t = state.clock.elapsedTime;
    const a = activeRef.current;
    const cur = a === i;
    const on = cur || a >= SCENE_SERVICE_COUNT;
    lift.current = THREE.MathUtils.damp(lift.current, cur ? 0.24 : on ? 0.08 : 0, 4, dt);
    glow.current = THREE.MathUtils.damp(glow.current, cur ? 1 : on ? 0.5 : 0, 4, dt);
    if (group.current) {
      group.current.position.y = lift.current + (cur ? Math.sin(t * 1.6) * 0.02 : 0);
      group.current.rotation.y = cur ? Math.sin(t * 0.5) * 0.06 : THREE.MathUtils.damp(group.current.rotation.y, 0, 3, dt);
    }
    if (core.current) core.current.emissiveIntensity = 0.08 + glow.current * 0.45;
    if (shell.current) shell.current.emissiveIntensity = 0.03 + glow.current * 0.22;
    if (ring.current && ringMat.current) {
      const p = (t * 0.5) % 1;
      ring.current.scale.setScalar(1 + p * 0.8);
      ringMat.current.opacity = cur ? (1 - p) * 0.35 : 0;
    }
  });

  const label = narrow && s.short ? s.short : s.label;
  const showLabel = !narrow || isCurrent;

  return (
    <group position={[s.at[0], 0, s.at[1]]}>
      <group ref={group}>
        {/* Inner core: what the glass refracts, and what lights up. */}
        <RoundedBox args={[0.92, 0.12, 0.92]} radius={0.04} smoothness={2} position={[0, 0.16, 0]}>
          <meshStandardMaterial ref={core} color="#2b157a" emissive={PURPLE} emissiveIntensity={0.1} roughness={0.4} metalness={0.3} />
        </RoundedBox>
        <mesh position={[0, 0.225, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.24, 0.28, 40]} />
          <meshBasicMaterial color={LILAC} transparent opacity={0.6} toneMapped={false} />
        </mesh>
        {/* Shell: glass on desktop, opaque env-reflective on phones. */}
        <RoundedBox ref={glassMesh} args={[1.3, 0.36, 1.3]} radius={0.1} smoothness={tier === 2 ? 4 : 2} position={[0, 0.18, 0]}>
          {tier === 2 ? (
            <MeshTransmissionMaterial
              buffer={buffer}
              resolution={32}
              samples={4}
              transmission={1}
              thickness={0.45}
              roughness={0.1}
              ior={1.32}
              chromaticAberration={0.02}
              anisotropicBlur={0.08}
              distortion={0}
              clearcoat={1}
              clearcoatRoughness={0.08}
              color="#efe6ff"
              attenuationColor="#c7b2ff"
              attenuationDistance={1.6}
            />
          ) : (
            <meshPhysicalMaterial
              ref={shell}
              color="#24126e"
              emissive={PURPLE}
              emissiveIntensity={0.05}
              metalness={0.55}
              roughness={0.2}
              clearcoat={1}
              clearcoatRoughness={0.12}
              envMapIntensity={1.3}
            />
          )}
        </RoundedBox>
        <Html position={[0, 0.95, 0]} center zIndexRange={[5, 0]} className="scene-label" style={{ pointerEvents: onSelect ? "auto" : "none" }}>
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
                width: narrow ? 30 : 40,
                height: narrow ? 30 : 40,
                background: isOn ? "rgba(43,21,122,0.92)" : "rgba(20,10,74,0.8)",
                borderColor: isOn ? PALE : "rgba(228,176,234,0.4)",
              }}
            >
              <Icon size={narrow ? 15 : 19} color={isOn ? PALE : LILAC} strokeWidth={1.8} />
            </span>
            {showLabel && (
              <span
                className="whitespace-nowrap rounded-full border px-2.5 py-0.5 font-medium transition-colors duration-300"
                style={{
                  fontSize: narrow ? 10.5 : 12.5,
                  background: "rgba(20,10,74,0.86)",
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
        <ringGeometry args={[0.8, 0.84, 64]} />
        <meshBasicMaterial ref={ringMat} color={LILAC} transparent opacity={0} toneMapped={false} depthWrite={false} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Camera: CatmullRom path, one stop per chapter.                      */
/* ------------------------------------------------------------------ */

const CHAPTER_COUNT = SERVICES.length + 2; // intro + six + close

function buildPaths(narrow: boolean) {
  const pos: THREE.Vector3[] = [new THREE.Vector3(0, 9.4, 10.6)];
  const look: THREE.Vector3[] = [new THREE.Vector3(0, 0, -0.2)];
  const shift = narrow ? 0 : -0.7; // desktop: move the scene a little further right of the copy
  SERVICES.forEach(({ at: [x, z] }) => {
    pos.push(new THREE.Vector3(x * 0.85 + shift, 4.3, z * 0.6 + 6.1));
    look.push(new THREE.Vector3(x * 0.8 + shift, 0.25, z * 0.75));
  });
  pos.push(new THREE.Vector3(0, 8.4, 9.8));
  look.push(new THREE.Vector3(0, 0, -0.2));
  if (narrow) {
    look.forEach((l) => (l.x *= 0.75));
    pos.forEach((p, i) => p.sub(look[i]).multiplyScalar(1.55).add(look[i]));
  }
  return [new THREE.CatmullRomCurve3(pos, false, "centripetal"), new THREE.CatmullRomCurve3(look, false, "centripetal")] as const;
}

function CameraRig({
  progress,
  pointer,
  narrow,
}: {
  progress: React.MutableRefObject<number>;
  pointer: React.MutableRefObject<[number, number]>;
  narrow: boolean;
}) {
  const { camera, size } = useThree();
  const [posPath, lookPath] = useMemo(() => buildPaths(narrow), [narrow]);
  const t = useRef(progress.current);
  const p = useMemo(() => new THREE.Vector3(), []);
  const l = useMemo(() => new THREE.Vector3(), []);
  const look = useRef(new THREE.Vector3(0, 0, -0.2));

  // Frame the scene beside the text: right of the copy on desktop, above it on phones.
  useEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const w = size.width;
    const h = size.height;
    cam.fov = narrow ? 44 : 34;
    if (narrow) cam.setViewOffset(w, h, 0, h * 0.24, w, h);
    else cam.setViewOffset(w, h, -w * 0.19, 0, w, h);
    cam.updateProjectionMatrix();
  }, [camera, size, narrow]);

  const labelsHidden = useRef(false);
  useFrame((state, dt) => {
    const target = THREE.MathUtils.clamp(progress.current, 0, 1);
    if (narrow) {
      // Phones: fade the 3D labels out while travelling between chapters, so
      // they never sit on the copy that is scrolling away.
      const x = target * (CHAPTER_COUNT - 1);
      const travelling = Math.abs(x - Math.round(x)) > 0.08;
      if (travelling !== labelsHidden.current) {
        labelsHidden.current = travelling;
        state.gl.domElement.parentElement?.parentElement?.setAttribute("data-labels-hidden", String(travelling));
      }
    }
    const prev = t.current;
    t.current = THREE.MathUtils.damp(t.current, target, 5, dt);
    if (Math.abs(t.current - prev) > 0.0008) state.performance.regress(); // AdaptiveDpr: lower res while moving
    posPath.getPoint(t.current, p);
    lookPath.getPoint(t.current, l);
    const [px, py] = pointer.current;
    p.x += px * 0.35;
    p.y -= py * 0.2;
    look.current.lerp(l, 1 - Math.exp(-8 * dt));
    camera.position.copy(p);
    camera.lookAt(look.current);
  });
  return null;
}

/* ------------------------------------------------------------------ */

/** Low-end guard: if ~3 s of frames average under 24 fps, step down (re-armed per tier). */
function FpsGuard({ onLow, enabled }: { onLow?: () => void; enabled: boolean }) {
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
      if (a.n / a.t < 24) onLow?.();
    }
  });
  return null;
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
      <circleGeometry args={[7, 64]} />
      <meshStandardMaterial color="#120848" metalness={0.2} roughness={0.9} transparent opacity={0.5} />
    </mesh>
  );
}

function Grid() {
  const g = useMemo(() => {
    const grid = new THREE.GridHelper(16, 32, "#3a2a8a", "#2a1c70");
    const mats = Array.isArray(grid.material) ? grid.material : [grid.material];
    mats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.18;
      m.depthWrite = false;
    });
    return grid;
  }, []);
  return <primitive object={g} />;
}

function Scene({
  active,
  tone,
  progress,
  narrow,
  tier,
  onSelect,
  pointer,
}: {
  active: number;
  tone: string;
  progress: React.MutableRefObject<number>;
  narrow: boolean;
  tier: Tier;
  onSelect?: (i: number) => void;
  pointer: React.MutableRefObject<[number, number]>;
}) {
  const activeRef = useRef(active);
  activeRef.current = active;
  const toneRef = useRef(new THREE.Color(tone));
  const toneTarget = useMemo(() => new THREE.Color(tone), [tone]);
  useFrame((_, dt) => toneRef.current.lerp(toneTarget, 1 - Math.exp(-3 * dt)));
  const registry = useRef(new Set<THREE.Object3D>());
  const buffer = useGlassBuffer(tier === 2, registry, toneRef);

  return (
    <>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 8, 5]} intensity={1.1} color="#f2e8ff" />
      <pointLight position={[-5, 3, -3]} intensity={9} color={PURPLE} distance={14} />
      <Environment resolution={64} frames={1}>
        <Lightformer form="rect" intensity={2.4} color="#d8c9ff" position={[0, 5, 2]} rotation-x={Math.PI / 2} scale={[8, 3, 1]} />
        <Lightformer form="rect" intensity={1.4} color="#E4B0EA" position={[-5, 2, 1]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#6d3ae0" position={[5, 1, -2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
      </Environment>
      <Floor />
      <Grid />
      <ContactShadows position={[0, 0.003, 0]} scale={15} resolution={tier === 2 ? 512 : 256} blur={2.4} far={2.6} opacity={0.6} frames={1} color="#04001a" />
      <Chip activeRef={activeRef} />
      <Flows key={tier} activeRef={activeRef} perLine={tier === 2 ? 30 : 12} />
      {SERVICES.map((s, i) => (
        <ServiceTile key={s.id} s={s} i={i} activeRef={activeRef} active={active} narrow={narrow} tier={tier} buffer={buffer} registry={registry} onSelect={onSelect} />
      ))}
      <CameraRig progress={progress} pointer={pointer} narrow={narrow} />
    </>
  );
}

export default function ServicesScene({
  active,
  tone,
  progress,
  playing,
  fine,
  narrow,
  tier,
  antialias,
  onSelect,
  onReady,
  onDegrade,
  guard = true,
}: {
  active: number;
  tone: string;
  progress: React.MutableRefObject<number>;
  /** false = off-screen / hidden tab: the render loop stops. */
  playing: boolean;
  fine: boolean;
  narrow: boolean;
  tier: Tier;
  /** Fixed at creation (WebGL context attribute). */
  antialias: boolean;
  reduced?: boolean;
  onSelect?: (i: number) => void;
  onReady?: () => void;
  /** Called when frames stay slow: the stage steps the tier down, then falls back to the SVG. */
  onDegrade?: () => void;
  /** Run the slow-frame guards (off with ?three=1 / ?q=). */
  guard?: boolean;
}) {
  const pointer = useRef<[number, number]>([0, 0]);
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!fine) return;
    const onMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.current = [x, y];
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [fine]);

  return (
    <div ref={host} className="absolute inset-0" aria-hidden="true">
      <Canvas
        frameloop={playing ? "always" : "never"}
        dpr={tier === 2 ? [1, 1.5] : [1, 1.25]}
        performance={{ min: 0.6, debounce: 250 }}
        gl={{ antialias, alpha: true, powerPreference: "default", failIfMajorPerformanceCaveat: true }}
        camera={{ fov: 34, position: [0, 9.4, 10.6], near: 0.1, far: 80 }}
        onCreated={({ gl }) => {
          gl.setClearColor(0x000000, 0);
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          onReady?.();
        }}
        style={{ touchAction: "pan-y" }}
      >
        <AdaptiveDpr />
        <PerformanceMonitor flipflops={3} onFallback={() => guard && onDegrade?.()} onDecline={() => guard && tier === 2 && onDegrade?.()}>
          <Scene active={active} tone={tone} progress={progress} narrow={narrow} tier={tier} onSelect={onSelect} pointer={pointer} />
          <FpsGuard key={tier} enabled={guard} onLow={onDegrade} />
        </PerformanceMonitor>
        {tier === 2 && !narrow && (
          <Suspense fallback={null}>
            <SceneEffects />
          </Suspense>
        )}
      </Canvas>
    </div>
  );
}
