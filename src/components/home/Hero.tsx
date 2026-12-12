import styles from "./Hero.module.css";
import FluidBackground from "@/components/effects/FluidBackground";

export default function Hero() {
  return (
    <>
      <section
        className={styles.hero}
        id="hero"
        aria-label="Introduction"
      >
        <h1 className={styles.srOnly}>
          stasher studio - brand identity, poster &amp; app design studio in
          Nairobi
        </h1>
        <div className={styles.inner}>
            <FluidBackground />
          <div className={styles.logoBlend} aria-hidden="true">
            <div className={styles.wordmark} />
          </div>

          <div className={styles.silhouette} aria-hidden="true" />

          <div className={styles.gradient}>
            <div className={styles.wave} />
          </div>
        </div>

        <div className={styles.fade} aria-hidden="true" />
      </section>

      <div className={styles.tagBox}>
        <div className={styles.tag}>
          <p className={styles.statement}>
            I design and build apps, games and websites that feel effortless.
          </p>
        </div>
      </div>
    </>
  );
}