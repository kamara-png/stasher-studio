"use client";

import Link from "next/link";
import {
  useId,
  useState,
  type ChangeEvent,
  type CSSProperties,
  type FormEvent,
} from "react";
import styles from "./contact.module.css";

const EMAIL = "calvinkamarack@gmail.com";

const BUDGETS = [
  "Under $5k",
  "$5–10k",
  "$10–25k",
  "$25–50k",
  "Over $50k",
  "Not sure yet",
];

const TIMINGS = [
  "As soon as possible",
  "In 1–3 months",
  "Later this year",
  "Just exploring",
];

type Brief = {
  name: string;
  email: string;
  company: string;
  project: string;
  budget: string;
  timing: string;
};

const EMPTY_BRIEF: Brief = {
  name: "",
  email: "",
  company: "",
  project: "",
  budget: "",
  timing: "",
};

const FIELD_COUNT = Object.keys(EMPTY_BRIEF).length;

function Blank() {
  return <span className={styles.blank}>…</span>;
}

export default function ContactForm() {
  const uid = useId();
  const id = (field: keyof Brief) => `${uid}-${field}`;
  const [brief, setBrief] = useState<Brief>(EMPTY_BRIEF);
  const [status, setStatus] = useState("");

  const update =
    (field: keyof Brief) =>
    (
      event: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      setBrief((current) => ({ ...current, [field]: event.target.value }));
      if (status) setStatus("");
    };

  const filled = Object.values(brief).filter((value) => value.trim()).length;
  const progress = Math.round((filled / FIELD_COUNT) * 100);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const name = brief.name.trim();
    const email = brief.email.trim();
    const company = brief.company.trim();

    const subject = `Project brief from ${name}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      company ? `Company: ${company}` : null,
      brief.budget ? `Budget: ${brief.budget}` : null,
      brief.timing ? `Timing: ${brief.timing}` : null,
      "",
      "The project:",
      brief.project.trim(),
      "",
      "Sent from stasher.studio/contact",
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    setStatus("Your brief is ready in your mail app.");
  };

  return (
    <form className={styles.form} aria-label="Project brief" onSubmit={handleSubmit}>
      <fieldset className={styles.step}>
        <legend className={styles.srOnly}>About you</legend>
        <div className={styles.stepFields}>
          <div className={styles.pair}>
            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor={id("name")}>
                Your name
              </label>
              <input
                className={styles.input}
                id={id("name")}
                name="name"
                type="text"
                autoComplete="name"
                maxLength={100}
                required
                value={brief.name}
                onChange={update("name")}
              />
              <span className={styles.fieldLine} aria-hidden="true" />
              <div className={styles.fieldFoot} />
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor={id("email")}>
                Email
              </label>
              <input
                className={styles.input}
                id={id("email")}
                name="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={brief.email}
                onChange={update("email")}
              />
              <span className={styles.fieldLine} aria-hidden="true" />
              <div className={styles.fieldFoot} />
            </div>
          </div>

          <div className={styles.field}>
            <label className={styles.fieldLabel} htmlFor={id("company")}>
              Company <span className={styles.fieldOpt}>(optional)</span>
            </label>
            <input
              className={styles.input}
              id={id("company")}
              name="company"
              type="text"
              autoComplete="organization"
              maxLength={120}
              value={brief.company}
              onChange={update("company")}
            />
            <span className={styles.fieldLine} aria-hidden="true" />
            <div className={styles.fieldFoot} />
          </div>
        </div>
      </fieldset>

      <fieldset className={styles.step}>
        <legend className={styles.srOnly}>The project</legend>
        <div className={styles.stepFields}>
          <div className={styles.field}>
            <label className={styles.fieldLabel} htmlFor={id("project")}>
              What are we building?
            </label>
            <textarea
              className={`${styles.input} ${styles.area}`}
              id={id("project")}
              name="project"
              rows={2}
              required
              minLength={20}
              maxLength={3000}
              aria-describedby={`${uid}-project-hint`}
              value={brief.project}
              onChange={update("project")}
            />
            <span className={styles.fieldLine} aria-hidden="true" />
            <div className={styles.fieldFoot}>
              <p className={styles.fieldHint} id={`${uid}-project-hint`}>
                The product, who it is for and where it stands today.
              </p>
              <span className={styles.fieldCount} aria-live="polite">
                {brief.project.length ? `${brief.project.length}/3000` : ""}
              </span>
            </div>
          </div>
        </div>
      </fieldset>

      <fieldset className={styles.step}>
        <legend className={styles.srOnly}>Budget and timing</legend>
        <div className={styles.stepFields}>
          <div
            className={styles.field}
            role="radiogroup"
            aria-labelledby={`${uid}-budget-label`}
          >
            <p className={styles.fieldLabel} id={`${uid}-budget-label`}>
              Rough budget <span className={styles.fieldOpt}>(optional)</span>
            </p>
            <p className={styles.chipsNote}>A rough range is fine.</p>
            <div className={styles.chipsRow}>
              {BUDGETS.map((budget) => (
                <label className={styles.chip} key={budget}>
                  <input
                    type="radio"
                    name="budget"
                    value={budget}
                    checked={brief.budget === budget}
                    onChange={update("budget")}
                  />
                  <span className={styles.chipIn}>
                    <span>{budget}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div
            className={styles.field}
            role="radiogroup"
            aria-labelledby={`${uid}-timing-label`}
          >
            <p className={styles.fieldLabel} id={`${uid}-timing-label`}>
              Timing <span className={styles.fieldOpt}>(optional)</span>
            </p>
            <div className={styles.chipsRow}>
              {TIMINGS.map((timing) => (
                <label className={styles.chip} key={timing}>
                  <input
                    type="radio"
                    name="timing"
                    value={timing}
                    checked={brief.timing === timing}
                    onChange={update("timing")}
                  />
                  <span className={styles.chipIn}>
                    <span>{timing}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>
      </fieldset>

      <aside
        className={styles.brief}
        aria-hidden="true"
        style={{ "--p": progress / 100 } as CSSProperties}
      >
        <div className={styles.ticket}>
          <div className={styles.briefFx} />
          <p className={styles.ticketHead}>
            <span>Your brief</span>
            <span>Draft</span>
          </p>
          <dl className={styles.ticketRows}>
            <div>
              <dt>From</dt>
              <dd>{brief.name.trim() || <Blank />}</dd>
            </div>
            <div>
              <dt>Reply to</dt>
              <dd>{brief.email.trim() || <Blank />}</dd>
            </div>
            <div>
              <dt>Company</dt>
              <dd>{brief.company.trim() || <Blank />}</dd>
            </div>
          </dl>
          <dl className={styles.ticketRows}>
            <div>
              <dt>Budget</dt>
              <dd>{brief.budget || <Blank />}</dd>
            </div>
            <div>
              <dt>Timing</dt>
              <dd>{brief.timing || <Blank />}</dd>
            </div>
          </dl>
          <p className={styles.ticketTotal}>
            <span>Draft written</span>
            <span className={styles.ticketPct}>{progress}%</span>
          </p>
        </div>
      </aside>

      <fieldset className={styles.step}>
        <legend className={styles.srOnly}>Send</legend>
        <div className={styles.stepFields}>
          <div className={styles.send}>
            <button className={styles.submit} type="submit">
              <span className={styles.submitFill} aria-hidden="true" />
              <span>Send the brief</span>
              <svg
                className={styles.submitArr}
                viewBox="0 0 16 16"
                aria-hidden="true"
              >
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
            </button>
            <p className={styles.privacy}>
              I use your details only to answer you. More in the{" "}
              <Link href="/privacy">privacy policy</Link>.
            </p>
          </div>
          <p className={styles.status} role="status" aria-live="polite">
            {status}
          </p>
        </div>
      </fieldset>
    </form>
  );
}
