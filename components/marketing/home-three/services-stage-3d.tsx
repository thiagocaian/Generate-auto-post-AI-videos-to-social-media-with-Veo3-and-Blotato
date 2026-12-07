"use client";

/*
 * Decides between the real-time 3D services scene and the SVG diagram.
 *
 * The SVG (passed as `fallback`) is what the server renders and what stays
 * for reduced motion, missing/failed WebGL, low-end devices (≤2 cores,
 * ≤2 GB memory, Save-Data, or under 24 fps in the first seconds) and
 * ?three=0. The three.js bundle is only fetched once the stage is near the
 * viewport, and the render loop stops when it is off-screen or the tab is
 * hidden. ?three=1 forces the 3D scene (skips the device checks and the
 * automatic step-downs).
 *
 * Quality tiers, stepped down before giving up on 3D:
 *   2 — desktop: glass tiles (MeshTransmissionMaterial, one shared low-res
 *       buffer), MSAA, more particles, subtle bloom.
 *   1 — phones / coarse pointers / after a slow spell on tier 2: opaque
 *       env-reflective tiles, no antialias, fewer particles, no bloom.
 *   SVG — after a slow spell on tier 1.
 * ?q=1 / ?q=2 pins a tier for testing.
 */

import React, { Component, useEffect, useRef, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";

const ServicesScene = dynamic(() => import("./services-scene"), { ssr: false, loading: () => null });

type Mode = "svg" | "3d";

function webglAvailable() {
  try {
    const c = document.createElement("canvas");
    const gl = (c.getContext("webgl2") || c.getContext("webgl")) as WebGLRenderingContext | null;
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function lowEndDevice() {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 2) return true;
  return false;
}

function forcedTier(): 1 | 2 | null {
  const v = new URLSearchParams(window.location.search).get("q");
  return v === "1" ? 1 : v === "2" ? 2 : null;
}

function forced(): "1" | "0" | null {
  const v = new URLSearchParams(window.location.search).get("three");
  return v === "1" || v === "0" ? v : null;
}

class SceneBoundary extends Component<{ onError: () => void; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function ServicesStage3D({
  reduced,
  fine,
  active,
  tone,
  progress,
  visible,
  onSelect,
  fallback,
}: {
  reduced: boolean;
  fine: boolean;
  /** -1 intro, 0–5 service, 6 all lit. */
  active: number;
  /** Current chapter background tone. */
  tone: string;
  /** 0–1 scroll progress over the chapter track (already scrub-smoothed). */
  progress: React.MutableRefObject<number>;
  /** Stage is on-screen and the tab is visible. */
  visible: boolean;
  onSelect?: (i: number) => void;
  fallback: ReactNode;
}) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("svg");
  const [near, setNear] = useState(false);
  const [ready, setReady] = useState(false);
  const [svgGone, setSvgGone] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [guard, setGuard] = useState(true);
  const [tier, setTier] = useState<1 | 2>(2);
  const [antialias, setAntialias] = useState(true);
  const [pinnedTier, setPinnedTier] = useState(false);

  // Capability checks run once on the client.
  useEffect(() => {
    const phone = window.matchMedia("(max-width: 767px)").matches || !window.matchMedia("(pointer: fine)").matches;
    const ft = forcedTier();
    const t = ft ?? (phone ? 1 : 2);
    setTier(t);
    setAntialias(t === 2);
    setPinnedTier(ft !== null);
    if (reduced) {
      setMode("svg");
      return;
    }
    const f = forced();
    if (f === "0") return;
    if (f === "1") {
      setGuard(false);
      if (webglAvailable()) setMode("3d");
      return;
    }
    if (!webglAvailable() || lowEndDevice()) return;
    setMode("3d");
  }, [reduced]);

  // Fetch the three.js chunk only when the stage gets close to the viewport.
  useEffect(() => {
    if (mode !== "3d" || near) return;
    const el = hostRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, [mode, near]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 768));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Once the canvas has painted, fade the SVG away and then unmount it (saves its SMIL work).
  useEffect(() => {
    if (!ready) return;
    const t = window.setTimeout(() => setSvgGone(true), 700);
    return () => window.clearTimeout(t);
  }, [ready]);

  const fail = () => {
    setMode("svg");
    setReady(false);
    setSvgGone(false);
  };

  /** Slow frames: step glass/particles down first, then hand back to the SVG. */
  const degrade = () => {
    if (!guard || pinnedTier) return;
    if (tier === 2) setTier(1);
    else fail();
  };

  const show3d = mode === "3d" && near;

  return (
    <div ref={hostRef} className="absolute inset-0" data-stage-mode={show3d && ready ? "3d" : "svg"} data-tier={show3d && ready ? tier : 0}>
      {show3d && (
        <div className="absolute inset-0 overflow-hidden transition-opacity duration-700" style={{ opacity: ready ? 1 : 0 }}>
          {/* Free Magnific/Freepik textures, kept subtle (credits on /credits). */}
          <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center opacity-[0.22]" style={{ backgroundImage: "url(/home-three/grain-gradient.webp)" }} />
          <div aria-hidden="true" className="absolute inset-0 bg-cover bg-center opacity-[0.18] mix-blend-screen" style={{ backgroundImage: "url(/home-three/plexus.webp)" }} />
          <div
            aria-hidden="true"
            className="absolute -right-[8%] -top-[18%] h-[62%] w-[46%] bg-contain bg-center bg-no-repeat opacity-[0.14] mix-blend-screen blur-2xl"
            style={{ backgroundImage: "url(/home-three/prism.webp)" }}
          />
          <SceneBoundary onError={fail}>
            <ServicesScene
              active={active}
              tone={tone}
              progress={progress}
              playing={visible}
              fine={fine}
              narrow={narrow}
              tier={tier}
              antialias={antialias}
              reduced={reduced}
              onSelect={onSelect}
              onReady={() => window.requestAnimationFrame(() => setReady(true))}
              onDegrade={degrade}
              guard={guard && !pinnedTier}
            />
          </SceneBoundary>
        </div>
      )}
      {!svgGone && (
        <div className="absolute inset-0 transition-opacity duration-700" style={{ opacity: ready ? 0 : 1, pointerEvents: ready ? "none" : undefined }} aria-hidden={ready || undefined}>
          {fallback}
        </div>
      )}
    </div>
  );
}
