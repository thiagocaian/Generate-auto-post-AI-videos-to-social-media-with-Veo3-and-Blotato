"use client";

import React, { useEffect, useRef, useState } from "react";

/*
 * Home backdrop: thin contour lines drifting slowly over the chapter tone,
 * drawn in the Cytron logo colours (lib/brand.ts). Our own tiny fragment
 * shader (value-noise fbm, lines where the field crosses fixed levels), no
 * library, one full-screen triangle.
 *
 *  - slow drift (time), subtle parallax from scroll (two layers move at
 *    different speeds), tone follows the current chapter;
 *  - low opacity, no glow;
 *  - cheap: renders at a fraction of the screen size (lines are soft anyway),
 *    DPR 1, 30 fps on phones, stops off-screen and in hidden tabs;
 *  - reduced motion: one still frame; no WebGL: static SVG of contour lines
 *    (public/home-contours.svg, made by scripts/make-home-contours.py).
 */

const VERT = `attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }`;

const FRAG = `
#extension GL_OES_standard_derivatives : enable
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform float uScroll;
uniform vec3 uBg;
uniform vec3 uLine;
uniform float uAlpha;

float h(vec2 i){ return fract(sin(dot(i, vec2(127.1, 311.7))) * 43758.5453); }
float n(vec2 x){
  vec2 i = floor(x), f = fract(x);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h(i), h(i + vec2(1.0, 0.0)), u.x), mix(h(i + vec2(0.0, 1.0)), h(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 x){
  float v = 0.0, a = 0.5;
  for (int k = 0; k < 4; k++){ v += a * n(x); x = x * 2.03 + 17.3; a *= 0.5; }
  return v;
}
float field(vec2 q, float t){
  vec2 w = vec2(fbm(q + vec2(0.0, t * 0.6)), fbm(q + vec2(5.2, 1.3 - t * 0.5)));
  return fbm(q + 1.6 * w + vec2(t * 0.35, -t * 0.2));
}
// Anti-aliased line where f crosses a multiple of 1/levels; width in screen pixels.
float contour(float f, float levels, float width){
  float x = f * levels;
  float d = abs(fract(x - 0.5) - 0.5);
  float w = max(fwidth(x), 1e-4);
  return 1.0 - smoothstep(width * 0.5, width * 0.5 + 1.0, d / w);
}
void main(){
  vec2 uv = gl_FragCoord.xy / uRes.y;
  float a = field(uv * 1.35 + vec2(0.0, uScroll * 0.55), uTime);
  float b = field(uv * 2.1 + vec2(9.0, uScroll * 1.1), uTime * 1.3 + 4.0);
  float la = contour(a, 14.0, 1.0);
  float lb = contour(b, 12.0, 1.0);
  // Softer toward the left, where the chapter copy sits.
  float v = smoothstep(0.0, 0.55, gl_FragCoord.x / uRes.x) * 0.6 + 0.4;
  float k = (la * 0.85 + lb * 0.45) * uAlpha * v;
  gl_FragColor = vec4(mix(uBg, uLine, clamp(k, 0.0, 1.0)), 1.0);
}`;

