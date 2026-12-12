import { Fragment } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getService, services } from "@/data/services";

/* The markup is ported verbatim from the previous build; its CSS targets
   plain img elements, so next/image would change the layout contract. */
/* eslint-disable @next/next/no-img-element */

import "./services.css";

// Cache Components validates instant navigation: this route reads `params`,
// so opt the segment out of that validation (docs: route-segment-config/instant).
export const instant = false;

type ServicePageProps = {
  params: Promise<{ service: string }>;
};

// Cache Components is on, so dynamicParams is not available: the three
// slugs are prerendered and notFound() handles anything else.
export function generateStaticParams() {
  return services.map((service) => ({ service: service.slug }));
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

// The old site's "Start a project" / "All work" link: the label rolls over on
// hover while a second arrow slides in.
function ShowAll({ href, label, burn = false }: { href: string; label: string; burn?: boolean }) {
  return (
    <Link className="f-showall" href={href} data-burn={burn ? "" : undefined}>
      <span className="f-roll">
        <span className="f-roll__in">
          <span className="f-roll__t">{label}</span>
          <span className="f-roll__t f-roll__t--b" aria-hidden="true">
            {label}
          </span>
        </span>
      </span>
    </Link>
  );
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { service: slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <div className="ab-page sv-page">
      <div className="ab sv">
        <section className="sv-hero f-grid" aria-labelledby="sv-title">
          <h1 className="sv-title" id="sv-title">
            {service.titleLead}
            <em>{service.titleEm}</em>
          </h1>
          <div className="sv-hero__side">
            <p className="sv-lead">{service.lede}</p>
            <div>
              <ShowAll href="/contact" label="Start a project" burn />
            </div>
          </div>
        </section>

        <section className="ab-sec ab-sv" aria-labelledby="sv-included">
          <div className="f-grid">
            <h2 className="ab-sv__title" id="sv-included">
              What&apos;s included
            </h2>
            <p className="ab-sv__run">
              {service.included.map((item, index) => (
                <Fragment key={item.title}>
                  {index > 0 && (
                    <i className="ab-sv__sep" aria-hidden="true">
                      {"\u00a0/ "}
                    </i>
                  )}
                  <span className="ab-sv__n">{item.title}</span>
                </Fragment>
              ))}
            </p>
            <ul className="ab-sv__texts">
              {service.included.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ab-sec f-grid sv-work" aria-labelledby="sv-work">
          <div className="ab-wide">
            <header className="ab-head sv-work__head">
              <h2 className="f-title ab-title2" id="sv-work">
                Selected work
              </h2>
              <div>
                <ShowAll href="/work" label="All work" />
              </div>
            </header>
            <ul className="sv-cases" data-n={service.cases.length}>
              {service.cases.map((project, index) => (
                <li
                  className="sv-case"
                  data-case=""
                  key={`${project.title}-${index}`}
                >
                  <Link className="sv-case__card" href={project.href}>
                    <span className="sv-case__media">
                      <img
                        alt=""
                        loading="lazy"
                        width="1280"
                        height="720"
                        decoding="async"
                        className="sv-case__img"
                        src={project.image}
                      />
                      <video
                        className="sv-case__vid"
                        muted
                        loop
                        playsInline
                        preload="none"
                        disablePictureInPicture
                        aria-hidden="true"
                        tabIndex={-1}
                      />
                    </span>
                    <span className="sv-case__cap">
                      <span className="sv-case__title">{project.title}</span>
                      <span className="sv-case__kind">{project.kind}</span>
                      <span className="sv-case__go">
                        Case study
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          className="ab-sec ab-steps-sec f-grid"
          aria-labelledby="sv-process"
        >
          <div className="ab-wide">
            <header className="ab-head">
              <h2 className="f-title ab-title2" id="sv-process">
                How I work
              </h2>
            </header>
            <ol className="ab-steps">
              {service.steps.map((step, index) => (
                <li className="ab-step" key={step.title}>
                  <span className="dc-rule" aria-hidden="true" />
                  <span className="ab-step__n" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="ab-step__name">{step.title}</h3>
                  <p className="ab-step__text">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ab-sec f-grid sv-faq" aria-labelledby="sv-faq">
          <div className="ab-wide">
            <header className="ab-head">
              <h2 className="f-title ab-title2" id="sv-faq">
                Questions
              </h2>
            </header>
            <dl className="sv-faq__list">
              {service.faq.map((item) => (
                <div className="sv-faq__row" key={item.q}>
                  <span className="dc-rule" aria-hidden="true" />
                  <dt className="sv-faq__q">{item.q}</dt>
                  <dd className="sv-faq__a">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {service.more && (
          <nav
            className="ab-sec f-grid sv-more"
            aria-labelledby="sv-more"
          >
            <div className="ab-wide">
              <h2 className="sv-more__title" id="sv-more">
                More services
              </h2>
              <ul className="ab-tools sv-more__list">
                {service.more.map((link) => (
                  <li key={link.href}>
                    <Link className="sv-more__link f-u" href={link.href}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        )}

        <section className="ab-cta" aria-labelledby="sv-cta">
          <div className="f-grid">
            <h2 className="ab-cta__title" id="sv-cta">
              {service.cta.title}
            </h2>
            <div className="ab-cta__side">
              <p className="ab-cta__text">{service.cta.text}</p>
              <div>
                <Link className="ab-cta__go" href="/contact" data-burn="">
                  <span className="ab-cta__fill" aria-hidden="true" />
                  <span>Start a project</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
