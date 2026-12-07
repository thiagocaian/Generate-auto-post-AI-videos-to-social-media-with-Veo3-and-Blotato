"use client";

/*
 * Decides between the real-time 3D services scene and the SVG diagram.
 *
 * The SVG (passed as `fallback`) is what the server renders and what stays
 * for reduced motion, missing/failed WebGL, low-end devices (≤2 cores,
 * ≤2 GB memory, Save-Data, or under 24 fps in the first seconds) and
 * ?three=0. The three.js bundle is only fetched once the stage is near the
 * viewport, and the render loop stops when it is off-screen or the tab is
 * hidden. ?three=1 forces the 3D scene (skips the device checks).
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
  visible,
  onSelect,
  fallback,
}: {
  reduced: boolean;
  fine: boolean;
  active: number;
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

  // Capability checks run once on the client.
  useEffect(() => {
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
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 560));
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

  const show3d = mode === "3d" && near;

  return (
    <div ref={hostRef} className="absolute inset-0" data-stage-mode={show3d && ready ? "3d" : "svg"}>
      {show3d && (
        <div
          className="absolute inset-0 overflow-hidden bg-[#0A0038] transition-opacity duration-700"
          style={{ opacity: ready ? 1 : 0 }}
          role={onSelect ? "group" : "img"}
          aria-label="How Cytron works: one Cytron cloud processor in the centre, with a separate workflow for each kind of business, running independently: office and admin, trade, wholesale, e-commerce, warehouse and fulfilment, and NDIS."
        >
          {/* Free Magnific/Freepik textures, kept subtle (credits on /credits). */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center opacity-[0.32]"
            style={{ backgroundImage: "url(/home-three/grain-gradient.webp)" }}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-cover bg-center opacity-[0.28] mix-blend-screen"
            style={{ backgroundImage: "url(/home-three/plexus.webp)" }}
          />
          <div
            aria-hidden="true"
            className="absolute -right-[8%] -top-[18%] h-[62%] w-[46%] bg-contain bg-center bg-no-repeat opacity-[0.16] mix-blend-screen blur-2xl"
            style={{ backgroundImage: "url(/home-three/prism.webp)" }}
          />
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_50%,rgba(36,16,106,0.55)_0%,rgba(10,0,56,0)_70%)]" />
          <SceneBoundary onError={fail}>
            <ServicesScene
              active={active}
              playing={visible}
              fine={fine}
              compactLabels={narrow}
              onSelect={onSelect}
              onReady={() => window.requestAnimationFrame(() => setReady(true))}
              onFail={fail}
              guard={guard}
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
