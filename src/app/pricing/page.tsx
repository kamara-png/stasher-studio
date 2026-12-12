import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import Reveal from "@/components/effects/Reveal";
import LiquidHeading from "@/components/home/LiquidHeading";
import RollLink from "@/components/ui/RollLink";
import styles from "./pricing.module.css";

export const metadata: Metadata = {
  title: "Pricing | stasher studio",
  description:
    "Prices for brand identity, web design and development, app design, graphic design, posters and 3D by stasher studio, Nairobi: a fixed-price audit, project packages and monthly plans in USD.",
  alternates: { canonical: "/pricing" },
};

// Placeholder prices in USD: edit them here and the copy below follows.
// Every "from" price, package and plan reads from this object.
const PRICES = {
  audit: "$500",
  projectFrom: "$1,500",
  dayRate: "$250",
  packages: {
    brand: "$1,200",
    web: "$1,800",
    app: "$2,000",
    graphic: "$350",
    threeD: "$400",
  },
  plans: {
    care: "$900",
    partner: "$1,600",
    studio: "$2,400",
  },
} as const;

const steps = [
  {
    id: "audit",
    number: "01",
    name: "Audit",
    from: "Fixed price",
    value: PRICES.audit,
    unit: "",
    when: "About a week",
    text: "A report on what holds your brand, site or app back, the fixes in order of what they are worth, and a call to walk through it.",
    carry: "The whole fee counts toward step 02",
    link: "Ask about the audit",
    href: "/contact",
  },
  {
    id: "project",
    number: "02",
    name: "Project",
    from: "From",
    value: PRICES.projectFrom,
    unit: "",
    when: "2-10 weeks",
    text: "A brand, a website designed and built, an app or a set of posters. One fixed fee, agreed in writing.",
    carry: "Moves into a plan without a new brief",
    link: "The packages",
    href: "#packages",
  },
  {
    id: "monthly",
    number: "03",
    name: "Monthly partner",
    from: "From",
    value: PRICES.plans.care,
    unit: "a month",
    when: "Billed monthly",
    text: "Reserved days every month for what comes after a launch: new pages, features, tests, the design system.",
    carry: "Stop with a month's notice",
    link: "The plans",
    href: "#plans",
  },
] as const;

const packages = [
  {
    name: "Brand identity",
    text: "A mark, a type system and the rules that keep it consistent, from the first sketch to the guidelines.",
    items: ["Logo and marks", "Type and colour", "Brand guidelines", "Launch assets"],
    value: PRICES.packages.brand,
    meta: "2-4 weeks",
  },
  {
    name: "Website, designed and built",
    text: "A marketing site designed and built in Next.js by the same person, with a CMS your team can run and motion that feels made, not templated.",
    items: [
      "Structure and messaging",
      "Design and motion",
      "Next.js build and CMS",
      "Speed, SEO and accessibility checks",
    ],
    value: PRICES.packages.web,
    meta: "4-8 weeks",
  },
  {
    name: "App design",
    text: "A mobile or web app from the first flow to a tested prototype, ready for your developers to build.",
    items: ["Flows and wireframes", "Every screen state", "Design system", "Coded prototype"],
    value: PRICES.packages.app,
    meta: "3-6 weeks",
  },
  {
    name: "Graphic design and posters",
    text: "Posters, album art, flyers and the smaller pieces a brand needs, print-ready.",
    items: ["Concept and art direction", "Print-ready files", "Social crops", "Two revision rounds"],
    value: PRICES.packages.graphic,
    meta: "1-2 weeks",
  },
  {
    name: "3D",
    text: "3D scenes and product visuals, modelled, lit and rendered for a launch or a page.",
    items: ["Modelling", "Materials and lighting", "Final renders", "Source files"],
    value: PRICES.packages.threeD,
    meta: "1-2 weeks",
  },
] as const;

