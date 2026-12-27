"use client";

import React, { useEffect, useRef, useState } from "react";
import type { BufferGeometry, Material, Mesh, Texture } from "three";

/*
 * Hero 3D scene: the client's website as a floating browser window, a glossy shield in
 * front of it, and a scan beam passing over the page. One area is checked at a time: a
 * pulse travels to its point, which then turns green (protected) or red (needs fixing).
 * After the last one the shield pulses, everything holds for a moment and starts again.
 *
 * Three.js is imported only on the client, only on screens 768px and wider, only with
 * WebGL and without reduced motion / data saving. Until it is ready (or when it is not
 * allowed) the 2D fallback is shown, so the hero never sits empty. Rendering pauses when
 * the hero is off screen or the tab is hidden.
 */

export type CheckNode = { name: string; ok: boolean };

type Props = {
  /** Exactly six: three along the top, then three along the bottom, left to right. */
  nodes: CheckNode[];
  fallback: React.ReactNode;
  /** Index of the check that has just finished, so the list below can follow. */
  onResult?: (index: number) => void;
};

/** `active` is being checked now; everything below `done` already has a result. */
type Progress = { active: number; done: number };

const STEP = 2; // seconds per check
const RESOLVE = 1.25; // when, inside a step, the result appears
const HOLD = 3.5; // pause with all results on screen
const POSITIONS: [number, number, number][] = [
  [-2.65, 2.75, 0.3], [0, 3.3, 0], [2.65, 2.75, 0.3],
  [-2.65, -2.65, 0.6], [0, -3.25, 0.9], [2.65, -2.65, 0.6],
];
const OK = "#10B981";
const FIX = "#E5484D";

