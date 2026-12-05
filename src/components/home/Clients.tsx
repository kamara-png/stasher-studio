import type { CSSProperties } from "react";
import Image from "next/image";
import LiquidHeading from "./LiquidHeading";
import styles from "./Clients.module.css";

const clients = [
  {
    name: "Clarence Matheny Ministries",
    logo: "/media/portfolio/clients/cmm.png",
    width: 1000,
    height: 1000,
    ratio: "square",
  },
  {
    name: "Q Lounge",
    logo: "/media/portfolio/clients/qlounge.png",
    width: 540,
    height: 538,
    ratio: "square",
  },
  {
    name: "duo++",
    logo: "/media/portfolio/clients/duo-plus.png",
    width: 540,
    height: 538,
    ratio: "square",
  },
  {
    name: "Generation Now",
    logo: "/media/portfolio/clients/generationnow.png",
    width: 1004,
    height: 591,
    ratio: "wide",
  },
  {
    name: "Infinity Gaming",
    logo: "/media/portfolio/clients/infinity-gaming.svg",
    width: 540,
    height: 538,
    ratio: "square",
  },
  {
    name: "Urban Sanaa",
    logo: "/media/portfolio/clients/urban-sanaa.png",
    width: 540,
    height: 538,
    ratio: "square",
  },
];

export default function Clients() {
  return (
    <section
      className={styles.section}
      id="clients"
      aria-labelledby="clients-title"
    >
      <div className={`${styles.grid} ${styles.head}`}>
        <LiquidHeading
          as="h2"
          id="clients-title"
          text="Clients"
          className={styles.title}
        />
        <p
          className={styles.note}
          data-anim="line"
          style={{ "--i": 1 } as CSSProperties}
        >
          Brands and teams I have designed for: in-house, with agencies and as
          a freelancer.
        </p>
      </div>

      <div className={styles.grid}>
        <ul className={`${styles.list} ${styles.clientsList}`} data-fx-cl="">
          {clients.map((client, index) => (
            <li
              className={styles.cell}
              key={client.name}
              data-ratio={client.ratio}
              data-anim="cell"
              style={{ "--i": index } as CSSProperties}
            >
              <div className={styles.inner} data-fx-cl-in="">
                <span className={styles.mark} aria-hidden="true">
                  <Image
                    className={styles.logo}
                    src={client.logo}
                    alt=""
                    width={client.width}
                    height={client.height}
                  />
                </span>
                <span className={styles.colour} aria-hidden="true">
                  <Image
                    className={styles.logo}
                    src={client.logo}
                    alt=""
                    width={client.width}
                    height={client.height}
                  />
                </span>
                <span className={styles.cap} aria-hidden="true">
                  <span className={styles.name}>{client.name}</span>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