const plans = [
  {
    days: "One day a week · 4 days a month",
    name: "Care",
    value: PRICES.plans.care,
    text: "After a launch: the site or brand keeps moving without a hire.",
    items: [
      "One request at a time",
      "An update after each of your days",
      "A call every two weeks",
      "Unused days do not roll over",
    ],
  },
  {
    days: "Two days a week · 8 days a month",
    name: "Partner",
    value: PRICES.plans.partner,
    text: "A product team or an agency with a steady flow of design work.",
    items: [
      "One request at a time",
      "An update after each of your days",
      "A weekly call",
      "Up to two unused days roll over",
    ],
  },
  {
    days: "Three days a week · 12 days a month",
    name: "Design & build",
    value: PRICES.plans.studio,
    text: "Design that also ships: Next.js pages and components in your repository.",
    items: [
      "Two requests at a time",
      "An update after each of your days",
      "A weekly call",
      "Up to two unused days roll over",
    ],
  },
] as const;

const faqs = [
  {
    question: "What does \u201cfrom\u201d mean?",
    answer:
      "It is the lowest fixed fee for that package, for a small, clear scope. After a 20-minute call I send a fixed fee for your scope in writing, before any work starts. It does not change unless the scope does.",
  },
  {
    question: "How does the audit credit work?",
    answer:
      "If you go ahead with a project within two months of the audit, its whole fee comes off the project invoice.",
  },
  {
    question: "How do payments work?",
    answer:
      "The audit is paid before it starts. A project is paid half at the start and half at handover. A plan is paid at the start of each month. By bank transfer or mobile money, against an invoice.",
  },
  {
    question: "Do the prices include VAT?",
    answer:
      "No. Prices are in US dollars, before VAT and any other tax. Where VAT applies, it is added on the invoice.",
  },
  {
    question: "What if the scope grows?",
    answer:
      "The scope is agreed in writing first. If something new comes up, I tell you what it adds in time and money before doing it, and you decide: add it, swap it for something else, or leave it for later or a monthly plan.",
  },
  {
    question: "Do I have to start with the audit?",
    answer:
      "No. If you already know what you need, start with a project. The audit is for when you know something is wrong but not what, or want a second opinion before you spend more.",
  },
  {
    question: "Do you work by the hour?",
    answer:
      "Only as a day rate for agencies. Everything else is a fixed fee: per audit, per project or per month.",
  },
] as const;

const anim = (i: number) => ({ "--i": i }) as CSSProperties;