function canUse3D() {
  if (typeof window === "undefined") return false;
  const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (!window.matchMedia("(min-width: 768px)").matches) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (conn?.saveData) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function canvas2d(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return { c, g: c.getContext("2d")! };
}

/** A plain online-store page, drawn once and used as the front of the browser window. */
function drawPage() {
  const { c, g } = canvas2d(1128, 792);
  const box = (x: number, y: number, w: number, h: number, r: number, fill: string) => {
    g.fillStyle = fill;
    g.beginPath();
    g.roundRect(x, y, w, h, r);
    g.fill();
  };
  box(0, 0, 1128, 792, 40, "#FFFFFF");
  g.save();
  g.clip();
  box(0, 0, 1128, 92, 0, "#EEF0FB");
  ["#F87171", "#FBBF24", "#34D399"].forEach((col, i) => box(36 + i * 36, 36, 20, 20, 10, col));
  box(170, 22, 780, 48, 24, "#FFFFFF");
  g.fillStyle = "#6B7280";
  g.font = "500 24px Inter, system-ui, sans-serif";
  g.textBaseline = "middle";
  g.fillText("yourwebsite.com.au", 206, 47);
  box(48, 128, 120, 24, 12, "#3F37A2");
  [800, 890, 980].forEach((x) => box(x, 132, 64, 16, 8, "#D7DAEA"));
  const hero = g.createLinearGradient(48, 0, 1080, 0);
  hero.addColorStop(0, "#E0E7FF");
  hero.addColorStop(1, "#F3E8FF");
  g.fillStyle = hero;
  g.beginPath();
  g.roundRect(48, 184, 1032, 232, 24);
  g.fill();
  box(88, 226, 400, 32, 16, "#3F37A2");
  box(88, 276, 300, 20, 10, "#A5B4FC");
  box(88, 334, 170, 48, 14, "#3F37A2");
  [48, 400, 752].forEach((x, i) => {
    box(x, 448, 328, 200, 20, ["#EEF2FF", "#ECFDF5", "#FFF7ED"][i]);
    box(x, 668, 210, 20, 10, "#C9CDE0");
    box(x, 702, 120, 18, 9, "#E3E5F0");
  });
  g.restore();
  return c;
}

export default function HeroSecurity3D({ nodes, fallback, onResult }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const report = useRef(onResult);
  report.current = onResult;
  const [mode, setMode] = useState<"fallback" | "loading" | "ready">("fallback");
  const [progress, setProgress] = useState<Progress>({ active: -1, done: 0 });

  useEffect(() => {
    if (!canUse3D()) return;
    setMode("loading");
    let disposed = false;
    let cleanup = () => {};

    Promise.all([import("three"), import("three/examples/jsm/environments/RoomEnvironment.js")]).then(([THREE, { RoomEnvironment }]) => {
      const host = box.current;
      if (disposed || !host) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;";
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.prepend(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 13.5);

      // Soft studio reflections for the shield and the window frame.
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      const env = pmrem.fromScene(room, 0.04);
      room.dispose();
      pmrem.dispose();
      scene.environment = env.texture;
      scene.environmentIntensity = 0.75;
      const key = new THREE.DirectionalLight(0xffffff, 2.2);
      key.position.set(-3, 5, 7);
      const rim = new THREE.PointLight(0x818cf8, 40, 20);
      rim.position.set(4, -2, 4);
      scene.add(key, rim);

      const textures: Texture[] = [];
      const canvasTexture = (c: HTMLCanvasElement) => {
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        t.anisotropy = renderer.capabilities.getMaxAnisotropy();
        textures.push(t);
        return t;
      };

      // Round soft sprite: glows, pulses, dust and the shadows.
      const soft = (() => {
        const { c, g } = canvas2d(128, 128);
        const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
        grd.addColorStop(0, "rgba(255,255,255,1)");
        grd.addColorStop(0.3, "rgba(255,255,255,.6)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 128, 128);
        return canvasTexture(c);
      })();
      const glow = (color: number | string, w: number, h: number, opacity: number) => {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: soft, color, transparent: true, opacity, depthWrite: false, toneMapped: false }));
        s.scale.set(w, h, 1);
        return s;
      };

      const root = new THREE.Group();
      scene.add(root);
      const backGlow = glow(0x818cf8, 10.5, 9.5, 0.34);
      backGlow.position.z = -3;
      root.add(backGlow);

      // Two thin orbits behind everything, for depth.
      const orbitMat = new THREE.LineBasicMaterial({ color: 0xa5b4fc, transparent: true, opacity: 0.55 });
      const orbits = [[3.75, 1.25, 0.25], [3.35, 1.05, -0.45]].map(([r, x, z]) => {
        const pts = new THREE.EllipseCurve(0, 0, r, r, 0, Math.PI * 2).getPoints(140).map((p) => new THREE.Vector3(p.x, p.y, 0));
        const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), orbitMat);
        l.rotation.set(x, 0, z);
        l.position.z = -0.8;
        root.add(l);
        return l;
      });

      // The website.
      const W = 4.7;
      const H = 3.3;
      const site = new THREE.Group();
      site.position.set(-0.3, 0.3, -0.5);
      root.add(site);
      const rounded = (w: number, h: number, r: number) => {
        const s = new THREE.Shape();
        const x = -w / 2;
        const y = -h / 2;
        s.moveTo(x + r, y);
        s.lineTo(x + w - r, y);
        s.quadraticCurveTo(x + w, y, x + w, y + r);
        s.lineTo(x + w, y + h - r);
        s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        s.lineTo(x + r, y + h);
        s.quadraticCurveTo(x, y + h, x, y + h - r);
        s.lineTo(x, y + r);
        s.quadraticCurveTo(x, y, x + r, y);
        return s;
      };
      const slab = new THREE.Mesh(
        new THREE.ExtrudeGeometry(rounded(W + 0.1, H + 0.1, 0.2), { depth: 0.14, bevelEnabled: true, bevelSize: 0.035, bevelThickness: 0.035, bevelSegments: 4, curveSegments: 16 }),
        new THREE.MeshPhysicalMaterial({ color: 0xc7d2fe, roughness: 0.25, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.2 }),
      );
      slab.position.z = -0.18;
      const page = new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: canvasTexture(drawPage()), transparent: true, toneMapped: false }));
      page.position.z = 0.02;
      const siteShadow = glow(0x312e81, 6.4, 1.5, 0.3);
      siteShadow.position.set(0.1, -H / 2 - 0.35, -0.9);
      site.add(siteShadow, slab, page);

      // Scan beam: a bright line with a trail behind it.
      const beamTex = (() => {
        const { c, g } = canvas2d(8, 128);
        const grd = g.createLinearGradient(0, 0, 0, 128);
        grd.addColorStop(0, "rgba(99,102,241,0)");
        grd.addColorStop(1, "rgba(99,102,241,.5)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 8, 128);
        return canvasTexture(c);
      })();
      const beam = new THREE.Group();
      const trailMat = new THREE.MeshBasicMaterial({ map: beamTex, transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false });
      const trail = new THREE.Mesh(new THREE.PlaneGeometry(W, 0.8).translate(0, 0.4, 0), trailMat);
      const lineMat = new THREE.MeshBasicMaterial({ color: 0x4f46e5, transparent: true, toneMapped: false });
      const line = new THREE.Mesh(new THREE.PlaneGeometry(W + 0.24, 0.035), lineMat);
      line.position.z = 0.02;
      beam.add(trail, line);
      beam.position.z = 0.07;
      site.add(beam);

      // The shield: extruded, bevelled and glossy, with a raised tick.
      const shield = new THREE.Group();
      root.add(shield);
      const shape = (k: number) => {
        const s = new THREE.Shape();
        s.moveTo(0, 1.25 * k);
        s.bezierCurveTo(0.35 * k, 1.02 * k, 0.72 * k, 0.9 * k, 1.05 * k, 0.86 * k);
        s.bezierCurveTo(1.09 * k, -0.1 * k, 0.82 * k, -0.9 * k, 0, -1.32 * k);
        s.bezierCurveTo(-0.82 * k, -0.9 * k, -1.09 * k, -0.1 * k, -1.05 * k, 0.86 * k);
        s.bezierCurveTo(-0.72 * k, 0.9 * k, -0.35 * k, 1.02 * k, 0, 1.25 * k);
        return s;
      };
      const bevel = (depth: number, size: number) => ({ depth, bevelEnabled: true, bevelSize: size, bevelThickness: size, bevelSegments: 8, curveSegments: 40 });
      const outer = new THREE.Mesh(
        new THREE.ExtrudeGeometry(shape(1), bevel(0.22, 0.09)),
        new THREE.MeshPhysicalMaterial({ color: 0xa5b4fc, roughness: 0.16, metalness: 0.55, clearcoat: 1, clearcoatRoughness: 0.08 }),
      );
      const faceMat = new THREE.MeshPhysicalMaterial({ color: 0x3f37c9, roughness: 0.22, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0x312e9f, emissiveIntensity: 0.35 });
      const face = new THREE.Mesh(new THREE.ExtrudeGeometry(shape(0.8), bevel(0.1, 0.05)), faceMat);
      face.position.z = 0.27;
      const tick = new THREE.Shape();
      ([[-0.46, 0.02], [-0.3, 0.18], [-0.1, -0.02], [0.34, 0.42], [0.5, 0.26], [-0.1, -0.34]] as const).forEach(([x, y], i) => (i ? tick.lineTo(x, y) : tick.moveTo(x, y)));
      const tickMesh = new THREE.Mesh(
        new THREE.ExtrudeGeometry(tick, bevel(0.07, 0.03)),
        new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, clearcoat: 1, emissive: 0xffffff, emissiveIntensity: 0.25 }),
      );
      tickMesh.position.z = 0.44;
      const shieldShadow = glow(0x1e1b4b, 3.1, 3.4, 0.34);
      shieldShadow.position.set(-0.12, -0.18, -0.5);
      const wave = new THREE.Mesh(
        new THREE.RingGeometry(1.3, 1.36, 72),
        new THREE.MeshBasicMaterial({ color: 0x6366f1, transparent: true, opacity: 0, depthWrite: false, toneMapped: false }),
      );
      wave.position.z = -0.1;
      shield.add(shieldShadow, wave, outer, face, tickMesh);

      // The six areas, each with a curved link back to the website.
      const idle = new THREE.Color("#C7D2FE");
      const active = new THREE.Color("#4F46E5");
      const spots = nodes.map((n, i) => {
        const base = new THREE.Vector3(...POSITIONS[i % POSITIONS.length]);
        const mat = new THREE.MeshPhysicalMaterial({ color: idle.clone(), roughness: 0.2, clearcoat: 1, clearcoatRoughness: 0.1 });
        const ball = new THREE.Mesh(new THREE.SphereGeometry(0.17, 32, 32), mat);
        ball.position.copy(base);
        const g = glow("#C7D2FE", 0.9, 0.9, 0.5);
        ball.add(g);
        const from = new THREE.Vector3(base.x * 0.62, base.y * 0.5, -0.7);
        const mid = new THREE.Vector3(base.x * 0.95, base.y * 0.7, 0.2);
        const curve = new THREE.QuadraticBezierCurve3(from, mid, base);
        const link = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)),
          new THREE.LineBasicMaterial({ color: 0xa5b4fc, transparent: true, opacity: 0.8, toneMapped: false }),
        );
        root.add(link, ball);
        return { ball, mat, glow: g, base, curve, link, result: new THREE.Color(n.ok ? OK : FIX), color: idle.clone(), pop: 0 };
      });

      // Pulse that runs along the link being checked.
      const pulses = Array.from({ length: 9 }, (_, i) => {
        const s = glow(0x4f46e5, 0.34 - i * 0.026, 0.34 - i * 0.026, 1 - i * 0.1);
        s.visible = false;
        root.add(s);
        return s;
      });

      // Background dust.
      const D = 150;
      const dust = new Float32Array(D * 3);
      for (let i = 0; i < D; i++) {
        dust[i * 3] = (Math.random() - 0.5) * 10;
        dust[i * 3 + 1] = (Math.random() - 0.5) * 9;
        dust[i * 3 + 2] = -1 - Math.random() * 4;
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
      const dustPts = new THREE.Points(dustGeo, new THREE.PointsMaterial({ size: 0.09, map: soft, color: 0x818cf8, transparent: true, opacity: 0.6, depthWrite: false, toneMapped: false }));
      scene.add(dustPts);

      let w = 1;
      let h = 1;
      const resize = () => {
        w = host.clientWidth || 1;
        h = host.clientHeight || 1;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      const ro = new ResizeObserver(resize);
      ro.observe(host);

      const target = { x: 0, y: 0 };
      const mouse = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        target.x = Math.max(-1.5, Math.min(1.5, ((e.clientX - r.left) / r.width - 0.5) * 2));
        target.y = Math.max(-1.5, Math.min(1.5, ((e.clientY - r.top) / r.height - 0.5) * 2));
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
      io.observe(host);

      const tmp = new THREE.Vector3();
      const cycle = nodes.length * STEP + HOLD;
      let raf = 0;
      let last = performance.now();
      let t = 0;
      let shown: Progress = { active: -1, done: 0 };
      let burst = 0;
      let first = true;
      const backOut = (x: number) => 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);

      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        if (!visible || document.hidden) return;
        t += dt;

        // Where we are in the check. A short lead-in lets the scene settle first.
        const c = Math.max(0, t - 1) % cycle;
        const step = Math.floor(c / STEP);
        const local = c - step * STEP;
        const running = t > 1 && step < nodes.length;
        const done = t <= 1 ? 0 : running ? step + (local >= RESOLVE ? 1 : 0) : nodes.length;
        const now2: Progress = { active: running && local < RESOLVE ? step : -1, done };
        if (now2.active !== shown.active || now2.done !== shown.done) {
          if (now2.done > shown.done) {
            spots[now2.done - 1].pop = 1;
            report.current?.(now2.done - 1);
            if (now2.done === nodes.length) burst = 1;
          }
          shown = now2;
          setProgress(now2);
        }

        // Pointer parallax: near things move more than far ones.
        mouse.x += (target.x - mouse.x) * 0.05;
        mouse.y += (target.y - mouse.y) * 0.05;
        root.rotation.set(mouse.y * 0.07, mouse.x * 0.1, 0);
        site.rotation.set(-0.06 + Math.sin(t * 0.6) * 0.015, 0.3 + Math.sin(t * 0.45) * 0.04, 0.015);
        site.position.y = 0.3 + Math.sin(t * 0.8) * 0.06;
        orbits[0].rotation.z = 0.25 + t * 0.03;
        orbits[1].rotation.z = -0.45 - t * 0.03;
        dustPts.position.x = -mouse.x * 0.15;
        dustPts.rotation.z = t * 0.01;

        // Shield: springs in once, floats, and pulses when the check is complete.
        burst = Math.max(0, burst - dt * 0.7);
        const intro = backOut(Math.min(1, t / 0.9));
        shield.scale.setScalar(Math.max(0.001, intro * (0.98 + Math.sin(burst * Math.PI) * 0.09)));
        shield.position.set(1.2 + mouse.x * 0.14, -0.72 + Math.sin(t * 1.1) * 0.09 - mouse.y * 0.1, 1.25);
        shield.rotation.set(mouse.y * 0.18 - 0.04, -0.34 + Math.sin(t * 0.7) * 0.16 + mouse.x * 0.28, 0);
        faceMat.emissiveIntensity = 0.35 + burst * 0.6;
        wave.scale.setScalar(1 + (1 - burst) * 0.7);
        (wave.material as InstanceType<typeof THREE.MeshBasicMaterial>).opacity = burst * 0.55;

        // Beam: down on one check, up on the next. The trail always follows behind.
        const sweep = Math.min(1, local / RESOLVE);
        const eased = sweep * sweep * (3 - 2 * sweep);
        const down = step % 2 === 0;
        const fade = running ? Math.min(1, sweep * 8, (1 - sweep) * 8) : 0;
        beam.position.y = (down ? 1 - 2 * eased : 2 * eased - 1) * (H / 2 - 0.2);
        trail.scale.y = down ? 1 : -1;
        const room2 = down ? H / 2 - beam.position.y : beam.position.y + H / 2;
        trail.scale.y *= Math.min(1, room2 / 0.8);
        trailMat.opacity = fade;
        lineMat.opacity = fade;

        spots.forEach((s, i) => {
          const goal = i < done ? s.result : i === now2.active ? active : idle;
          s.color.lerp(goal, Math.min(1, dt * 9));
          s.mat.color.copy(s.color);
          s.glow.material.color.copy(s.color);
          s.pop = Math.max(0, s.pop - dt * 1.8);
          const grow = 1 + Math.sin(s.pop * Math.PI) * 0.6;
          s.ball.scale.setScalar(grow);
          s.glow.material.opacity = 0.4 + s.pop * 0.5 + (i === now2.active ? 0.25 : 0);
          s.ball.position.y = s.base.y + Math.sin(t * 0.9 + i * 1.3) * 0.05;
        });

        const run = running ? spots[step] : null;
        pulses.forEach((p, i) => {
          const u = (local - 0.25) / (RESOLVE - 0.25) - i * 0.035;
          p.visible = !!run && local < RESOLVE && u > 0 && u < 1;
          if (p.visible && run) run.curve.getPoint(u * u * (3 - 2 * u), p.position);
        });

        renderer.render(scene, camera);

        // Labels sit outside their point: above on the top row, below on the bottom row.
        spots.forEach((s, i) => {
          const el = labels.current[i];
          if (!el) return;
          s.ball.getWorldPosition(tmp).project(camera);
          const x = (tmp.x * 0.5 + 0.5) * w;
          const y = (-tmp.y * 0.5 + 0.5) * h + (s.base.y > 0 ? -27 : 27);
          const half = el.offsetWidth / 2;
          const cx = Math.max(half, Math.min(w - half, x));
          el.style.transform = `translate(-50%, -50%) translate(${cx.toFixed(1)}px, ${y.toFixed(1)}px)`;
        });

        if (first) {
          first = false;
          setMode("ready");
        }
      };
      raf = requestAnimationFrame(frame);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        scene.traverse((o) => {
          const m = o as Mesh<BufferGeometry, Material | Material[]>;
          m.geometry?.dispose?.();
          if (Array.isArray(m.material)) m.material.forEach((x) => x.dispose());
          else m.material?.dispose?.();
        });
        textures.forEach((x) => x.dispose());
        env.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    }).catch(() => setMode("fallback"));

    return () => {
      disposed = true;
      cleanup();
    };
  }, [nodes]);

  return (
    <div className="relative aspect-square w-full">
      {/* 3D canvas and labels; invisible until the first frame is drawn. Decorative: the
          same areas and results are listed as text below the scene. */}
      <div ref={box} className={`absolute inset-0 transition-opacity duration-700 ${mode === "ready" ? "opacity-100" : "opacity-0"}`} aria-hidden="true">
        {mode !== "fallback" &&
          nodes.map((n, i) => {
            const state = i < progress.done ? (n.ok ? "ok" : "fix") : i === progress.active ? "active" : "idle";
            return (
              <div
                key={n.name}
                ref={(el) => {
                  labels.current[i] = el;
                }}
                className={`pointer-events-none absolute left-0 top-0 z-[3] whitespace-nowrap rounded-full border bg-white/95 px-2.5 py-1 text-[11.5px] font-semibold text-[#111827] shadow-[0_8px_20px_-10px_rgba(17,24,39,.35)] transition-colors duration-300 ${
                  { ok: "border-[#A7F3D0]", fix: "border-[#FECACA]", active: "border-[#A5B4FC]", idle: "border-[#E5E7EB]" }[state]
                }`}
              >
                {n.name}
                {state !== "idle" && (
                  <span className={`ml-1.5 ${{ ok: "text-[#047857]", fix: "text-[#B91C1C]", active: "text-[#3f37a2]" }[state]}`}>
                    {{ ok: "Protected", fix: "Needs fixing", active: "Checking" }[state]}
                  </span>
                )}
              </div>
            );
          })}
      </div>
      {mode !== "ready" && <div className="absolute inset-0">{fallback}</div>}
    </div>
  );
}
