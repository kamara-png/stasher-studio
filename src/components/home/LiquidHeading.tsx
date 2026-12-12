"use client";

import { Fragment, useEffect, useRef, type CSSProperties } from "react";
import styles from "./LiquidHeading.module.css";

const SVG_NS = "http://www.w3.org/2000/svg";

// Exact constants from melon.studio's liquid-head effect.
const MAX = 40;
const EXP = 1.6;
const WHITE = 8;
const HEAD_EM = 0.24;
const REGION = 3;
const CUTOFF = 0.25;
const DURATION = 1060;
let filterCount = 0;

const matrixValues = (blur: number, max: number) => {
  const r = Math.min(
    0.42,
    0.5 * Math.min(1, 0.19 + 5.3 / Math.max(blur * (40 / max), 0.01))
  );
  const alpha = 24 - 18 * Math.min(1, blur / max);
  return `1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 ${alpha.toFixed(3)} ${(
    0.5 -
    alpha * r
  ).toFixed(3)}`;
};

export default function LiquidHeading({
  text,
  children,
  className = "",
  id,
  as: Tag = "h2",
  emphasis,
  style,
}: {
  text?: string;
  children?: React.ReactNode;
  className?: string;
  id?: string;
  as?: "h1" | "h2" | "h3" | "p";
  /**
   * Word or phrase (or several) from `text` that keeps the alternate display
   * face permanently, instead of only while hovered. Matching is
   * case-insensitive and compares whole words.
   * Text mode only: rich `children` keep their own markup.
   */
  emphasis?: string | string[];
  /** Extra styles, e.g. per-surface colour variables. */
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const hasChildren = children != null;
  const words = text == null ? [] : text.split(" ");

  // Which words of `text` carry the permanent alternate styling.
  const emphasisWords = new Set<number>();
  const phrases =
    emphasis == null ? [] : Array.isArray(emphasis) ? emphasis : [emphasis];
  for (const phrase of phrases) {
    const parts = phrase.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (!parts.length) continue;
    for (let start = 0; start + parts.length <= words.length; start += 1) {
      if (parts.every((part, i) => words[start + i].toLowerCase() === part)) {
        for (let i = 0; i < parts.length; i += 1) emphasisWords.add(start + i);
      }
    }
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const chars = Array.from(el.querySelectorAll<HTMLElement>(`.${styles.char}`));

    // Lock each character's measured width, exactly like melon's ts-locked.
    let locked = false;
    const measure = () => {
      for (const char of chars) {
        char.style.setProperty(
          "--ts-w",
          `${char.getBoundingClientRect().width.toFixed(3)}px`
        );
      }
      if (!locked) {
        el.classList.add(styles.locked);
        locked = true;
      }
    };
    document.fonts.ready.then(measure);

    // melon swaps the hovered character to the display face and keeps it
    // there briefly after the pointer leaves (we hold it longer than they do).
    const HOLD_MS = 2500;
    const altTimers = new Map<HTMLElement, number>();
    let hot: HTMLElement | null = null;

    const release = (char: HTMLElement) => {
      window.clearTimeout(altTimers.get(char));
      altTimers.set(
        char,
        window.setTimeout(() => {
          char.classList.remove(styles.alt);
          altTimers.delete(char);
        }, HOLD_MS)
      );
    };

    const setHot = (char: HTMLElement | null) => {
      if (char === hot) return;
      if (hot) release(hot);
      hot = char;
      if (char) {
        window.clearTimeout(altTimers.get(char));
        altTimers.delete(char);
        char.classList.add(styles.alt);
      }
    };

    const charAt = (x: number, y: number) => {
      for (const word of Array.from(el.querySelectorAll<HTMLElement>(`.${styles.word}`))) {
        const rect = word.getBoundingClientRect();
        if (x < rect.left || x > rect.right || y < rect.top || y > rect.bottom) {
          continue;
        }
        for (const char of Array.from(word.querySelectorAll<HTMLElement>(`.${styles.char}`))) {
          const cr = char.getBoundingClientRect();
          if (x >= cr.left && x < cr.right && y >= cr.top && y < cr.bottom) {
            return char;
          }
        }
      }
      return null;
    };

    const onPointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
      if (!locked) measure();
      setHot(charAt(event.clientX, event.clientY));
    };
    const onLeave = () => setHot(null);

    if (chars.length) {
      el.addEventListener("pointerenter", onPointer);
      el.addEventListener("pointermove", onPointer);
      el.addEventListener("pointerleave", onLeave);
    }

    const cleanupHover = () => {
      el.removeEventListener("pointerenter", onPointer);
      el.removeEventListener("pointermove", onPointer);
      el.removeEventListener("pointerleave", onLeave);
      for (const [char, timer] of altTimers) {
        window.clearTimeout(timer);
        char.classList.remove(styles.alt);
      }
      altTimers.clear();
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let defs: SVGSVGElement | null = null;
    let filter: SVGFilterElement | null = null;
    let blurNode: SVGElement | null = null;
    let matrixNode: SVGElement | null = null;

    if (!reduced) {
      defs = document.querySelector<SVGSVGElement>("svg.fx-defs");
      if (!defs) {
        defs = document.createElementNS(SVG_NS, "svg");
        defs.setAttribute("class", "fx-defs");
        defs.setAttribute("width", "0");
        defs.setAttribute("height", "0");
        defs.setAttribute("aria-hidden", "true");
        defs.setAttribute("focusable", "false");

        const base = document.createElementNS(SVG_NS, "filter");
        base.id = "liquid";
        for (const [key, value] of Object.entries({
          x: "-20%",
          y: "-40%",
          width: "140%",
          height: "180%",
        })) {
          base.setAttribute(key, value);
        }
        base.setAttribute("color-interpolation-filters", "sRGB");

        const baseBlur = document.createElementNS(SVG_NS, "feGaussianBlur");
        baseBlur.setAttribute("in", "SourceGraphic");
        baseBlur.setAttribute("stdDeviation", "0");
        baseBlur.setAttribute("result", "b");

        const baseMatrix = document.createElementNS(SVG_NS, "feColorMatrix");
        baseMatrix.setAttribute("in", "b");
        baseMatrix.setAttribute("type", "matrix");
        baseMatrix.setAttribute(
          "values",
          "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 24 -10"
        );

        base.append(baseBlur, baseMatrix);
        defs.append(base);
        document.body.append(defs);
      }

      filter = defs.firstElementChild?.cloneNode(true) as SVGFilterElement;
      filter.id = `liquid-${++filterCount}`;
      defs.append(filter);
      blurNode = filter.querySelector("feGaussianBlur");
      matrixNode = filter.querySelector("feColorMatrix");
    }

    let max = 2;
    const region = () => {
      if (!filter) return;
      const pad = max * REGION;
      const w = Math.max(1, el.offsetWidth);
      const h = Math.max(1, el.offsetHeight);
      filter.setAttribute("x", (-pad / w).toFixed(4));
      filter.setAttribute("width", (1 + (2 * pad) / w).toFixed(4));
      filter.setAttribute("y", (-pad / h).toFixed(4));
      filter.setAttribute("height", (1 + (2 * pad) / h).toFixed(4));
    };

    const paint = (blur: number) => {
      if (blur <= CUTOFF) {
        el.style.filter = "none";
        el.style.color = "";
        el.style.removeProperty("--liquid");
        return;
      }
      el.style.setProperty("--liquid", blur.toFixed(2));
      el.style.filter = filter ? `url("#${filter.id}")` : "";
      el.style.color = `color-mix(in srgb, var(--liquid-from) ${(
        Math.min(1, (blur * WHITE) / max) * 100
      ).toFixed(1)}%, var(--liquid-rest, currentColor))`;
      blurNode?.setAttribute("stdDeviation", blur.toFixed(2));
      matrixNode?.setAttribute("values", matrixValues(blur, max));
    };

    const blurAt = (progress: number) =>
      progress >= 1 ? 0 : max * Math.pow(1 - progress, EXP);

    const updateScroll = () => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(
        1,
        Math.max(0, (vh - rect.top) / (vh * 0.6))
      );
      paint(blurAt(progress));
    };

    const recalc = () => {
      max = Math.max(
        2,
        Math.min(MAX, HEAD_EM * parseFloat(getComputedStyle(el).fontSize))
      );
      region();
      updateScroll();
    };

    if (reduced) {
      paint(0);
    } else {
      recalc();

      let raf = 0;
      let start = 0;
      let running = false;

      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / DURATION);
        paint(blurAt(progress));
        if (progress < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          running = false;
          paint(0);
        }
      };

      const land = () => {
        if (running) return;
        running = true;
        cancelAnimationFrame(raf);
        start = performance.now();
        raf = requestAnimationFrame(tick);
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) land();
        },
        { threshold: 0 }
      );
      observer.observe(el);

      const onScroll = () => {
        if (!running) updateScroll();
      };
      const onResize = () => {
        recalc();
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onResize);

      return () => {
        cleanupHover();
        cancelAnimationFrame(raf);
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onResize);
        filter?.remove();
        el.style.filter = "";
        el.style.color = "";
        el.style.removeProperty("--liquid");
        el.classList.remove(styles.locked);
      };
    }

    return () => {
      cleanupHover();
      el.style.filter = "";
      el.style.color = "";
      el.style.removeProperty("--liquid");
      el.classList.remove(styles.locked);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      className={`${hasChildren ? styles.text : styles.title} ${className}`}
      style={style}
      aria-label={hasChildren ? undefined : text}
    >
      {hasChildren
        ? children
        : words.map((word, wordIndex) => (
            <Fragment key={`${word}-${wordIndex}`}>
              <span className={styles.word} aria-hidden="true">
                {Array.from(word).map((char, charIndex) => (
                  <span
                    key={charIndex}
                    className={`${styles.char}${
                      emphasisWords.has(wordIndex) ? ` ${styles.emph}` : ""
                    }`}
                  >
                    {char}
                  </span>
                ))}
              </span>
              {/* A plain space outside the nowrap word span: keeps words whole
                  but lets the heading wrap between them. */}
              {wordIndex < words.length - 1 ? " " : null}
            </Fragment>
          ))}
    </Tag>
  );
}