export default function Pricing() {
  return (
    <div className={styles.page}>
      <header className={`${styles.grid} ${styles.hero}`}>
        <div className={styles.heroTitleWrap} data-anim="up">
          <LiquidHeading
            as="h1"
            text="Start small, then stay"
            className={styles.heroTitle}
          />
        </div>

        <div className={styles.heroSide} data-anim="up" style={anim(1)}>
          <p className={styles.lead}>
            Every step of the work has its price here: a fixed-price audit, a
            project with one agreed fee, then a monthly plan for what comes
            after.
          </p>
          <p className={styles.tax}>
            Prices in US dollars, before VAT. The fixed fee for your scope comes
            in writing after a 20-minute call.
          </p>
          <div>
            <RollLink href="#audit">Start with the audit</RollLink>
          </div>
        </div>
      </header>

      <section
        className={`${styles.grid} ${styles.section}`}
        aria-labelledby="steps-title"
      >
        <div className={styles.wide}>
          <header className={styles.sectionHead}>
            <h2
              className={styles.title2}
              id="steps-title"
              data-anim="up"
            >
              Three steps
            </h2>
            <p
              className={styles.headAside}
              data-anim="up"
              style={anim(1)}
            >
              Start at any step. The first one costs little, and the audit&apos;s
              fee counts toward the project that follows it.
            </p>
          </header>
        </div>

        <div className={`${styles.wide} ${styles.stepsWrap}`}>
          <span className={styles.stepsLine} aria-hidden="true" />
          <ol className={styles.steps}>
            {steps.map((step, index) => (
              <li
                className={styles.step}
                id={step.id}
                key={step.number}
                data-anim="cell"
                style={anim(index)}
              >
                <span className={styles.stepNumber} aria-hidden="true">
                  {step.number}
                </span>
                <h3 className={styles.stepName}>{step.name}</h3>
                <p className={styles.amount}>
                  <span className={styles.amountFrom}>{step.from}</span>{" "}
                  <span className={styles.amountValue}>{step.value}</span>
                  {step.unit ? (
                    <>
                      {" "}
                      <span className={styles.amountUnit}>{step.unit}</span>
                    </>
                  ) : null}
                </p>
                <p className={styles.when}>{step.when}</p>
                <p className={styles.stepText}>{step.text}</p>
                <p className={styles.carry}>
                  <svg
                    className={styles.carryArr}
                    viewBox="0 0 16 16"
                    aria-hidden="true"
                  >
                    <path d="M2 8h11M9 4l4 4-4 4" />
                  </svg>
                  {step.carry}
                </p>
                <div>
                  {step.href.startsWith("#") ? (
                    <a className={styles.showall} href={step.href}>
                      <span className={styles.roll}>
                        <span className={styles.rollIn}>
                          <span className={styles.rollT}>{step.link}</span>
                          <span
                            className={`${styles.rollT} ${styles.rollTB}`}
                            aria-hidden="true"
                          >
                            {step.link}
                          </span>
                        </span>
                      </span>
                    </a>
                  ) : (
                    <Link className={styles.showall} href={step.href}>
                      <span className={styles.roll}>
                        <span className={styles.rollIn}>
                          <span className={styles.rollT}>{step.link}</span>
                          <span
                            className={`${styles.rollT} ${styles.rollTB}`}
                            aria-hidden="true"
                          >
                            {step.link}
                          </span>
                        </span>
                      </span>
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className={`${styles.grid} ${styles.section}`}
        id="packages"
        aria-labelledby="packages-title"
      >
        <div className={styles.wide}>
          <header className={styles.sectionHead}>
            <h2 className={styles.title2} id="packages-title" data-anim="up">
              Packages
            </h2>
            <p className={styles.headAside} data-anim="up" style={anim(1)}>
              Fixed-scope packages. The price on each is where it starts; the
              fixed fee for your scope comes in writing after a 20-minute call.
            </p>
          </header>
        </div>

        <ol className={`${styles.wide} ${styles.packages}`}>
          {packages.map((pkg, index) => (
            <li
              className={styles.package}
              key={pkg.name}
              data-anim="row"
              style={anim(index)}
            >
              <span className={styles.rule} aria-hidden="true" />
              <span className={styles.packageNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className={styles.packageMain}>
                <h3 className={styles.packageName}>{pkg.name}</h3>
                <p className={styles.packageText}>{pkg.text}</p>
                <ul className={styles.packageItems}>
                  {pkg.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.packagePrice}>
                <p className={styles.amount}>
                  <span className={styles.amountFrom}>From</span>{" "}
                  <span className={styles.amountValue}>{pkg.value}</span>
                </p>
                <p className={styles.packageMeta}>{pkg.meta}</p>
                <div>
                  <Link className={styles.showall} href="/contact">
                    <span className={styles.roll}>
                      <span className={styles.rollIn}>
                        <span className={styles.rollT}>Ask about this</span>
                        <span
                          className={`${styles.rollT} ${styles.rollTB}`}
                          aria-hidden="true"
                        >
                          Ask about this
                        </span>
                      </span>
                    </span>
                  </Link>
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className={`${styles.wide} ${styles.agency}`} data-anim="row">
          <p className={styles.agencyText}>
            Agencies: the same work under your name, billed by the day.
          </p>
          <p className={`${styles.amount} ${styles.amountLine}`}>
            <span className={styles.amountFrom}>At</span>{" "}
            <span className={styles.amountValue}>{PRICES.dayRate}</span>{" "}
            <span className={styles.amountUnit}>a day</span>
          </p>
          <div className={styles.agencyGo}>
            <Link
              className={styles.showall}
              href="/services/design-for-agencies"
            >
              <span className={styles.roll}>
                <span className={styles.rollIn}>
                  <span className={styles.rollT}>Design for agencies</span>
                  <span
                    className={`${styles.rollT} ${styles.rollTB}`}
                    aria-hidden="true"
                  >
                    Design for agencies
                  </span>
                </span>
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section
        className={`${styles.grid} ${styles.section}`}
        id="plans"
        aria-labelledby="plans-title"
      >
        <div className={styles.wide}>
          <header className={styles.sectionHead}>
            <h2 className={styles.title2} id="plans-title" data-anim="up">
              Monthly plans
            </h2>
            <p className={styles.headAside} data-anim="up" style={anim(1)}>
              Days of my time reserved for you every month, not an unlimited
              queue: you always know what a month buys. Billed monthly; stop
              with a month&apos;s notice.
            </p>
          </header>
        </div>

        <ul className={`${styles.wide} ${styles.plans}`}>
          {plans.map((plan, index) => (
            <li
              className={styles.plan}
              key={plan.name}
              data-mid={index === 1 ? "" : undefined}
              data-anim="row"
              style={anim(index)}
            >
              <span className={styles.rule} aria-hidden="true" />
              <p className={styles.planCadence}>{plan.days}</p>
              <h3 className={styles.planName}>{plan.name}</h3>
              <p className={styles.amount}>
                <span className={styles.amountValue}>{plan.value}</span>{" "}
                <span className={styles.amountUnit}>a month</span>
              </p>
              <p className={styles.planFits}>{plan.text}</p>
              <ul className={styles.planItems}>
                {plan.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div>
                <Link className={styles.showall} href="/contact">
                  <span className={styles.roll}>
                    <span className={styles.rollIn}>
                      <span className={styles.rollT}>Book a call</span>
                      <span
                        className={`${styles.rollT} ${styles.rollTB}`}
                        aria-hidden="true"
                      >
                        Book a call
                      </span>
                    </span>
                  </span>
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section
        className={`${styles.grid} ${styles.section}`}
        aria-labelledby="faq-title"
      >
        <div className={styles.wide}>
          <header className={styles.sectionHead}>
            <h2 className={styles.title2} id="faq-title" data-anim="up">
              Questions
            </h2>
          </header>

          <dl className={styles.faq}>
            {faqs.map((faq, index) => (
              <div
                className={styles.faqRow}
                key={faq.question}
                data-anim="row"
                style={anim(index)}
              >
                <span className={styles.rule} aria-hidden="true" />
                <dt className={styles.faqQ}>{faq.question}</dt>
                <dd className={styles.faqA}>{faq.answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className={styles.cta} aria-labelledby="pricing-cta-title">
        <div className={styles.ctaGrid}>
          <h2
            className={styles.ctaTitle}
            id="pricing-cta-title"
            data-anim="up"
          >
            Not sure where to start?
          </h2>
          <div className={styles.ctaSide} data-anim="up" style={anim(1)}>
            <p className={styles.ctaText}>
              Send the address and what worries you about it. I reply personally
              within a working day, with the step that fits.
            </p>
            <div>
              <Link className={styles.ctaGo} href="/contact" data-burn="">
                <span className={styles.ctaFill} aria-hidden="true" />
                <span>Start a project</span>
              </Link>
            </div>
            <p className={styles.ctaAlt}>
              <Link className={styles.ctaAltLink} href="/contact">
                Book a 20-minute call
              </Link>
            </p>
          </div>
        </div>
      </section>
      <Reveal />
    </div>
  );
}
