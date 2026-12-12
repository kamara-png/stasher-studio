import type { CSSProperties } from "react";
import RollLink from "@/components/ui/RollLink";
import styles from "./Contact.module.css";

export default function Contact() {
  return (
    <section
      className={styles.section}
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className={styles.grid}>
        <h2 className={styles.srOnly} id="contact-title">
          Contact
        </h2>
        <a
          className={styles.mail}
          href="mailto:calvinkamarack@gmail.com"
          data-anim="up"
          style={{ "--i": 0 } as CSSProperties}
        >
          calvinkamarack@<wbr />gmail.com
        </a>
        <RollLink href="/contact" className={styles.go} burn>
          Start a project
        </RollLink>
      </div>
    </section>
  );
}
