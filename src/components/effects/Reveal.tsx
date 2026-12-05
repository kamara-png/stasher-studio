"use client";

import { useEffect } from "react";

// Adds melon's reveal transitions to every [data-anim] element on the page.
export default function Reveal() {
  useEffect(() => {
    const root = document.documentElement;
    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-anim]")
    );
    if (!items.length) return;

    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      items.forEach((el) => el.classList.add("is-in"));
      return;
    }

    root.classList.add("motion");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -5% 0px", threshold: 0.05 }
    );
    items.forEach((el) => observer.observe(el));

    const revealPassed = () => {
      for (const el of items) {
        if (
          !el.classList.contains("is-in") &&
          el.getBoundingClientRect().top < window.innerHeight * 0.98
        ) {
          el.classList.add("is-in");
        }
      }
    };
    window.addEventListener("scroll", revealPassed, { passive: true });
    revealPassed();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealPassed);
      root.classList.remove("motion");
    };
  }, []);

  return null;
}
