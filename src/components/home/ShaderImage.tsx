"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { fragmentShader, vertexShader } from "./distortionShaders";
import { subscribeVelocity, velocityState } from "./scrollVelocity";
import styles from "./ShaderImage.module.css";

export default function ShaderImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    const canvas = canvasRef.current;
    if (!host || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const gl = canvas.getContext("webgl2", {
      alpha: false,
      antialias: true,
      depth: false,
      premultipliedAlpha: false,
    });
    if (!gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error("Distortion shader:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vertex = compile(gl.VERTEX_SHADER, vertexShader);
    const fragment = compile(gl.FRAGMENT_SHADER, fragmentShader);
    if (!vertex || !fragment) return;
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.error("Distortion program:", gl.getProgramInfoLog(program));
      return;
    }
    gl.useProgram(program);

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([
        -1, -1, 0, 0, 1, -1, 1, 0, -1, 1, 0, 1, 1, 1, 1, 1,
      ]),
      gl.STATIC_DRAW
    );
    const posLoc = gl.getAttribLocation(program, "a_pos");
    const uvLoc = gl.getAttribLocation(program, "a_uv");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(uvLoc);
    gl.vertexAttribPointer(uvLoc, 2, gl.FLOAT, false, 16, 8);

    const u = {
      texture: gl.getUniformLocation(program, "uTexture"),
      textureSize: gl.getUniformLocation(program, "uTextureSize"),
      quadSize: gl.getUniformLocation(program, "uQuadSize"),
      time: gl.getUniformLocation(program, "uTime"),
      scrollVelocity: gl.getUniformLocation(program, "uScrollVelocity"),
      velocityStrength: gl.getUniformLocation(program, "uVelocityStrength"),
    };
    gl.uniform1i(u.texture, 0);

    const texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    let ready = false;
    const image = new window.Image();
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        image
      );
      gl.uniform2f(u.textureSize, image.naturalWidth, image.naturalHeight);
      ready = true;
      canvas.classList.add(styles.ready);
      kick();
    };
    image.src = src;

    const resize = () => {
      const rect = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      gl.viewport(0, 0, w, h);
      gl.uniform2f(u.quadSize, rect.width, rect.height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    const unsubscribe = subscribeVelocity();
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let time = 0;

    const render = (now: number) => {
      raf = 0;
      if (!visible || !ready) return;
      const dt = Math.min(64, now - last) * 0.001;
      last = now;
      time += dt;

      gl.uniform1f(u.time, time);
      gl.uniform1f(u.scrollVelocity, velocityState.v);
      gl.uniform1f(u.velocityStrength, velocityState.s);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

      raf = requestAnimationFrame(render);
    };

    const kick = () => {
      if (!raf && visible && ready) {
        last = performance.now();
        raf = requestAnimationFrame(render);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        if (visible) kick();
      },
      { rootMargin: "20% 0px" }
    );
    io.observe(host);

    return () => {
      unsubscribe();
      cancelAnimationFrame(raf);
      io.disconnect();
      observer.disconnect();
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
      gl.deleteProgram(program);
      gl.deleteShader(vertex);
      gl.deleteShader(fragment);
    };
  }, [src]);

  return (
    <span className={styles.host} ref={hostRef}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 809.98px) calc(100vw - 48px), 52vw"
        className={styles.fallback}
      />
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </span>
  );
}
