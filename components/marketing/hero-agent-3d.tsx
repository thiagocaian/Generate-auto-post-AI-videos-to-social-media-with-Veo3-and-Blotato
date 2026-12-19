"use client";

import React, { useEffect, useRef, useState } from "react";
import type { Material, Mesh } from "three";

/*
 * Hero 3D scene (Dec 2026): the Cytron agent as a glowing core, hosted on our servers,
 * with the client's tools orbiting it on tilted rings. Tasks travel as light packets
 * along curved links: indigo into the agent, green back out to the tool once done.
 * The scene tilts toward the mouse.
 *
 * Three.js is imported only on the client, only on screens 768px and wider, only with
 * WebGL and without reduced motion / data saving. Until it is ready (or when it is not
 * allowed) the 2D fallback passed as children is shown, so the hero never sits empty.
 * Rendering pauses when the hero is off screen or the tab is hidden.
 */

export type AgentNode = { name: string; note: string; color: string; angle: number };

type Props = { nodes: AgentNode[]; fallback: React.ReactNode; overlay?: React.ReactNode };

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

export default function HeroAgent3D({ nodes, fallback, overlay }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const [mode, setMode] = useState<"fallback" | "loading" | "ready">("fallback");

  useEffect(() => {
    if (!canUse3D()) return;
    setMode("loading");
    let disposed = false;
    let cleanup = () => {};

    import("three").then((THREE) => {
      const host = box.current;
      if (disposed || !host) return;

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setClearColor(0x000000, 0);
      renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;";
      renderer.domElement.setAttribute("aria-hidden", "true");
      host.prepend(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
      camera.position.set(0, 0, 13.5);
      camera.lookAt(0, 0, 0);

      const root = new THREE.Group();
      root.rotation.x = 0.55;
      scene.add(root);

      // Round soft sprite used for packets, dust and the core glow.
      const spriteTex = (() => {
        const c = document.createElement("canvas");
        c.width = c.height = 64;
        const g = c.getContext("2d")!;
        const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        grd.addColorStop(0, "rgba(255,255,255,1)");
        grd.addColorStop(0.35, "rgba(255,255,255,.85)");
        grd.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = grd;
        g.fillRect(0, 0, 64, 64);
        const t = new THREE.CanvasTexture(c);
        t.colorSpace = THREE.SRGBColorSpace;
        return t;
      })();

      // Agent core: wire icosahedron around a solid inner core, plus a soft halo.
      const core = new THREE.Group();
      root.add(core);
      const shell = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.15, 1),
        new THREE.MeshBasicMaterial({ color: 0x3f37a2, wireframe: true, transparent: true, opacity: 0.55 }),
      );
      const shell2 = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.45, 0),
        new THREE.MeshBasicMaterial({ color: 0x818cf8, wireframe: true, transparent: true, opacity: 0.25 }),
      );
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.62, 40, 40), new THREE.MeshBasicMaterial({ color: 0x4f46e5 }));
      const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex, color: 0x6366f1, transparent: true, opacity: 0.32, depthWrite: false }));
      halo.scale.set(5.2, 5.2, 1);
      core.add(halo, shell2, shell, inner);

      // Orbit rings.
      const ringMat = new THREE.LineBasicMaterial({ color: 0xc7d2fe, transparent: true, opacity: 0.9 });
      const ring = (r: number, tiltX: number, tiltZ: number) => {
        const pts = new THREE.EllipseCurve(0, 0, r, r, 0, Math.PI * 2).getPoints(128).map((p) => new THREE.Vector3(p.x, 0, p.y));
        const l = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(pts), ringMat);
        l.rotation.set(tiltX, 0, tiltZ);
        root.add(l);
        return l;
      };
      ring(3.4, 0.08, 0.05);
      ring(2.3, -0.5, 0.35);
      ring(4.1, 0.3, -0.2);

      // Tool nodes on the main ring.
      const R = 3.4;
      const nodeObjs = nodes.map((n) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.13, 24, 24), new THREE.MeshBasicMaterial({ color: n.color }));
        const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: spriteTex, color: n.color, transparent: true, opacity: 0.35, depthWrite: false }));
        glow.scale.set(0.75, 0.75, 1);
        m.add(glow);
        root.add(m);
        return { m, glow, base: (n.angle * Math.PI) / 180, pulse: 0 };
      });

      // Curved links from each node to the core (rebuilt every frame as nodes orbit).
      const SEG = 40;
      const linkMat = new THREE.LineBasicMaterial({ color: 0xc7d2fe, transparent: true, opacity: 0.8 });
      const links = nodeObjs.map(() => {
        const geo = new THREE.BufferGeometry();
        geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array((SEG + 1) * 3), 3));
        const l = new THREE.Line(geo, linkMat);
        root.add(l);
        return { l, curve: new THREE.QuadraticBezierCurve3(new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()) };
      });

      // Task packets.
      const P = 36;
      const pkPos = new Float32Array(P * 3);
      const pkCol = new Float32Array(P * 3);
      const pkGeo = new THREE.BufferGeometry();
      pkGeo.setAttribute("position", new THREE.BufferAttribute(pkPos, 3));
      pkGeo.setAttribute("color", new THREE.BufferAttribute(pkCol, 3));
      const pk = new THREE.Points(
        pkGeo,
        new THREE.PointsMaterial({ size: 0.28, map: spriteTex, vertexColors: true, transparent: true, depthWrite: false, sizeAttenuation: true }),
      );
      root.add(pk);
      const cIn = new THREE.Color(0x4f46e5);
      const cOut = new THREE.Color(0x10b981);
      const packets = Array.from({ length: P }, (_, i) => ({
        node: i % nodes.length,
        out: i % 2 === 1,
        t: Math.random(),
        speed: 0.18 + Math.random() * 0.14,
      }));

      // Background dust.
      const D = 260;
      const dust = new Float32Array(D * 3);
      for (let i = 0; i < D; i++) {
        const r = 4.5 + Math.random() * 3.5;
        const th = Math.random() * Math.PI * 2;
        const ph = Math.acos(2 * Math.random() - 1);
        dust[i * 3] = r * Math.sin(ph) * Math.cos(th);
        dust[i * 3 + 1] = r * Math.cos(ph) * 0.6;
        dust[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
      }
      const dustGeo = new THREE.BufferGeometry();
      dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
      const dustPts = new THREE.Points(
        dustGeo,
        new THREE.PointsMaterial({ size: 0.07, map: spriteTex, color: 0xa5b4fc, transparent: true, opacity: 0.7, depthWrite: false }),
      );
      scene.add(dustPts);

      // Sizing.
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

      // Mouse tilt.
      const target = { x: 0, y: 0 };
      const onMove = (e: PointerEvent) => {
        const r = host.getBoundingClientRect();
        target.x = ((e.clientX - r.left) / r.width - 0.5) * 2;
        target.y = ((e.clientY - r.top) / r.height - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });

      // Pause off screen / hidden tab.
      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { threshold: 0 });
      io.observe(host);

      const tmp = new THREE.Vector3();
      const clock = new THREE.Clock();
      let raf = 0;
      let corePulse = 0;
      let first = true;

      const frame = () => {
        raf = requestAnimationFrame(frame);
        if (!visible || document.hidden) {
          clock.getDelta();
          return;
        }
        const dt = Math.min(clock.getDelta(), 0.05);
        const t = clock.elapsedTime;

        root.rotation.y += (target.x * 0.3 - root.rotation.y) * 0.04;
        root.rotation.x += (0.55 + target.y * 0.15 - root.rotation.x) * 0.04;

        shell.rotation.y += dt * 0.35;
        shell.rotation.x += dt * 0.12;
        shell2.rotation.y -= dt * 0.2;
        shell2.rotation.z += dt * 0.1;
        corePulse = Math.max(0, corePulse - dt * 2.5);
        const s = 1 + Math.sin(t * 2) * 0.03 + corePulse * 0.12;
        inner.scale.setScalar(s);
        halo.material.opacity = 0.28 + corePulse * 0.25 + Math.sin(t * 1.5) * 0.04;
        dustPts.rotation.y = t * 0.02;

        // Orbit nodes and rebuild their links.
        nodeObjs.forEach((n, i) => {
          const a = n.base + t * 0.08;
          n.m.position.set(Math.cos(a) * R, Math.sin(a * 2 + i) * 0.3, Math.sin(a) * R);
          n.pulse = Math.max(0, n.pulse - dt * 2.5);
          n.glow.scale.setScalar(0.75 + n.pulse * 0.8);
          const { curve, l } = links[i];
          curve.v0.copy(n.m.position);
          curve.v1.copy(n.m.position).multiplyScalar(0.45).add(tmp.set(0, 1.1, 0));
          curve.v2.set(0, 0, 0);
          const arr = l.geometry.attributes.position.array as Float32Array;
          for (let k = 0; k <= SEG; k++) {
            curve.getPoint(k / SEG, tmp);
            arr[k * 3] = tmp.x;
            arr[k * 3 + 1] = tmp.y;
            arr[k * 3 + 2] = tmp.z;
          }
          l.geometry.attributes.position.needsUpdate = true;
        });

        // Move packets.
        packets.forEach((p, i) => {
          p.t += dt * p.speed;
          if (p.t >= 1) {
            if (p.out) nodeObjs[p.node].pulse = 1;
            else corePulse = 1;
            p.t = 0;
            p.node = Math.floor(Math.random() * nodes.length);
            p.out = !p.out;
          }
          const u = p.out ? 1 - p.t : p.t;
          links[p.node].curve.getPoint(u, tmp);
          pkPos[i * 3] = tmp.x;
          pkPos[i * 3 + 1] = tmp.y;
          pkPos[i * 3 + 2] = tmp.z;
          const c = p.out ? cOut : cIn;
          pkCol[i * 3] = c.r;
          pkCol[i * 3 + 1] = c.g;
          pkCol[i * 3 + 2] = c.b;
        });
        pkGeo.attributes.position.needsUpdate = true;
        pkGeo.attributes.color.needsUpdate = true;

        renderer.render(scene, camera);

        // Labels follow their node on screen; nodes behind the core fade back.
        nodeObjs.forEach((n, i) => {
          const el = labels.current[i];
          if (!el) return;
          n.m.getWorldPosition(tmp);
          const depth = tmp.z;
          tmp.project(camera);
          const x = (tmp.x * 0.5 + 0.5) * w;
          const y = (-tmp.y * 0.5 + 0.5) * h;
          const back = depth < -0.5;
          el.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${(y - 26).toFixed(1)}px) scale(${back ? 0.88 : 1})`;
          // Fade a label while it passes over the fixed agent label or approval badge.
          const ly = y - 26;
          const dx = Math.abs(x - w / 2);
          const overAgent = dx < 115 && Math.abs(ly - h * 0.63) < 34;
          const overBadge = dx < 105 && Math.abs(ly - h * 0.89) < 26;
          el.style.opacity = overAgent || overBadge ? "0.08" : back ? "0.45" : "1";
          el.style.zIndex = back ? "1" : "3";
        });

        if (first) {
          first = false;
          setMode("ready");
        }
      };
      frame();

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        scene.traverse((o) => {
          const m = o as Mesh;
          m.geometry?.dispose?.();
          const mat = m.material as Material | Material[] | undefined;
          if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
          else mat?.dispose?.();
        });
        spriteTex.dispose();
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
      {/* 3D canvas and labels; invisible until the first frame is drawn. */}
      <div ref={box} className={`absolute inset-0 transition-opacity duration-700 ${mode === "ready" ? "opacity-100" : "opacity-0"}`} aria-hidden={mode !== "ready"}>
        {mode !== "fallback" &&
          nodes.map((n, i) => (
            <div
              key={n.name}
              ref={(el) => {
                labels.current[i] = el;
              }}
              className="pointer-events-none absolute left-0 top-0 flex items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5E7EB] bg-white/90 px-2.5 py-1 text-[11.5px] font-semibold text-[#111827] shadow-[0_8px_20px_-10px_rgba(17,24,39,.35)] backdrop-blur transition-opacity duration-300"
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: n.color }} aria-hidden="true" />
              {n.name}
              <span className="font-normal text-[#6B7280]">· {n.note}</span>
            </div>
          ))}
        {mode === "ready" && overlay}
      </div>
      {mode !== "ready" && <div className="absolute inset-0">{fallback}</div>}
    </div>
  );
}