function hex(h: string): [number, number, number] {
  const n = parseInt(h.replace("#", ""), 16);
  return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function ContourBackdrop({
  tone,
  line,
  reduced,
  scrollRef,
  alpha = 0.28,
}: {
  tone: string;
  line: string;
  reduced: boolean;
  /** Section element: scroll progress is measured through it. */
  scrollRef: React.RefObject<HTMLElement | null>;
  alpha?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef({ bg: hex(tone), bgT: hex(tone), line: hex(line), scroll: 0 });
  const [gl, setGl] = useState<"pending" | "ok" | "none">("pending");

  useEffect(() => {
    live.current.bgT = hex(tone);
    if (reduced) live.current.bg = hex(tone);
  }, [tone, reduced]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData || (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 2)) {
      setGl("none"); // weak device or Save-Data: the static contour frame only
      return;
    }
    const ctx = (el.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true }) ||
      null) as WebGLRenderingContext | null;
    if (!ctx) {
      setGl("none");
      return;
    }
    if (!ctx.getExtension("OES_standard_derivatives")) {
      setGl("none");
      return;
    }
    const sh = (type: number, src: string) => {
      const s = ctx.createShader(type)!;
      ctx.shaderSource(s, src);
      ctx.compileShader(s);
      return s;
    };
    const prog = ctx.createProgram()!;
    ctx.attachShader(prog, sh(ctx.VERTEX_SHADER, VERT));
    ctx.attachShader(prog, sh(ctx.FRAGMENT_SHADER, FRAG));
    ctx.linkProgram(prog);
    if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) {
      setGl("none");
      return;
    }
    ctx.useProgram(prog);
    const buf = ctx.createBuffer();
    ctx.bindBuffer(ctx.ARRAY_BUFFER, buf);
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(prog, "p");
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);
    const U = (n: string) => ctx.getUniformLocation(prog, n);
    const uRes = U("uRes"), uTime = U("uTime"), uScroll = U("uScroll"), uBg = U("uBg"), uLine = U("uLine"), uAlpha = U("uAlpha");

    const phone = window.matchMedia("(max-width: 767px)").matches;
    const scale = phone ? 0.42 : 0.55; // lines are soft: render small, let CSS scale up
    const resize = () => {
      const w = Math.max(2, Math.round(el.clientWidth * scale));
      const h = Math.max(2, Math.round(el.clientHeight * scale));
      if (el.width !== w || el.height !== h) {
        el.width = w;
        el.height = h;
        ctx.viewport(0, 0, w, h);
      }
    };

    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let t0 = performance.now();
    const frame = (now: number) => {
      raf = 0;
      if (!running) return;
      const minGap = phone ? 33 : 16;
      if (now - last >= minGap) {
        last = now;
        resize();
        const L = live.current;
        for (let i = 0; i < 3; i++) L.bg[i] += (L.bgT[i] - L.bg[i]) * 0.06;
        ctx.uniform2f(uRes, el.width, el.height);
        ctx.uniform1f(uTime, ((now - t0) / 1000) * 0.045);
        ctx.uniform1f(uScroll, L.scroll);
        ctx.uniform3f(uBg, L.bg[0], L.bg[1], L.bg[2]);
        ctx.uniform3f(uLine, L.line[0], L.line[1], L.line[2]);
        ctx.uniform1f(uAlpha, alpha);
        ctx.drawArrays(ctx.TRIANGLES, 0, 3);
      }
      raf = requestAnimationFrame(frame);
    };
    const draw = (time: number) => {
      resize();
      const L = live.current;
      L.bg = [...L.bgT] as [number, number, number];
      ctx.uniform2f(uRes, el.width, el.height);
      ctx.uniform1f(uTime, time);
      ctx.uniform1f(uScroll, L.scroll);
      ctx.uniform3f(uBg, L.bg[0], L.bg[1], L.bg[2]);
      ctx.uniform3f(uLine, L.line[0], L.line[1], L.line[2]);
      ctx.uniform1f(uAlpha, alpha);
      ctx.drawArrays(ctx.TRIANGLES, 0, 3);
    };

    const onScroll = () => {
      const sec = scrollRef.current;
      if (!sec) return;
      // A viewport-fixed backdrop never moves, so its parallax follows the page scroll.
      const top = getComputedStyle(sec).position === "fixed" ? -window.scrollY : sec.getBoundingClientRect().top;
      live.current.scroll = (-top / Math.max(1, window.innerHeight)) * 0.35;
      if (reduced) draw(1.7);
    };
    const update = () => {
      const want = !reduced && visible && document.visibilityState === "visible";
      if (want && !running) {
        running = true;
        raf = requestAnimationFrame(frame);
      } else if (!want && running) {
        running = false;
        if (raf) cancelAnimationFrame(raf);
      }
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      update();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => reduced && draw(1.7));
    onScroll();
    setGl("ok");
    if (reduced) draw(1.7);
    else update();
    return () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("scroll", onScroll);
      ctx.getExtension("WEBGL_lose_context")?.loseContext();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      {gl === "none" && (
        <div
          className="absolute inset-0 opacity-40"
          style={{ backgroundImage: "url(/home-contours.svg)", backgroundSize: "cover", backgroundPosition: "center" }}
        />
      )}
      <canvas ref={canvas} className="absolute inset-0 h-full w-full" style={{ display: gl === "none" ? "none" : "block" }} />
    </div>
  );
}
