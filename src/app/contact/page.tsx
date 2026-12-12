import type { CSSProperties } from "react";
import type { Metadata } from "next";

import Reveal from "@/components/effects/Reveal";
import LiquidHeading from "@/components/home/LiquidHeading";
import ContactForm from "./ContactForm";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact | stasher studio",
  description:
    "Tell me about your website, app or SaaS project and a rough budget. Based in Nairobi, working with companies and agencies across Europe.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | stasher studio",
    description:
      "Tell me about your website, app or SaaS project and a rough budget. Based in Nairobi, working with companies and agencies across Europe.",
    url: "/contact",
    siteName: "stasher studio",
    locale: "en_US",
    type: "website",
  },
};

const platforms = [
  { label: "Instagram", href: "https://instagram.com/ckay.png" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/calvin-kamara-1b20b440b",
  },
  { label: "GitHub", href: "https://github.com/kamara-png" },
];

const anim = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Contact() {
  return (
    <div className={styles.page}>
      <header className={`${styles.grid} ${styles.hero}`}>
        <div className={styles.lead}>
          <div className={styles.titleWrap} data-anim="up" style={anim(1)}>
            <LiquidHeading
              as="h1"
              text="Let's talk"
              className={styles.title}
            />
          </div>
        </div>

        <div className={styles.aside} data-anim="up" style={anim(2)}>
          <p className={styles.lede}>
            Got a project in mind? Tell me what you are building and a rough
            budget. The more honest the brief, the better my answer.
          </p>
          <dl className={styles.meta}>
            <div>
              <dt>Email</dt>
              <dd>
                <a
                  className={styles.metaLink}
                  href="mailto:calvinkamarack@gmail.com"
                >
                  calvinkamarack@gmail.com
                </a>
              </dd>
            </div>
            <div>
              <dt>WhatsApp</dt>
              <dd>
                <a
                  className={styles.metaLink}
                  href="https://wa.me/254141663900"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat on WhatsApp
                </a>
              </dd>
            </div>
            <div>
              <dt>Elsewhere</dt>
              <dd>
                {platforms.map((platform, index) => (
                  <span key={platform.label}>
                    {index > 0 ? " / " : null}
                    <a
                      className={styles.metaLink}
                      href={platform.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {platform.label}
                    </a>
                  </span>
                ))}
              </dd>
            </div>
            <div>
              <dt>Reply</dt>
              <dd>I reply personally within a working day, usually the same day.</dd>
            </div>
          </dl>
        </div>
      </header>

      <div className={`${styles.grid} ${styles.body}`}>
        <ContactForm />
      </div>

      <Reveal />
    </div>
  );
}
