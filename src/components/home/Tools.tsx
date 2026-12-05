import type { CSSProperties } from "react";
import Image from "next/image";
import LiquidHeading from "./LiquidHeading";
import styles from "./Clients.module.css";

const tools = [
  { name: "Figma", logo: "/media/portfolio/tools/fig.svg" },
  { name: "Illustrator", logo: "/media/portfolio/tools/ai.svg" },
  { name: "After Effects", logo: "/media/portfolio/tools/ae.svg" },
  { name: "Premiere Pro", logo: "/media/portfolio/tools/app.svg" },
  { name: "Blender", logo: "/media/portfolio/tools/blend.svg" },
  { name: "Canva", logo: "/media/portfolio/tools/cvs.svg" },
  { name: "TypeScript", logo: "/media/portfolio/tools/typescript.svg" },
  { name: "JavaScript", logo: "/media/portfolio/tools/js.svg" },
  { name: "HTML5", logo: "/media/portfolio/tools/html5.svg" },
  { name: "CSS3", logo: "/media/portfolio/tools/css.svg" },
  { name: "Tailwind CSS", logo: "/media/portfolio/tools/tailwind.svg" },
  { name: "Framer", logo: "/media/portfolio/tools/framer.svg" },
];

export default function Tools() {
  return (
    <section
      className={styles.section}
      id="tools"
      aria-labelledby="tools-title"
    >
      <div className={`${styles.grid} ${styles.head}`}>
        <LiquidHeading
          as="h2"
          id="tools-title"
          text="Tools I use"
          className={styles.title}
        />
        <p
          className={styles.note}
          data-anim="line"
          style={{ "--i": 1 } as CSSProperties}
        >
          The software and languages behind the work.
        </p>
      </div>

      <div className={styles.grid}>
        <ul
          className={`${styles.list} ${styles.toolsList}`}
          aria-labelledby="tools-title"
          data-fx-cl=""
        >
          {tools.map((tool, index) => (
            <li
              className={styles.cell}
              key={tool.name}
              data-anim="cell"
              style={{ "--i": index } as CSSProperties}
            >
              <div className={styles.inner} data-fx-cl-in="">
                <span className={styles.mark}>
                  <span
                    className={styles.logo}
                    role="img"
                    aria-label={tool.name}
                  >
                    <Image
                      className={styles.logoImg}
                      src={tool.logo}
                      alt=""
                      width={64}
                      height={64}
                    />
                  </span>
                </span>
                <span className={styles.cap} aria-hidden="true">
                  <span className={styles.name}>{tool.name}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
