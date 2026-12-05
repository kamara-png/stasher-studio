import type { CSSProperties } from "react";
import Image from "next/image";
import LiquidHeading from "./LiquidHeading";
import styles from "./Experience.module.css";

const rows = [
  {
    logo: "/media/portfolio/experience/stasher.svg",
    company: "STASHER / ckay.png",
    role: "Graphic Designer",
    years: "2022 – Present",
  },
  {
    logo: "/media/portfolio/experience/kca.svg",
    company: "KCA University",
    role: "BSc Gaming & Animation Technology",
    years: "2025 – Present",
  },
  {
    logo: "/media/portfolio/experience/shangtao.jpg",
    company: "Shang Tao Media Art College",
    role: "Certificate in Graphic Design",
    years: "2025",
  },
  {
    logo: "/media/portfolio/experience/upperhill.jpg",
    company: "Upper Hill School",
    role: "KCSE and Basketball",
    years: "2021 – 2024",
  },
  {
    logo: "/media/portfolio/experience/stasher.svg",
    company: "Freelance",
    role: "Graphic Designer",
    years: "2021",
  },
];

const freelance = [
  "Shang Tao Media Art College",
  "Urban Sanaa",
  "Ekomed",
  "Infinity Gaming",
];

export default function Experience() {
  return (
    <section
      className={styles.section}
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className={styles.grid}>
        <header className={styles.head}>
          <LiquidHeading
            as="h2"
            id="experience-title"
            text="Experience"
            className={styles.title}
          />
        </header>

        <div className={styles.body}>
          <ol className={styles.list}>
            {rows.map((row, index) => (
              <li
                className={styles.row}
                key={`${row.company}-${row.years}`}
                data-anim="row"
                style={{ "--i": index } as CSSProperties}
              >
                <div className={styles.main}>
                  <Image
                    className={styles.tile}
                    src={row.logo}
                    alt={`${row.company} logo`}
                    width={72}
                    height={72}
                  />
                  <div className={styles.text}>
                    <h3 className={styles.company}>{row.company}</h3>
                    <p className={styles.role}>{row.role}</p>
                  </div>
                  <span className={styles.years}>{row.years}</span>
                </div>
              </li>
            ))}
          </ol>

          <div className={styles.free}>
            <p className={styles.freeLabel}>As a freelancer I worked with</p>
            <ul className={styles.freeLogos}>
              {freelance.map((name, index) => (
                <li
                  key={name}
                  data-anim="row"
                  style={{ "--i": rows.length + index } as CSSProperties}
                >
                  <span className={styles.wordLogo}>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
