import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

import LiquidHeading from "@/components/home/LiquidHeading";
import PageCta from "@/components/pages/PageCta";
import RollLink from "@/components/ui/RollLink";

import "./services.css";

export const metadata: Metadata = {
  title: "Services | stasher studio",
  description:
    "SaaS product design, website design, design partnership for agencies and audits by Calvin Kamara, stasher studio in Nairobi.",
  alternates: { canonical: "/services" },
};

const services = [
  {
    title: "SaaS Product Design",
    description:
      "I design SaaS products and apps from the first flow to the last edge case: research, UX, the interface and a prototype that proves it.",
    price: "From $2,000 · 3–6 weeks",
    href: "/services/saas-product-design",
    link: "See the service",
  },
  {
    title: "Website Design",
    description:
      "I design websites with a point of view: art direction, motion and a build that holds up on every screen.",
    price: "From $1,800 · 4–8 weeks",
    href: "/services/web-design",
    link: "See the service",
  },
  {
    title: "Design Partner for Agencies",
    description:
      "I design for agencies, under your name or inside your team. You keep the client; I bring the product and web design your developers can build.",
    price: "At $250 a day · white label",
    href: "/services/design-for-agencies",
    link: "See the service",
  },
  {
    title: "Website & product audit",
    description:
      "A week-long look at a site or a product: what holds it back, the fixes in order of worth, a written report and a call.",
    price: "Fixed price $500 · about a week · credited to a project",
    href: "/contact",
    link: "Ask about the audit",
  },
];

const titleVars = {
  "--liquid-size": "clamp(3.75rem, 10vw, 11rem)",
  "--liquid-lh": "0.9",
  "--liquid-ls": "-0.05em",
  "--liquid-weight": "300",
  "--liquid-emph": "var(--red-3)",
} as CSSProperties;

export default function ServicesPage() {
  return (
    <div className="servicesPage">
      <section className="sv-hero f-grid" aria-labelledby="services-title">
        <LiquidHeading
          as="h1"
          id="services-title"
          className="sv-title"
          text="Design services"
          emphasis="services"
          style={titleVars}
        />
        <div className="sv-hero__side">
          <p className="sv-lead">
            I design SaaS products and apps, websites and brands, from the
            first flow to the design system your developers build on.
          </p>
          <div>
            <RollLink href="/contact" burn>
              Start a project
            </RollLink>
          </div>
        </div>
      </section>

      <section className="ab-sec ab-sv" aria-labelledby="services-what">
        <div className="f-grid">
          <h2 className="ab-sv__title" id="services-what">
            What I do
          </h2>
          <p className="ab-sv__run">
            {services.map((service, index) => (
              <span key={service.title}>
                <span className="ab-sv__n">{service.title}</span>
                {index < services.length - 1 ? (
                  <i className="ab-sv__sep" aria-hidden="true">
                    {" / "}
                  </i>
                ) : null}
              </span>
            ))}
          </p>
          <ul className="ab-sv__texts">
            {services.map((service) => (
              <li key={service.title}>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <p className="sv-price">{service.price}</p>
                <span>
                  <Link className="ab-sv__go f-u" href={service.href}>
                    {service.link}
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <PageCta />
    </div>
  );
}
