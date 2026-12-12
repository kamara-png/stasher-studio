import type { CSSProperties } from "react";
import Image from "next/image";
import RollLink from "@/components/ui/RollLink";
import LiquidHeading from "./LiquidHeading";
import styles from "./About.module.css";

const lede = [
  "I'm",
  "Calvin",
  "|",
  "Graphic",
  "Designer",
  "&",
  "Game",
  "Developer",
  "based",
  "in",
  "Nairobi,",
  "deep",
  "into",
  "brand",
  "identity.",
  "I",
  "design",
  "bold",
  "brands,",
  "build",
  "apps,",
  "and",
  "3D",
  "-",
  "down",
  "to",
  "the",
  "details",
  "that",
  "make",
  "them",
  "click.",
];

export default function About() {
  return (
    <section className={styles.section} id="about" aria-labelledby="about-title">
      <div className={styles.grid}>
        <h2 className={styles.srOnly} id="about-title">
          About me
        </h2>

        <LiquidHeading as="p" className={styles.lede}>
          {lede.map((word, index) => (
            <span key={`${word}-${index}`}>
              <span className={styles.word}>{word}</span>{" "}
              {index === 1 && (
                <span className={styles.face} role="img" aria-label="Calvin">
                  <Image
                    className={styles.faceImg}
                    src="/media/home/about/head.webp"
                    alt=""
                    width={120}
                    height={120}
                  />
                </span>
              )}
            </span>
          ))}
        </LiquidHeading>

        <div className={styles.body}>
          <p data-anim="line" style={{ "--i": 1 } as CSSProperties}>
            Currently, I&apos;m focused on growing in Game development and
            design engineering. I build projects in code from the very start,
            checking my work with developers along the way. This new way of
            designing, where a designer can work in code, really excites me.
          </p>
          <p data-anim="line" style={{ "--i": 2 } as CSSProperties}>
            I&apos;m also a fan of sharing knowledge - whether it&apos;s
            mentoring teams, giving feedback, helping people level up in Figma,
            or showing how AI can actually make our work smarter, faster, and
            more fun.
          </p>
        </div>

        <RollLink href="/about" className={styles.more}>
          More about me
        </RollLink>
      </div>
    </section>
  );
}
