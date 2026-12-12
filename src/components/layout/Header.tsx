"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import styles from "./Header.module.css";
import { createBurnOverlay } from "./burnOverlay";
import {
  buildField,
  contourPath,
  easeSineInOut,
  levelField,
  radiusAt,
  type BurnField,
  type Origin,
} from "./ptx";

const CELL = 8;
const DURATION = 1100;
const REVEAL_AT = 0.55;

type Theme = "light" | "dark";

type Rgb = { r: number; g: number; b: number; a: number };

const parseRgb = (value: string): Rgb | null => {
  const match = value.match(/^rgba?\(([^)]+)\)$/);
  if (!match) return null;
  const parts = match[1].split(/[\s,/]+/).filter(Boolean).map(Number);
  if (parts.length < 3 || parts.some((part) => Number.isNaN(part))) return null;
  return { r: parts[0], g: parts[1], b: parts[2], a: parts[3] ?? 1 };
};

const relativeLuminance = ({ r, g, b }: Rgb) => {
  const channel = (value: number) => {
    const unit = value / 255;
    return unit <= 0.04045 ? unit / 12.92 : ((unit + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
};

// Where white and dark ink have equal contrast (~0.18 luminance); anything
// brighter than this reads better with the near-black ink.
const LIGHT_BG = 0.2;

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [pressed, setPressed] = useState(false);
  const [logoTheme, setLogoTheme] = useState<Theme>("dark");
  const [navTheme, setNavTheme] = useState<Theme>("dark");
  const [resolved, setResolved] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const prepared = useRef<{ origin: Origin; field: BurnField; time: number } | null>(
    null
  );

  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)
      ? "page"
      : undefined;

  // melon prepares the noise field on pointerdown so it is ready before the
  // view transition starts (and only reuses it for 2.5 seconds).
  useEffect(() => {
    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href]") as HTMLAnchorElement | null;
      if (!anchor || anchor.origin !== window.location.origin) return;

      const origin: Origin = {
        x: Math.min(1, Math.max(0, event.clientX / window.innerWidth)),
        y: Math.min(1, Math.max(0, event.clientY / window.innerHeight)),
      };
      prepared.current = {
        origin,
        field: buildField(window.innerWidth, window.innerHeight, CELL, origin),
        time: performance.now(),
      };
    };
    window.addEventListener("pointerdown", onDown, { capture: true, passive: true });
    return () => window.removeEventListener("pointerdown", onDown, { capture: true });
  }, []);

  // Sample what is painted behind the logo and the nav, then flip each to the
  // ink that contrasts with it. Runs once per scroll frame at most, so the
  // header follows the site's alternating dark and light sections without a
  // blend mode.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let frame = 0;

    const themeAt = (x: number, y: number): Theme => {
      for (const element of document.elementsFromPoint(x, y)) {
        if (header.contains(element)) continue;
        for (
          let node: Element | null = element;
          node;
          node = node.parentElement
        ) {
          const color = parseRgb(getComputedStyle(node).backgroundColor);
          if (color && color.a > 0.8) {
            return relativeLuminance(color) > LIGHT_BG ? "light" : "dark";
          }
        }
      }
      return "dark";
    };

    const measure = () => {
      frame = 0;
      const logo = logoRef.current;
      const nav = navRef.current;
      if (!logo || !nav) return;
      const logoBox = logo.getBoundingClientRect();
      const navBox = nav.getBoundingClientRect();
      setLogoTheme(
        themeAt(logoBox.left + logoBox.width / 2, logoBox.top + logoBox.height / 2)
      );
      setNavTheme(
        themeAt(navBox.left + navBox.width / 2, navBox.top + navBox.height / 2)
      );
      setResolved(true);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [pathname]);

  const fadeNavigation = () => {
    const cover = document.createElement("div");
    cover.className = "ptx";
    cover.style.background = "var(--black)";
    cover.style.opacity = "0";
    document.body.append(cover);

    cover.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 350,
      easing: "ease-in-out",
      fill: "forwards",
    }).finished.then(() => {
      router.push("/");
      window.scrollTo(0, 0);
      cover
        .animate(
          [
            { opacity: 0.996 },
            { opacity: 0.996, offset: 3 / 450 },
            { opacity: 0 },
          ],
          { duration: 450, easing: "ease-in-out", fill: "forwards" }
        )
        .finished.then(() => cover.remove());
    });
  };

  const handleLogoClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setPressed(true);
    window.setTimeout(() => setPressed(false), 550);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || typeof document.startViewTransition !== "function") {
      fadeNavigation();
      return;
    }

    const cached = prepared.current;
    const fresh =
      cached &&
      performance.now() - cached.time < 2500 &&
      cached.field.width === window.innerWidth &&
      cached.field.height === window.innerHeight;
    const origin: Origin = fresh
      ? cached.origin
      : {
          x: Math.min(1, Math.max(0, event.clientX / window.innerWidth)),
          y: Math.min(1, Math.max(0, event.clientY / window.innerHeight)),
        };
    const field = fresh
      ? cached.field
      : buildField(window.innerWidth, window.innerHeight, CELL, origin);

    const root = document.documentElement;
    root.classList.add("ptx-burn");

    // Hold the incoming snapshot hidden; its clip-path is replaced every frame.
    const hold = root.animate(
      [{ clipPath: "inset(50%)" }, { clipPath: "inset(50%)" }],
      {
        pseudoElement: "::view-transition-new(root)",
        duration: 1e9,
        fill: "forwards",
      }
    );
    const effect = hold.effect as KeyframeEffect;

    let overlay: ReturnType<typeof createBurnOverlay> | null = null;
    let raf = 0;
    let revealed = false;
    let done = false;

    const cleanup = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      overlay?.destroy();
      hold.cancel();
      root.classList.remove("ptx-burn");
    };

    const finish = () => {
      if (done) return;
      const radius = radiusAt(field, 1);
      const path = contourPath(
        levelField(field, radius),
        field.gx,
        field.gy,
        CELL
      );
      effect.setKeyframes([
        { clipPath: path ? `path(evenodd, "${path}")` : "inset(50%)" },
        { clipPath: path ? `path(evenodd, "${path}")` : "inset(50%)" },
      ]);
      overlay?.draw(radius, 30);

      for (const animation of document.getAnimations()) {
        if (
          (animation.effect as KeyframeEffect | null)?.pseudoElement?.startsWith(
            "::view-transition"
          )
        ) {
          animation.finish();
        }
      }
      requestAnimationFrame(cleanup);
    };

    const transition = document.startViewTransition(async () => {
      router.push("/");
      window.scrollTo(0, 0);
      await new Promise((resolve) => window.setTimeout(resolve, 80));
    });

    transition.ready
      .then(() => {
        overlay = createBurnOverlay(field);
        const start = performance.now();

        const tick = (now: number) => {
          const elapsed = now - start;
          const progress = easeSineInOut(Math.min(1, elapsed / DURATION));
          const radius = radiusAt(field, progress);
          const path = contourPath(
            levelField(field, radius),
            field.gx,
            field.gy,
            CELL
          );
          const clip = path ? `path(evenodd, "${path}")` : "inset(50%)";
          effect.setKeyframes([{ clipPath: clip }, { clipPath: clip }]);
          overlay?.draw(radius, Math.round((elapsed / 1000) * 30));

          if (!revealed && elapsed >= DURATION * REVEAL_AT) {
            revealed = true;
            window.dispatchEvent(new CustomEvent("motion:landed"));
          }

          if (elapsed < DURATION) raf = requestAnimationFrame(tick);
          else finish();
        };

        raf = requestAnimationFrame(tick);
      })
      .catch(cleanup);

    // React's own navigation transition can finish the browser VT early; our
    // burn keeps running for its full 1.1s regardless.
    window.setTimeout(finish, DURATION + 120);
  };

  return (
    <header
      ref={headerRef}
      className={styles.topbar}
      data-logo-theme={logoTheme}
      data-nav-theme={navTheme}
      data-resolved={resolved ? "true" : undefined}
    >
      <Link
        ref={logoRef}
        href="/"
        className={`${styles.logo} ${pressed ? styles.logoActive : ""}`}
        aria-label="stasher studio, back to top"
        onClick={handleLogoClick}
      >
        <Image
          src="/brand/Logo-melon.svg"
          alt="stasher studio"
          width={150}
          height={68}
          priority
        />
      </Link>

      <nav ref={navRef} className={styles.nav} aria-label="Main">
        <Link
          href="/work"
          className={`f-u ${styles.link}`}
          aria-current={current("/work")}
        >
          work
        </Link>

        <Link
          href="/about"
          className={`f-u ${styles.link}`}
          aria-current={current("/about")}
        >
          about
        </Link>

        <Link
          href="/pricing"
          className={`f-u ${styles.link}`}
          aria-current={current("/pricing")}
        >
          pricing
        </Link>

        <Link
          href="/contact"
          className={`f-u ${styles.link}`}
          aria-current={current("/contact")}
        >
          contact
        </Link>
      </nav>
    </header>
  );
}
