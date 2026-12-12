"use client";

import { useEffect } from "react";

// A dependency-free, Lenis-style inertia scroll: wheel input is accumulated
// into a target position and the page eases towards it every frame. Native
// scrolling (keyboard, touch, scrollbar) is left alone and re-syncs the target.
// Respects prefers-reduced-motion and skips nested scrollable elements.
export default function SmoothScroll() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduce.matches) return;

    const root = document.documentElement;
    const ease = 0.1;
    let target = window.scrollY;
    let current = window.scrollY;
    let raf = 0;
    let animating = false;

    const max = () => Math.max(0, root.scrollHeight - window.innerHeight);
    const clamp = (value: number) => Math.max(0, Math.min(max(), value));

    const tick = () => {
      current += (target - current) * ease;
      if (Math.abs(target - current) < 0.5) {
        current = target;
        animating = false;
      }
      window.scrollTo(0, current);
      raf = animating ? requestAnimationFrame(tick) : 0;
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const goTo = (top: number) => {
      target = clamp(top);
      animating = true;
      start();
    };

    const isNestedScroller = (node: EventTarget | null) => {
      let el = node as HTMLElement | null;
      while (el && el !== document.body && el !== root) {
        const style = getComputedStyle(el);
        if (
          /(auto|scroll)/.test(style.overflowY) &&
          el.scrollHeight > el.clientHeight + 1
        ) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.defaultPrevented) return;
      if (isNestedScroller(event.target)) return;
      event.preventDefault();
      const unit =
        event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      target = clamp(target + event.deltaY * unit);
      animating = true;
      start();
    };

    // Native scrolling (keys, touch, scrollbar) wins whenever we're idle.
    const onScroll = () => {
      if (!animating) target = current = window.scrollY;
    };

    // Any direct interaction cancels a running inertia animation.
    const cancel = () => {
      animating = false;
      target = current = window.scrollY;
    };
    const onKey = (event: KeyboardEvent) => {
      if (
        ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(
          event.key
        )
      ) {
        cancel();
      }
    };

    // Anchor links: ease to the section, offset for the fixed header.
    const onClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest?.(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute("href");
      if (!hash || hash.length < 2) return;
      if (anchor.origin !== window.location.origin) return;
      const section = document.querySelector(hash);
      if (!section) return;
      event.preventDefault();
      const top =
        section.getBoundingClientRect().top +
        window.scrollY -
        Math.min(120, window.innerHeight * 0.14);
      goTo(top);
      window.history.pushState(null, "", hash);
    };

    // While the inertia scroll runs, programmatic scrolls must be instant so
    // CSS smooth scrolling doesn't fight the animation.
    root.style.scrollBehavior = "auto";
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", cancel, { passive: true });
    document.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      root.style.scrollBehavior = "";
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", cancel);
      document.removeEventListener("click", onClick);
    };
  }, []);

  return null;
}
