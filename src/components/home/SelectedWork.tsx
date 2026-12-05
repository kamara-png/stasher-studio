"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import RollLink from "@/components/ui/RollLink";
import LiquidHeading from "./LiquidHeading";
import styles from "./SelectedWork.module.css";

const projects = [
  {
    title: "Q Lounge",
    category: "Identity / Signage",
    image: "/media/categories/mockups-print/02-qlounge-sign.webp",
    alt: "Q Lounge branded sign mounted on a wall",
  },
  {
    title: "Damaged Goods",
    category: "Poster / Art Direction",
    image: "/media/categories/posters/01-damaged-goods.webp",
    alt: "Black and white Damaged Goods poster with portrait illustrations",
  },
  {
    title: "Stick To Your Lane",
    category: "Cover Artwork",
    image: "/media/categories/cover-albums/02-v4-vasco.webp",
    alt: "Album artwork with a lit roadside sign reading Stick To Your Lane",
  },
  {
    title: "Porsche Render",
    category: "3D / Visualisation",
    image: "/media/categories/mockups-print/04-porsche-render.webp",
    alt: "Rendered sports car at sunset with a purple rear wing",
  },
];

// melon.studio's work motion constants, read from its shipped bundle.
const DIAG_X = 0.18;
const DRAW_ABOVE = -0.5; // card is updated while its box is within these × viewport height
const DRAW_BELOW = 1.5;
const CAP_FROM = 0.28;
const CAP_TO = 0.62;
const CAP_X_FROM = 0.5;
const CAP_X_TO = 0.8;

const smooth = (from: number, to: number, value: number) => {
  const t = Math.min(1, Math.max(0, (value - from) / Math.max(1e-6, to - from)));
  return t * t * (3 - 2 * t);
};

export default function SelectedWork() {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // melon flattens the card and drops the diagonal drift on phones.
    const phone = window.matchMedia("(max-width: 809.98px)");

    const cards = Array.from(
      track.querySelectorAll<HTMLElement>(`.${styles.card}`)
    ).map((card) => ({
      card,
      cap: card.querySelector<HTMLElement>(`.${styles.caption}`),
      dx: null as number | null,
      capA: "",
      capT: "",
    }));

    let raf = 0;

    const reset = () => {
      for (const item of cards) {
        item.card.style.transform = "";
        item.dx = null;
        item.capA = "";
        item.capT = "";
        if (item.cap) {
          item.cap.style.translate = "";
          item.cap.style.opacity = "";
        }
      }
    };

    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const vw = window.innerWidth;
      const center = vh / 2;
      const isPhone = phone.matches;

      for (const item of cards) {
        const rect = item.card.getBoundingClientRect();
        // Outside this window melon freezes the last pose instead of updating.
        if (rect.top >= vh * DRAW_BELOW || rect.bottom <= vh * DRAW_ABOVE) {
          continue;
        }

        const cardCenter = rect.top + rect.height / 2;
        const dx = isPhone
          ? 0
          : Math.round(DIAG_X * (center - cardCenter) * 10) / 10;

        if (dx !== item.dx) {
          item.dx = dx;
          item.card.style.transform = dx
            ? `translate3d(${dx}px, 0, 0)`
            : "";
        }

        if (isPhone || !item.cap) continue;

        const capX = Math.round(DIAG_X * (rect.height / 2 - 9));
        const capT = capX ? `${capX}px 0` : "";
        if (capT !== item.capT) {
          item.capT = capT;
          item.cap.style.translate = capT;
        }

        const ny = Math.abs(center - cardCenter) / center;
        const nx =
          Math.abs(rect.left + rect.width / 2 - vw / 2) / (vw / 2);
        const alpha = (
          (1 - smooth(CAP_FROM, CAP_TO, ny)) *
          (1 - smooth(CAP_X_FROM, CAP_X_TO, nx))
        ).toFixed(3);

        if (alpha !== item.capA) {
          item.capA = alpha;
          item.cap.style.opacity = alpha;
        }
      }
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const onResize = () => {
      reset();
      onScroll();
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      reset();
    };
  }, []);

  return (
    <section
      className={styles.section}
      id="selected-work"
      aria-labelledby="selected-work-title"
    >
      <header className={styles.heading}>
        <LiquidHeading
          id="selected-work-title"
          text="Selected Work"
          className={styles.title}
        />
        <RollLink href="/work" className={styles.showAll}>
          All work
        </RollLink>
      </header>

      <div className={styles.track} ref={trackRef}>
        {projects.map((project) => (
          <article className={styles.card} key={project.title}>
            <Link
              className={styles.cardLink}
              href="/work"
              aria-label={project.title}
              data-anim="media"
            >
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 809.98px) calc(100vw - 48px), 52vw"
                className={styles.image}
              />
            </Link>
            <div className={styles.caption}>
              <h4 className={styles.cardTitle}>{project.title}</h4>
              <p className={styles.kind}>{project.category}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
