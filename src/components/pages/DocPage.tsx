import type { CSSProperties, ReactNode } from "react";
import Reveal from "@/components/effects/Reveal";
import LiquidHeading from "@/components/home/LiquidHeading";
import styles from "./DocPage.module.css";

export type DocSection = {
  id: string;
  title: string;
  body: ReactNode;
};

type DocPageProps = {
  title: string;
  /** Word that keeps the alternate face; defaults to the first word. */
  emphasis?: string;
  email: string;
  updated?: string;
  intro?: ReactNode;
  sections: DocSection[];
};

// Shared layout for the legal pages: a solo, right-aligned hero title with a
// contact link, a sticky "On this page" list and the document sections.
export default function DocPage({
  title,
  emphasis,
  email,
  updated,
  intro,
  sections,
}: DocPageProps) {
  const mail = `mailto:${email}`;
  // The first word names the policy (Privacy, Terms, Cookie), so it carries
  // the permanent alternate styling.
  const emph = emphasis ?? title.split(/\s+/)[0];

  return (
    <article className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.title} data-anim="up">
          <LiquidHeading
            as="h1"
            text={title}
            emphasis={emph}
            style={
              {
                "--liquid-size": "1em",
                "--liquid-lh": "0.88",
                "--liquid-emph": "var(--red-3)",
              } as CSSProperties
            }
          />
        </div>
        <a
          className={styles.mail}
          href={mail}
          data-anim="up"
          style={{ "--i": 1 } as CSSProperties}
        >
          {email}
        </a>
      </header>

      <div className={styles.body}>
        <nav className={styles.toc} aria-label="On this page">
          <p className={styles.tocLabel}>On this page</p>
          <ol className={styles.tocList}>
            {sections.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.sections}>
          {(intro || updated) && (
            <div className={styles.intro}>
              <span
                className={styles.rule}
                data-anim="rule"
                aria-hidden="true"
              />
              {intro && (
                <p className={styles.lede} data-anim="up">
                  {intro}
                </p>
              )}
              {updated && (
                <dl
                  className={styles.meta}
                  data-anim="up"
                  style={{ "--i": 1 } as CSSProperties}
                >
                  <div>
                    <dt>Last updated</dt>
                    <dd>{updated}</dd>
                  </div>
                  <div>
                    <dt>Questions</dt>
                    <dd>
                      <a href={mail}>{email}</a>
                    </dd>
                  </div>
                </dl>
              )}
            </div>
          )}

          {sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className={styles.section}
              aria-labelledby={`${section.id}-title`}
            >
              <span
                className={styles.rule}
                data-anim="rule"
                aria-hidden="true"
              />
              <h2
                className={styles.heading}
                id={`${section.id}-title`}
                data-anim="up"
              >
                {section.title}
              </h2>
              <div className={styles.prose}>{section.body}</div>
            </section>
          ))}
        </div>
      </div>

      <Reveal />
    </article>
  );
}
