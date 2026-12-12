"use client";

import { useEffect } from "react";
import {
  createPixelField,
  DURATIONS,
  parseColor,
  type PixelField,
  type Point,
} from "./pixelBurn";

type State = { host: HTMLElement; on: boolean; field: PixelField };

const pointAt = (host: HTMLElement, event?: Event): Point => {
  const rect = host.getBoundingClientRect();
  const pointer = event as MouseEvent | undefined;
  if (
    !pointer ||
    typeof pointer.clientX !== "number" ||
    typeof pointer.clientY !== "number"
  ) {
    return { x: rect.width / 2, y: rect.height / 2 };
  }
  const clamp = (v: number, max: number) => Math.min(max, Math.max(0, v));
  return {
    x: clamp(pointer.clientX - rect.left, rect.width),
    y: clamp(pointer.clientY - rect.top, rect.height),
  };
};

// Port of melon.studio's client-burn wiring: a canvas burn follows the
// pointer across each logo cell and toggles `data-lit` as it covers the mark.
export default function ClientsBurn() {
  useEffect(() => {
    const lists = Array.from(
      document.querySelectorAll<HTMLElement>("[data-fx-cl]")
    );
    if (!lists.length) return;

    const cleanups: Array<() => void> = [];

    for (const list of lists) {
      const fields = new Map<HTMLElement, State>();
      let controller: AbortController | null = null;

      const cellOf = (target: EventTarget | null) =>
        target instanceof Element
          ? target.closest<HTMLElement>("[data-fx-cl-in]")
          : null;

      const destroy = (cell: HTMLElement) => {
        const state = fields.get(cell);
        if (!state) return;
        fields.delete(cell);
        state.field.destroy();
        state.host.remove();
        cell.removeAttribute("data-lit");
      };

      const start = (cell: HTMLElement, event?: PointerEvent | FocusEvent) => {
        // Only the hovered cell animates: any other running burn is stopped.
        for (const other of [...fields.keys()]) {
          if (other !== cell) stop(other);
        }
        let state = fields.get(cell);
        if (!state) {
          const host = document.createElement("span");
          host.className = "fx-cl-burn";
          host.setAttribute("aria-hidden", "true");
          cell.prepend(host);

          const probe = document.createElement("i");
          probe.style.color = "var(--cl-lit)";
          cell.append(probe);
          const lit = getComputedStyle(probe).color;
          probe.remove();

          const next: State = {
            host,
            on: true,
            field: null as unknown as PixelField,
          };
          next.field = createPixelField(host, {
            fill: parseColor(lit),
            rest: 0,
            onCover: (rows, scale) => {
              if (rows) {
                const mark = cell
                  .querySelector<HTMLElement>("[class*='mark']")
                  ?.getBoundingClientRect();
                const box = host.getBoundingClientRect();
                const col = mark
                  ? Math.floor(
                      (mark.left + mark.width / 2 - box.left) / scale
                    )
                  : rows.length >> 1;
                cell.toggleAttribute(
                  "data-lit",
                  (rows[Math.min(rows.length - 1, Math.max(0, col))] ?? 0) >
                    0.5
                );
              } else if (next.on) {
                cell.setAttribute("data-lit", "");
              } else {
                destroy(cell);
              }
            },
          });
          state = next;
          fields.set(cell, state);
        }
        state.on = true;
        state.field.fill(1, pointAt(state.host, event), DURATIONS.fill);
      };

      const stop = (cell: HTMLElement, event?: PointerEvent | FocusEvent) => {
        const state = fields.get(cell);
        if (!state?.on) return;
        state.on = false;
        if (
          !state.field.fill(0, pointAt(state.host, event), DURATIONS.chipOut)
        ) {
          destroy(cell);
        }
      };

      const owns = (cell: HTMLElement, event: PointerEvent | FocusEvent) =>
        !(
          event.relatedTarget instanceof Node &&
          cell.contains(event.relatedTarget)
        );

      const onOver = (event: PointerEvent) => {
        const cell = cellOf(event.target);
        if (cell && event.pointerType !== "touch" && owns(cell, event)) {
          start(cell, event);
        }
      };
      const onOut = (event: PointerEvent) => {
        const cell = cellOf(event.target);
        if (
          cell &&
          event.pointerType !== "touch" &&
          owns(cell, event) &&
          !cell.matches(":focus-visible")
        ) {
          stop(cell, event);
        }
      };
      const onFocusIn = (event: FocusEvent) => {
        const cell = cellOf(event.target);
        if (cell?.matches(":focus-visible")) start(cell, event);
      };
      const onFocusOut = (event: FocusEvent) => {
        const cell = cellOf(event.target);
        if (cell && !cell.matches(":hover")) stop(cell, event);
      };
      // The pointer leaving the wall (or the page scrolling under it) ends every burn.
      const onLeave = () => {
        for (const cell of [...fields.keys()]) stop(cell);
      };
      const apply = (enabled: boolean) => {
        if (!!controller === enabled) return;
        if (!enabled) {
          list.removeAttribute("data-burn");
          controller?.abort();
          controller = null;
          for (const cell of [...fields.keys()]) destroy(cell);
          return;
        }
        list.setAttribute("data-burn", "");
        controller = new AbortController();
        const { signal } = controller;
        list.addEventListener("pointerover", onOver, { signal });
        list.addEventListener("pointerout", onOut, { signal });
        list.addEventListener("pointerleave", onLeave, { signal });
        window.addEventListener("scroll", onLeave, { passive: true, signal });
        list.addEventListener("focusin", onFocusIn, { signal });
        list.addEventListener("focusout", onFocusOut, { signal });
      };

      const media = window.matchMedia(
        "(hover: none), (prefers-reduced-motion: reduce)"
      );
      apply(!media.matches);
      const onChange = () => apply(!media.matches);
      media.addEventListener("change", onChange);

      cleanups.push(() => {
        media.removeEventListener("change", onChange);
        apply(false);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
