"use client";

import { useId, useState } from "react";
import FluidBackground from "@/components/effects/FluidBackground";
import Image from "next/image";

import "./reviews.css";

const reviews = [
  {
    quote:
      "Calvin completely transformed our brand. The logo he designed for Q Lounge was exactly what we had imagined: clean, bold, and timeless.",
    name: "Kelvin Musembi",
    role: "Owner, Q Lounge",
    avatar: "/media/portfolio/people/kelvin.webp",
  },
  {
    quote:
      "Working with Calvin was seamless. He understood our vision for Generation Now instantly and delivered something that felt fresh and authentic.",
    name: "Marylin Kamara",
    role: "Co-founder, Generation Now",
    avatar: "/media/portfolio/people/marylin.webp",
  },
  {
    quote:
      "The album cover Calvin created for us got more compliments than the music itself. Incredibly talented and easy to work with.",
    name: "Zachariah Vasco",
    role: "Recording Artist",
    avatar: "/media/portfolio/people/vasco.webp",
  },
  {
    quote:
      "Calvin gave my releases a whole new look. Every cover felt like an event: bold, clean, and built for the feed.",
    name: "Spinx",
    role: "Recording Artist",
    avatar: "/media/portfolio/people/spinx.svg",
  },
];

const pad = (value: number) => String(value).padStart(2, "0");

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const titleId = useId();
  const count = reviews.length;
  const current = reviews[index];

  const go = (delta: number) =>
    setIndex((value) => (value + delta + count) % count);

  return (
    <div className="f-kw">
      <div className="f-kw-bg" aria-hidden="true">
        <FluidBackground />
      </div>
      <section
        className="f-sec f-rv"
        id="reviews"
        data-tone="black"
        aria-labelledby={titleId}
      >
      <div className="f-grid">
        <h2 className="f-rv__title" id={titleId}>
          What people say
        </h2>
        <div
          className="f-rv__box"
          role="group"
          tabIndex={0}
          aria-roledescription="carousel"
          aria-label="What people say"
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") go(-1);
            if (event.key === "ArrowRight") go(1);
          }}
        >
          <span className="f-rv__mark" aria-hidden="true">
            <span className="f-rv__mark-in">“</span>
          </span>
          <div className="f-rv__stage">
            {reviews.map((review, itemIndex) => (
              <figure
                className="f-rv__item"
                key={review.name}
                hidden={itemIndex !== index}
              >
                <blockquote className="f-rv__quote">
                  {review.quote}
                </blockquote>
                <figcaption className="f-rv__who">
                  <Image
                    className="f-rv__avatar"
                    src={review.avatar}
                    alt=""
                    width={44}
                    height={44}
                  />
                  <span className="f-rv__dash" aria-hidden="true" />
                  <span className="f-rv__name">{review.name}</span>
                  <span className="f-rv__role">{review.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="f-rv__nav">
            <button
              className="f-rv__btn"
              type="button"
              aria-label="Previous review"
              onClick={() => go(-1)}
            >
              ←
            </button>
            <span className="f-rv__count">
              {pad(index + 1)}
              <span className="f-rv__sep">/</span>
              {pad(count)}
            </span>
            <button
              className="f-rv__btn"
              type="button"
              aria-label="Next review"
              onClick={() => go(1)}
            >
              →
            </button>
          </div>
          <span className="sr-only" aria-live="polite" aria-atomic="true">
            {`Review ${index + 1} of ${count}: ${current.name}, ${current.role}.`}
          </span>
        </div>
      </div>
    </section>
    </div>
  );
}
