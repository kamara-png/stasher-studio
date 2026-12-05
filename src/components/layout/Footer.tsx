import Image from "next/image";
import Link from "next/link";
import NowPlaying from "./NowPlaying";
import styles from "./Footer.module.css";

const services = ["Brand identity", "Web development", "Graphic design"];

const socials = [
  { label: "Instagram", href: "https://instagram.com/ckay.png" },
  { label: "GitHub", href: "https://github.com/kamara-png" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/calvin-kamara-1b20b440b",
  },
  { label: "WhatsApp", href: "https://wa.me/254141663900" },
];

function Arrow() {
  return (
    <svg className={styles.arr} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 11.5l7-7M6 4.5h5.5V10" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className={styles.footer} id="foot">
      <div className={`${styles.col} ${styles.contactCol}`}>
        <p className={styles.label}>Contact</p>
        <nav className={styles.services} aria-label="Services">
          <p className={styles.label} aria-hidden="true">
            Services
          </p>
          <ul className={styles.list}>
            {services.map((service) => (
              <li key={service}>
                <Link className={styles.link} href="/contact">
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <nav className={`${styles.col} ${styles.social}`} aria-label="Social">
        <p className={styles.label} aria-hidden="true">
          Social
        </p>
        <ul className={styles.list}>
          {socials.map((social) => (
            <li key={social.label}>
              <a
                className={styles.link}
                href={social.href}
                target="_blank"
                rel="noopener"
              >
                {social.label}
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <NowPlaying />

      <span className={styles.rule} aria-hidden="true" />

      <Image
        className={styles.logo}
        src="/brand/logo-footer.svg"
        alt="stasher studio"
        width={2844}
        height={576}
      />

      <p className={styles.copy}>© 2026 stasher studio</p>

      <nav className={styles.legal} aria-label="Legal">
        <ul>
          <li>
            <span>Privacy</span>
          </li>
          <li>
            <span>Cookies</span>
          </li>
          <li>
            <span>Terms</span>
          </li>
        </ul>
      </nav>
    </footer>
  );
}
