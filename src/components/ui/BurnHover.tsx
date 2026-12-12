"use client";

import { useEffect } from "react";

import {
  createPixelField,
  DURATIONS,
  parseColor,
  type PixelField,
} from "@/components/home/pixelBurn";

type State = { host: HTMLElement | null; field: PixelField | null };

// Applies the same dithered pixel burn as the client wall to any element
// marked with [data-burn] (links, buttons). One global mount covers the whole
// site: a MutationObserver picks up elements from client-side navigation.
export default function BurnHover() {
  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine), (prefers-reduced-motion: reduce)"
    );
    if (!media.matches) return;

    const bound = new WeakSet<HTMLElement>();

    const attach = (el: HTMLElement) => {
      if (bound.has(el)) return;
      bound.add(el);

      const state: State = { host: null, field: null };

      const pointAt = (event: PointerEvent) => {
        const rect = el.getBoundingClientRect();
        return {
          x: Math.min(rect.width, Math.max(0, event.clientX - rect.left)),
          y: Math.min(rect.height, Math.max(0, event.clientY - rect.top)),
        };
      };

      const start = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        if (!state.host) {
          state.host = document.createElement("span");
          state.host.className = "fx-burn";
          state.host.setAttribute("aria-hidden", "true");
          el.prepend(state.host);
          const declared = getComputedStyle(el)
            .getPropertyValue("--burn-color")
            .trim();
          state.field = createPixelField(state.host, {
            fill: parseColor(declared || "#551ed7"),
            rest: 0,
          });
        }
        state.field?.fill(1, pointAt(event), DURATIONS.fill);
      };

      const stop = (event: PointerEvent) => {
        if (event.pointerType === "touch") return;
        state.field?.fill(0, pointAt(event), DURATIONS.chipOut);
      };

      el.addEventListener("pointerenter", start);
      el.addEventListener("pointerleave", stop);
    };

    const scan = () =>
      document
        .querySelectorAll<HTMLElement>("[data-burn]")
        .forEach((el) => attach(el));

    scan();
    const observer = new MutationObserver(scan);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return null;
}
