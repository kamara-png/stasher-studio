"use client";

import { useEffect, useRef } from "react";
import styles from "./Footer.module.css";

// Ported from the OG site: the equalizer only runs once the widget is on
// screen (`.f-now.is-live`), and the title carries the rolling underline.
export default function NowPlaying() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) {
      el?.classList.add(styles.isLive);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.classList.add(styles.isLive);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={styles.now}
      role="group"
      aria-label="Listening"
      ref={ref}
    >
      <p className={`${styles.label} ${styles.nowLabel}`}>Music</p>
      <div className={styles.nowList}>
        <a
          className={`${styles.nowItem} ${styles.nowMusic}`}
          href="https://open.spotify.com/user/Kamarack"
          target="_blank"
          rel="noopener"
        >
          <span className={styles.cover} aria-hidden="true">
            <span className={styles.rec}>
              <span className={styles.recT}>Stasher Sessions</span>
              <span className={styles.recA}>ckay.png</span>
            </span>
          </span>
          <span className={styles.nowMeta}>
            <span className={styles.kicker}>
              <span className={styles.eq} aria-hidden="true">
                <i />
                <i />
                <i />
                <i />
              </span>
              Now playing
            </span>
            <span className={styles.nowTitle}>Stasher Sessions</span>
            <span className={styles.nowBy}>ckay.png</span>
          </span>
        </a>
      </div>
    </div>
  );
}
