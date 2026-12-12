import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Link from "next/link";

/* The markup is ported verbatim from the previous build; its CSS targets
   plain img elements, so next/image would change the layout contract. */
/* eslint-disable @next/next/no-img-element */

import ClientsBurn from "@/components/home/ClientsBurn";
import LiquidHeading from "@/components/home/LiquidHeading";

import "./about.css";

export const metadata: Metadata = {
  title: "About - stasher studio",
  description:
    "Calvin Kamara is a UX/UI and product designer in Nairobi, Kenya. Brand identity, design systems, websites and AI-driven products, built in code with the people who ship them.",
  alternates: { canonical: "/about" },
};

// The About page follows melon.studio/about exactly: the hero lede with an
// inline portrait, the running service line, the client grid, tools, the
// working steps, the statement with facts, experience and certifications.
// The markup and the CSS in about.css are ported from the previous build of
// this site, which shares melon's design system; only the content is ours.
export default function AboutPage() {
  return (
    <div className="aboutPage ab">
      <section className="f-sec ab-me" data-tone="white" aria-label="About me">
      <div className="f-grid">
      <LiquidHeading as="h1" className="f-lede">
      <span className="f-w">Calvin</span> <span className="f-w">Kamara</span> <span className="f-w f-face" aria-hidden="true">
      <img alt="" loading="lazy" width="120" height="120" decoding="async" className="f-face__img" src="/media/home/about/head.webp" />
      </span> <span className="f-w">|</span> <span className="f-w">UX/UI</span> <span className="f-w">&</span> <span className="f-w">Product</span> <span className="f-w">Designer</span> </LiquidHeading>
      <div className="f-about__body">
      <p className="ab-me__lede">I&apos;m Calvin, a Graphic Designer & Game Developer deep into brand identity. I design bold brands, build apps, and 3D, down to the details that make them click.</p>
      <p>Currently, I&apos;m focused on growing in AI and design engineering. I build projects in code from the very start, checking my work with developers along the way. This new way of designing, where a designer can work in code, really excites me.</p>
      <p>I&apos;m also a fan of sharing knowledge - whether it&apos;s mentoring teams, giving feedback, helping people level up in Figma, or showing how AI can actually make our work smarter, faster, and more fun.</p>
      </div>
      </div>
      </section>
      <section className="ab-sec ab-sv" aria-labelledby="ab-services">
      <div className="f-grid">
      <h2 className="ab-sv__title" id="ab-services">What I do</h2>
      <p className="ab-sv__run">
      <span className="ab-sv__n">Product design</span>
      <i className="ab-sv__sep" aria-hidden="true">Â / </i>
      <span className="ab-sv__n">Design systems</span>
      <i className="ab-sv__sep" aria-hidden="true">Â / </i>
      <span className="ab-sv__n">Websites</span>
      <i className="ab-sv__sep" aria-hidden="true">Â / </i>
      <span className="ab-sv__n">AI and automation</span>
      </p>
      <ul className="ab-sv__texts">
      <li>
      <h3>Product design</h3>
      <p>Brand identity from the first sketch to the final guidelines: logos, type, colour and the rules that keep it consistent.</p>
      <span>
      <Link className="ab-sv__go f-u" href="/services/saas-product-design">Brand identity
      </Link>
      </span>
      </li>
      <li>
      <h3>Design systems</h3>
      <p>Posters, album art and print pieces built with bold type and layered visuals.</p>
      <span>
      <Link className="ab-sv__go f-u" href="/services/saas-product-design">Brand identity
      </Link>
      </span>
      </li>
      <li>
      <h3>Websites</h3>
      <p>3D scenes and product visuals built in Blender, from modelling to lighting and render.</p>
      <span>
      <Link className="ab-sv__go f-u" href="/services/web-design">Poster design
      </Link>
      </span>
      </li>
      <li>
      <h3>AI and automation</h3>
      <p>Mobile apps built in Expo with TypeScript, local state and charts.</p>
      </li>
      </ul>
      </div>
      </section>
      <section className="ab-sec ab-clients f-grid" aria-labelledby="ab-clients">
      <div className="ab-wide">
      <header className="ab-clients__head">
      <h2 className="f-title ab-title2" id="ab-clients">Clients</h2>
      <p className="ab-clients__note">Brands and teams I have designed for: in-house, with agencies and as a freelancer.</p>
      </header>
      <ul className="f-cl" data-fx-cl="">
      <li className="f-cl__cell" data-ratio="square">
      <div className="f-cl__in" data-fx-cl-in="">
      <span className="f-cl__mark" aria-hidden="true">
      <img className="f-logo" src="/media/portfolio/clients/qlounge.png" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
      </span>
      <span className="f-cl__colour" aria-hidden="true">
      <img className="f-logo" src="/media/portfolio/clients/qlounge.png" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
      </span>
      <span className="f-cl__cap" aria-hidden="true">
      <span className="f-cl__name">Q Lounge</span>
      </span>
      </div>
      </li>
      <li className="f-cl__cell" data-ratio="square">
      <div className="f-cl__in" data-fx-cl-in="">
      <span className="f-cl__mark" aria-hidden="true">
      <img className="f-logo" src="/media/portfolio/clients/duo.webp" alt="" width="540" height="538" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
      </span>
      <span className="f-cl__colour" aria-hidden="true">
      <img className="f-logo" src="/media/portfolio/clients/duo.webp" alt="" width="540" height="538" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
      </span>
      <span className="f-cl__cap" aria-hidden="true">
      <span className="f-cl__name">duo++</span>
      </span>
      </div>
      </li>
      <li className="f-cl__cell" data-ratio="wide">
      <div className="f-cl__in" data-fx-cl-in="">
      <span className="f-cl__mark" aria-hidden="true">
      <img className="f-logo" src="/media/portfolio/clients/generationnow.png" alt="" width="1004" height="591" style={{ "--w": "1.7", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
      </span>
      <span className="f-cl__colour" aria-hidden="true">
      <img className="f-logo" src="/media/portfolio/clients/generationnow.png" alt="" width="1004" height="591" style={{ "--w": "1.7", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
      </span>
      <span className="f-cl__cap" aria-hidden="true">
      <span className="f-cl__name">Generation Now</span>
      </span>
      </div>
      </li>
<li className="f-cl__cell" data-ratio="square">
          <div className="f-cl__in" data-fx-cl-in="">
            <span className="f-cl__mark" aria-hidden="true">
              <img className="f-logo" src="/media/portfolio/clients/cmm.png" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
            </span>
            <span className="f-cl__colour" aria-hidden="true">
              <img className="f-logo" src="/media/portfolio/clients/cmm.png" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
            </span>
            <span className="f-cl__cap" aria-hidden="true">
              <span className="f-cl__name">Clarence Matheny Ministries</span>
            </span>
          </div>
        </li>
        <li className="f-cl__cell" data-ratio="square">
          <div className="f-cl__in" data-fx-cl-in="">
            <span className="f-cl__mark" aria-hidden="true">
              <img className="f-logo" src="/media/portfolio/clients/infinity-gaming.svg" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
            </span>
            <span className="f-cl__colour" aria-hidden="true">
              <img className="f-logo" src="/media/portfolio/clients/infinity-gaming.svg" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
            </span>
            <span className="f-cl__cap" aria-hidden="true">
              <span className="f-cl__name">Infinity Gaming</span>
            </span>
          </div>
        </li>
        <li className="f-cl__cell" data-ratio="square">
          <div className="f-cl__in" data-fx-cl-in="">
            <span className="f-cl__mark" aria-hidden="true">
              <img className="f-logo" src="/media/portfolio/clients/urban-sanaa.png" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
            </span>
            <span className="f-cl__colour" aria-hidden="true">
              <img className="f-logo" src="/media/portfolio/clients/urban-sanaa.png" alt="" width="1000" height="1000" style={{ "--w": "1", "--h": "1" } as CSSProperties} loading="lazy" decoding="async" />
            </span>
            <span className="f-cl__cap" aria-hidden="true">
              <span className="f-cl__name">Urban Sanaa</span>
            </span>
          </div>
        </li>
      </ul>
      </div>
      </section>
      <section className="ab-sec f-grid" aria-labelledby="ab-tools">
      <div className="ab-wide">
      <header className="ab-head">
      <h2 className="f-title ab-title2" id="ab-tools">Tools I use</h2>
      </header>
      <ul className="f-cl" data-fx-cl="">
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="Figma" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/fig.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">Figma</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="Illustrator" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/ai.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">Illustrator</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="After Effects" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/ae.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">After Effects</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="Premiere Pro" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/app.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">Premiere Pro</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="Blender" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/blend.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">Blender</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="Canva" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/cvs.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">Canva</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="TypeScript" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/typescript.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">TypeScript</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="JavaScript" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/js.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">JavaScript</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="HTML5" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/html5.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">HTML5</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="CSS3" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/css.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">CSS3</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="Tailwind CSS" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/tailwind.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">Tailwind CSS</span>
</span>
</div>
</li>
<li className="f-cl__cell">
<div className="f-cl__in" data-fx-cl-in="">
<span className="f-cl__mark">
<span className="f-logo" role="img" aria-label="Framer" style={{ "--w": "1", "--h": "1" } as CSSProperties}>
<img src="/media/portfolio/tools/framer.svg" alt="" width="64" height="64" loading="lazy" decoding="async" />
</span>
</span>
<span className="f-cl__cap" aria-hidden="true">
<span className="f-cl__name">Framer</span>
</span>
</div>
</li>
</ul>
      </div>
      </section>
      <section className="ab-sec ab-steps-sec f-grid" aria-labelledby="ab-approach">
      <div className="ab-wide">
      <header className="ab-head">
      <h2 className="f-title ab-title2" id="ab-approach">How I work</h2>
      </header>
      <ol className="ab-steps">
      <li className="ab-step">
      <span className="dc-rule" aria-hidden="true">
      </span>
      <span className="ab-step__n" aria-hidden="true">01</span>
      <h3 className="ab-step__name">Listen</h3>
      <p className="ab-step__text">WhatsApp or email with refs, goals and a deadline. Free 15-minute call.</p>
      </li>
      <li className="ab-step">
      <span className="dc-rule" aria-hidden="true">
      </span>
      <span className="ab-step__n" aria-hidden="true">02</span>
      <h3 className="ab-step__name">Prototype</h3>
      <p className="ab-step__text">Two or three directions in two to four days. Logo, poster or 3D blockout first.</p>
      </li>
      <li className="ab-step">
      <span className="dc-rule" aria-hidden="true">
      </span>
      <span className="ab-step__n" aria-hidden="true">03</span>
      <h3 className="ab-step__name">Build together</h3>
      <p className="ab-step__text">Structured revisions with mockups and real-world tests.</p>
      </li>
      <li className="ab-step">
      <span className="dc-rule" aria-hidden="true">
      </span>
      <span className="ab-step__n" aria-hidden="true">04</span>
      <h3 className="ab-step__name">Hand over</h3>
      <p className="ab-step__text">Final PNG, JPG, PDF and source files, with guidelines and support.</p>
      </li>
      </ol>
      </div>
      </section>
      <section className="ab-sec ab-mf f-grid" aria-labelledby="ab-mf">
      <div className="ab-wide">
      <h2 className="ab-mf__statement" id="ab-mf">I design products the way they get built: in code, with the people who ship them, down to the details that make them <em>click.</em>
      </h2>
      <dl className="ab-mf__facts">
      <div>
      <dt>Focus</dt>
      <dd>Brand identity, Posters, 3D, UX/UI, Videography</dd>
      </div>
      <div>
      <dt>Write</dt>
      <dd>
      <a className="f-u" href="mailto:calvinkamarack@gmail.com">calvinkamarack@gmail.com</a>
      </dd>
      </div>
      </dl>
      </div>
      </section>
      <section className="ch f-sec f-split f-xp" id="experience" data-tone="black">
      <div className="f-grid">
      <header className="f-split__head">
      <h2 className="f-title">Experience</h2>
      </header>
      <div className="f-split__body">
      <ol className="f-list f-xp__list">
      <li className="f-row f-xp__row">
      <span className="f-rule" aria-hidden="true">
      </span>
      <div className="f-row__in f-xp__main">
      <img alt="STASHER / ckay.png logo" loading="lazy" width="72" height="72" decoding="async" className="f-xp__tile" src="/media/portfolio/experience/stasher.svg" />
      <div className="f-xp__text">
      <h3 className="f-xp__company">STASHER / ckay.png</h3>
      <p className="f-xp__role">Graphic Designer</p>
      </div>
      <span className="f-xp__years">2022 â€“ Present</span>
      </div>
      </li>
      <li className="f-row f-xp__row">
      <span className="f-rule" aria-hidden="true">
      </span>
      <div className="f-row__in f-xp__main">
      <img alt="KCA University logo" loading="lazy" width="72" height="72" decoding="async" className="f-xp__tile" src="/media/portfolio/experience/kca.svg" />
      <div className="f-xp__text">
      <h3 className="f-xp__company">KCA University</h3>
      <p className="f-xp__role">BSc Gaming & Animation Technology</p>
      </div>
      <span className="f-xp__years">2025 â€“ Present</span>
      </div>
      </li>
      <li className="f-row f-xp__row">
      <span className="f-rule" aria-hidden="true">
      </span>
      <div className="f-row__in f-xp__main">
      <img alt="Shang Tao Media Art College logo" loading="lazy" width="72" height="72" decoding="async" className="f-xp__tile" src="/media/portfolio/experience/shangtao.jpg" />
      <div className="f-xp__text">
      <h3 className="f-xp__company">Shang Tao Media Art College</h3>
      <p className="f-xp__role">Certificate in Graphic Design</p>
      </div>
      <span className="f-xp__years">2025</span>
      </div>
      </li>
      <li className="f-row f-xp__row">
      <span className="f-rule" aria-hidden="true">
      </span>
      <div className="f-row__in f-xp__main">
      <img alt="Upper Hill School logo" loading="lazy" width="72" height="72" decoding="async" className="f-xp__tile" src="/media/portfolio/experience/upperhill.jpg" />
      <div className="f-xp__text">
      <h3 className="f-xp__company">Upper Hill School</h3>
      <p className="f-xp__role">KCSE and Basketball</p>
      </div>
      <span className="f-xp__years">2021 â€“ 2024</span>
      </div>
      </li>
      <li className="f-row f-xp__row">
      <span className="f-rule" aria-hidden="true">
      </span>
      <div className="f-row__in f-xp__main">
      <img alt="Freelance logo" loading="lazy" width="72" height="72" decoding="async" className="f-xp__tile" src="/media/portfolio/experience/stasher.svg" />
      <div className="f-xp__text">
      <h3 className="f-xp__company">Freelance</h3>
      <p className="f-xp__role">Graphic Designer</p>
      </div>
      <span className="f-xp__years">2021</span>
      </div>
      </li>
      <li className="f-row f-row--end" aria-hidden="true">
      <span className="f-rule">
      </span>
      </li>
      </ol>
      <div className="f-free">
      <p className="f-free__label">As a freelancer I worked with</p>
      <ul className="f-free__logos">
      <li className="f-free__item">
      <span className="f-logo f-logo--word" role="img" aria-label="Shang Tao Media Art College">
      <span aria-hidden="true">Shang Tao Media Art College</span>
      </span>
      </li>
      <li className="f-free__item">
      <span className="f-logo f-logo--word" role="img" aria-label="Urban Sanaa">
      <span aria-hidden="true">Urban Sanaa</span>
      </span>
      </li>
      <li className="f-free__item">
      <span className="f-logo f-logo--word" role="img" aria-label="Ekomed">
      <span aria-hidden="true">Ekomed</span>
      </span>
      </li>
      <li className="f-free__item">
      <span className="f-logo f-logo--word" role="img" aria-label="Infinity Gaming">
      <span aria-hidden="true">Infinity Gaming</span>
      </span>
      </li>
      </ul>
      </div>
      </div>
      </div>
      </section>
      <section className="f-sec f-split ab-ce" data-tone="black" aria-labelledby="ab-certs">
      <div className="f-grid">
      <header className="f-split__head">
      <h2 className="f-title" id="ab-certs">Certifications</h2>
      </header>
      <div className="f-split__body">
      <ul className="f-list ab-ce__list">
        <li className="f-row">
          <span className="f-rule" aria-hidden="true" />
          <div className="ab-ce__in">
            <span className="ab-ce__text">
              <span className="ab-ce__name">
                <span className="ab-ce__u">Certificate in Graphic Design</span>
              </span>
              <span className="ab-ce__by">Shang Tao</span>
            </span>
            <time className="ab-ce__date" dateTime="2025-01-01">2025</time>
          </div>
        </li>
        <li className="f-row">
          <span className="f-rule" aria-hidden="true" />
          <div className="ab-ce__in">
            <span className="ab-ce__text">
              <span className="ab-ce__name">
                <span className="ab-ce__u">KCSE certificate</span>
              </span>
              <span className="ab-ce__by">Upperhill School</span>
            </span>
            <time className="ab-ce__date" dateTime="2024-01-01">2024</time>
          </div>
        </li>
        <li className="f-row">
          <span className="f-rule" aria-hidden="true" />
          <div className="ab-ce__in">
            <span className="ab-ce__text">
              <span className="ab-ce__name">
                <span className="ab-ce__u">KCPE certificate</span>
              </span>
              <span className="ab-ce__by">Total Care Academy</span>
            </span>
            <time className="ab-ce__date" dateTime="2020-01-01">2020</time>
          </div>
        </li>
      </ul>
      </div>
      </div>
      </section>
      <section className="ab-cta" aria-labelledby="ab-cta">
      <div className="f-grid">
      <h2 className="ab-cta__title" id="ab-cta">Have a project in mind?</h2>
      <div className="ab-cta__side">
      <p className="ab-cta__text">Stash your brief here. I usually reply within 24 hours.</p>
      <div>
      <a className="ab-cta__go" data-burn="" data-fx-btn="true" href="/contact">
      <span className="ab-cta__fill" data-fx-host="true" aria-hidden="true">
      </span>
      <span data-fx-t="true">Start a project</span>
      
      </a>
      </div>
      </div>
      </div>
      </section>
      <ClientsBurn />
    </div>
  );
}
