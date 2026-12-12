import type { CSSProperties } from "react";
import RollLink from "@/components/ui/RollLink";
import styles from "./PageCta.module.css";

type PageCtaProps = {
  title?: string;
  text?: string;
  cta?: string;
  href?: string;
};

export default function PageCta({
  title = "Have a project in mind?",
  text = "Tell me about it - I usually reply within 24 hours.",
  cta = "Start a project",
  href = "/contact",
}: PageCtaProps) {
  return (
    <section className={styles.section} aria-labelledby="page-cta-title">
      <div className={styles.grid}>
        <h2
          className={styles.title}
          id="page-cta-title"
          data-anim="up"
          style={{ "--i": 0 } as CSSProperties}
        >
          {title}
        </h2>
        <p
          className={styles.text}
          data-anim="up"
          style={{ "--i": 1 } as CSSProperties}
        >
          {text}
        </p>
        <div
          className={styles.go}
          data-anim="up"
          style={{ "--i": 2 } as CSSProperties}
        >
          <RollLink href={href} burn>
            {cta}
          </RollLink>
        </div>
      </div>
    </section>
  );
}
