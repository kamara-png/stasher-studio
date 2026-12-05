"use client";

import { useEffect, useRef } from "react";
import { fragmentShader, vertexShader } from "./grainGradientShaders";

// melon.studio hero: paper-shaders grainGradient, u_shape=1 (sine wave).
const FRAME = 10500;
const SPEED = 0.8;
const COLORS = [
  [0.470588, 0.270588, 0.878431, 1], // #7845E0
  [0.580392, 0.337255, 1, 1], // #9456FF
  [0.596078, 0.388235, 1, 1], // #9863FF
];

const compile = (gl: WebGL2RenderingContext, type: number, source: string) => {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
};

export default function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl2", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: true,
    });
    if (!gl) return;

    const vertex = compile(gl, gl.VERTEX_SHADER, vertexShader);
    const fragment = compile(gl, gl.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const u = {
      time: uniform("u_time"),
      resolution: uniform("u_resolution"),
      pixelRatio: uniform("u_pixelRatio"),
      imageAspectRatio: uniform("u_imageAspectRatio"),
      originX: uniform("u_originX"),
      originY: uniform("u_originY"),
      worldWidth: uniform("u_worldWidth"),
      worldHeight: uniform("u_worldHeight"),
      fit: uniform("u_fit"),
      scale: uniform("u_scale"),
      rotation: uniform("u_rotation"),
      offsetX: uniform("u_offsetX"),
      offsetY: uniform("u_offsetY"),
      noiseTexture: uniform("u_noiseTexture"),
      colorBack: uniform("u_colorBack"),
      colors: uniform("u_colors[0]"),
      colorsCount: uniform("u_colorsCount"),
      softness: uniform("u_softness"),
      intensity: uniform("u_intensity"),
      noise: uniform("u_noise"),
      shape: uniform("u_shape"),
    };

    gl.uniform1f(u.imageAspectRatio, 1);
    gl.uniform1f(u.originX, 0.5);
    gl.uniform1f(u.originY, 0.5);
    gl.uniform1f(u.worldWidth, 0);
    gl.uniform1f(u.worldHeight, 0);
    gl.uniform1f(u.fit, 1);
    gl.uniform1f(u.scale, 1.82);
    gl.uniform1f(u.rotation, 180);
    gl.uniform1f(u.offsetX, 0.04);
    gl.uniform1f(u.offsetY, 0.02);
    gl.uniform4f(u.colorBack, 0, 0, 0, 0);
    gl.uniform4fv(
      u.colors,
      new Float32Array([...COLORS.flat(), ...new Array(16).fill(0)])
    );
    gl.uniform1f(u.colorsCount, 3);
    gl.uniform1f(u.softness, 1);
    gl.uniform1f(u.intensity, 0.08);
    gl.uniform1f(u.noise, 0);
    gl.uniform1f(u.shape, 1);

    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGBA,
      1,
      1,
      0,
      gl.RGBA,
      gl.UNSIGNED_BYTE,
      new Uint8Array([128, 128, 128, 255])
    );
    gl.uniform1i(u.noiseTexture, 0);

    const hero = canvas.closest<HTMLElement>(".hero");
    const inner = hero?.querySelector<HTMLElement>("div[class*='inner']");

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      const visualScale = window.visualViewport?.scale ?? 1;
      const scale = Math.max(dpr, 2) * visualScale;
      const maxPixels =
        dpr >= 2 || rect.width * rect.height * dpr * dpr > 4e6
          ? 1600000
          : 2600000;
      const width = Math.round(rect.width * scale);
      const height = Math.round(rect.height * scale);
      const fit = Math.min(1, Math.sqrt(maxPixels / (width * height)));
      const w = Math.round(width * fit);
      const h = Math.round(height * fit);
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(u.resolution, w, h);
      gl.uniform1f(u.pixelRatio, w / Math.max(1, Math.round(rect.width)));
    };

    const onScroll = () => {
      if (!hero || !inner) return;
      const height = hero.offsetHeight || window.innerHeight;
      const position = Math.max(0, Math.min(window.scrollY, height));
      const phone = window.matchMedia("(max-width: 809.98px)").matches;
      const y = (position * 0.4 * (phone ? 0.5 : 1)).toFixed(2);
      inner.style.transform = position ? `translate3d(0, ${y}px, 0)` : "";
      const fade = (position / height - 0.03) / (0.22 - 0.03);
      hero.style.setProperty(
        "--hero-fade",
        Math.min(1, Math.max(0, fade)).toFixed(3)
      );
    };

    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    let imageReady = false;
    const image = new Image();
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
      );
      imageReady = true;
    };
    image.src = "/brand/noise.png";

    let frame = FRAME;
    let last = 0;
    let raf = 0;
    let visible = true;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const render = (now: number) => {
      raf = requestAnimationFrame(render);
      if (!imageReady || document.hidden || !visible) {
        last = now;
        return;
      }
      if (last) frame += (now - last) * SPEED;
      last = now;
      gl.uniform1f(u.time, frame * 0.001);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (reduced) cancelAnimationFrame(raf);
    };
    raf = requestAnimationFrame(render);

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0 }
    );
    visibilityObserver.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      visibilityObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (inner) inner.style.transform = "";
      hero?.style.removeProperty("--hero-fade");
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        display: "block",
        contain: "strict",
        zIndex: -1,
      }}
    />
  );
}
