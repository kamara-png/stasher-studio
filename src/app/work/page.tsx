import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/effects/Reveal";
import LiquidHeading from "@/components/home/LiquidHeading";
import layout from "@/styles/page.module.css";
import styles from "./work.module.css";

export const metadata: Metadata = {
  title: "Work | stasher studio",
  description:
    "Selected work by Calvin Kamara, stasher studio: product design, mobile apps, brand identity, personal brand, 3D studies and poster art.",
  alternates: { canonical: "/work" },
};

const LEDE =
  "I design SaaS products, apps, websites and brands, from the first flow to the design system developers build on. Startups, scale-ups and agencies bring me in, and so do brands like Q Lounge and STASHER / ckay.png.";

const projects = [
  {
    title: "Q Lounge",
    year: "2025",
    kind: "Product design",
    image: "/media/categories/mockups-print/02-qlounge-sign.webp",
    alt: "Q Lounge signage mockup mounted on a wall",
  },
  {
    title: "Apps",
    year: "2026",
    kind: "Mobile apps",
    image: "/media/categories/apps.svg",
    alt: "Budgeter and Tendo mobile app screens",
  },
  {
    title: "Generation Now",
    year: "2026",
    kind: "Brand identity",
    image: "/media/categories/logos/18-generationnow.webp",
    alt: "Generation Now mental health brand mark",
  },
  {
    title: "duo++",
    year: "2025",
    kind: "Y2K identity",
    image: "/media/categories/logos/13-duo.webp",
    alt: "duo++ Y2K logo mark",
  },
  {
    title: "STASHER / ckay.png",
    year: "2024",
    kind: "Personal brand",
    image: "/media/categories/logos/10-stasher-logo.webp",
    alt: "STASHER personal creative brand logo",
  },
  {
    title: "Porsche 3D",
    year: "2025",
    kind: "3D study",
    image: "/media/categories/mockups-print/04-porsche-render.webp",
    alt: "Rendered Porsche study with a purple rear wing",
  },
  {
    title: "Poster Art",
    year: "2025",
    kind: "Poster art",
    image: "/media/categories/posters/01-damaged-goods.webp",
    alt: "Damaged Goods poster artwork",
  },
];

export default function Work() {
  return (
    <div className={`${layout.page} ${styles.page}`} id="top">
      <Link href="/" className={styles.back} data-anim="cell">
        Back to home
      </Link>

      <header className={styles.hero}>
        <div className={styles.titleWrap} data-anim="up">
          <LiquidHeading
            as="h1"
            text="Work"
            emphasis="Work"
            className={styles.title}
          />
        </div>
        <p
          className={styles.lede}
          data-anim="up"
          style={{ "--i": 1 } as CSSProperties}
        >
          {LEDE}
        </p>
      </header>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <article
            className={styles.card}
            key={project.title}
            data-anim="cell"
            style={{ "--i": index } as CSSProperties}
          >
            <div className={styles.media} data-anim="media">
              <Image
                src={project.image}
                alt={project.alt}
                fill
                sizes="(max-width: 809.98px) 100vw, (max-width: 1099.98px) 50vw, 33vw"
              />
            </div>
            <div className={styles.caption}>
              <h2 className={styles.name}>{project.title}</h2>
              <span className={styles.year}>{project.year}</span>
            </div>
            <p className={styles.kind}>{project.kind}</p>
          </article>
        ))}
      </div>

      <footer className={styles.end}>
        <span className={styles.endRule} data-anim="rule" aria-hidden="true" />
        <div className={styles.endRow}>
          <Link href="/" className={styles.endLink}>
            Back to home
          </Link>
          <a href="#top" className={styles.endLink}>
            Back to top
          </a>
        </div>
      </footer>

      <Reveal />
    </div>
  );
}
