import type { CSSProperties } from "react";
import Link from "next/link";
import RollLink from "@/components/ui/RollLink";
import LiquidHeading from "./LiquidHeading";
import ShaderImage from "./ShaderImage";
import styles from "./SelectedWork.module.css";

const projects = [
  {
    title: "Q Lounge",
    category: "Identity / Signage",
    image: "/media/categories/mockups-print/02-qlounge-sign.webp",
    alt: "Q Lounge branded sign mounted on a wall",
    width: 1280,
    height: 1165,
  },
  {
    title: "Damaged Goods",
    category: "Poster / Art Direction",
    image: "/media/categories/posters/01-damaged-goods.webp",
    alt: "Black and white Damaged Goods poster with portrait illustrations",
    width: 1080,
    height: 1350,
  },
  {
    title: "Stick To Your Lane",
    category: "Cover Artwork",
    image: "/media/categories/cover-albums/02-v4-vasco.webp",
    alt: "Album artwork with a lit roadside sign reading Stick To Your Lane",
    width: 768,
    height: 768,
  },
  {
    title: "Porsche Render",
    category: "3D / Visualisation",
    image: "/media/categories/mockups-print/04-porsche-render.webp",
    alt: "Rendered sports car at sunset with a purple rear wing",
    width: 720,
    height: 1280,
  },
];

export default function SelectedWork() {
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
          emphasis="Work"
          className={styles.title}
        />
        <RollLink href="/work" className={styles.showAll}>
          All work
        </RollLink>
      </header>

      <div className={styles.track}>
        {projects.map((project) => (
          <article
            className={styles.card}
            key={project.title}
            style={
              { "--ar": `${project.width} / ${project.height}` } as CSSProperties
            }
          >
            <Link
              className={styles.cardLink}
              href="/work"
              aria-label={project.title}
            >
              <ShaderImage src={project.image} alt={project.alt} />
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
