import Link from "next/link";
import styles from "./RollLink.module.css";

export default function RollLink({
  href,
  children,
  className = "",
  burn = false,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  /** Adds the dithered pixel-burn hover (see BurnHover). */
  burn?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`${styles.link} ${className}`}
      data-burn={burn ? "" : undefined}
    >
      <span className={styles.roll}>
        <span className={styles.inner}>
          <span className={styles.text}>{children}</span>
          <span className={`${styles.text} ${styles.back}`} aria-hidden="true">
            {children}
          </span>
        </span>
      </span>
    </Link>
  );
}
