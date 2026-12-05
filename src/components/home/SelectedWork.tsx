import Image from "next/image";
import Link from "next/link";
import LiquidHeading from "./LiquidHeading";
import styles from "./SelectedWork.module.css";

// Placeholder case studies — swap the copy and images for real projects.
const projects = [
  {
    title: "Q Lounge",
    category: "Identity / Signage",
    year: "2026",
    image: "/media/categories/mockups-print/02-qlounge-sign.webp",
    alt: "Q Lounge branded sign mounted on a wall",
  },
  {
    title: "Damaged Goods",
    category: "Poster / Art Direction",
    year: "2026",
    image: "/media/categories/posters/01-damaged-goods.webp",
    alt: "Black and white Damaged Goods poster with portrait illustrations",
  },
  {
    title: "Stick To Your Lane",
    category: "Cover Artwork",
    year: "2025",
    image: "/media/categories/cover-albums/02-v4-vasco.webp",
    alt: "Album artwork with a lit roadside sign reading Stick To Your Lane",
  },
  {
    title: "Porsche Render",
    category: "3D / Visualisation",
    year: "2025",
    image: "/media/categories/mockups-print/04-porsche-render.webp",
    alt: "Rendered sports car at sunset with a purple rear wing",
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
          className={styles.title}
        />
      </header>

      <div className={styles.grid}>
        {projects.map((project) => (
          <article className={styles.card} key={project.title}>
            <div className={styles.thumb}>
              <Image
                src={project.image}
                alt={project.alt}
                fill
               
                className={styles.image}
              />
            </div>
            <div className={styles.caption}>
              <h4 className={styles.cardTitle}>{project.title}</h4>
            </div>
          </article>
        ))}
      </div>

      <Link className={styles.more} href="/work">
        All work <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
