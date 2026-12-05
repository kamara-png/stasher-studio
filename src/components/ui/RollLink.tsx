import Link from "next/link";
import styles from "./RollLink.module.css";

export default function RollLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${styles.link} ${className}`}>
      <span className={styles.roll}>
        <span className={styles.inner}>
          <span className={styles.text}>{children}</span>
          <span className={`${styles.text} ${styles.back}`} aria-hidden="true">
            {children}
          </span>
        </span>
      </span>
      <span className={styles.arrows} aria-hidden="true">
        <svg className={styles.arrow} viewBox="0 0 16 16">
          <path d="M2 8h11M9 4l4 4-4 4" />
        </svg>
        <svg
          className={`${styles.arrow} ${styles.arrowBack}`}
          viewBox="0 0 16 16"
        >
          <path d="M2 8h11M9 4l4 4-4 4" />
        </svg>
      </span>
    </Link>
  );
}
