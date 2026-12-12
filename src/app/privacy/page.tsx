import type { Metadata } from "next";
import DocPage from "@/components/pages/DocPage";

const email = "calvinkamarack@gmail.com";

export const metadata: Metadata = {
  title: "Privacy Policy | stasher studio",
  description:
    "What happens to your data when you visit this site or write to me: who looks after it, why, for how long, and what you can ask for.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <DocPage
      title="Privacy Policy"
      email={email}
      updated="30.10.2026"
      intro="What happens to your data when you visit this site or write to me: who looks after it, why, for how long, and what you can ask for."
      sections={[
        {
          id: "who-i-am",
          title: "Who I am",
          body: (
            <>
              <p>
                The controller of your personal data is Calvin Kamara, running
                the sole proprietorship Calvin Kamara (stasher studio),
                Nairobi, Kenya, tax ID (NIP) 7812048851, REGON 524808073. This
                is a one-person studio: when this policy says &quot;I&quot;,
                that is who it means.
              </p>
              <p>
                For anything about your data, write to{" "}
                <a href={`mailto:${email}`}>{email}</a>. I answer privacy
                questions within 30 days, usually much sooner.
              </p>
            </>
          ),
        },
        {
          id: "what-i-collect",
          title: "What I collect and why",
          body: (
            <>
              <p>
                I collect as little as I can. Most visitors give me nothing but
                the technical data every website receives. I don&apos;t make
                automated decisions about you or build a profile of you.
              </p>
              <ul>
                <li>
                  The contact form: your name, email, company (optional), what
                  you tell me about the project, the budget and timing you
                  choose. I use them to answer you and, if we decide to work
                  together, to prepare an offer. Legal basis: steps taken at
                  your request before a contract (Art. 6(1)(b) GDPR) and my
                  legitimate interest in answering messages (Art. 6(1)(f)).
                  Giving these details is voluntary, but without them I
                  can&apos;t reply.
                </li>
                <li>
                  Email you send me directly: the same, on the same basis.
                </li>
                <li>
                  Analytics, only if you agree: how the site is used (pages,
                  time, device type, rough location) through Google Analytics 4.
                  Legal basis: your consent (Art. 6(1)(a)), which you can
                  withdraw at any time in the cookie settings.
                </li>
                <li>
                  Server logs: IP address, browser and time of a request, kept
                  by the hosting provider for security and to keep the site
                  running. Legal basis: legitimate interest (Art. 6(1)(f)).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "who-else-sees-it",
          title: "Who else sees it",
          body: (
            <>
              <p>
                I don&apos;t sell your data or share it for advertising. A few
                providers process it on my behalf, under data processing
                agreements:
              </p>
              <ul>
                <li>
                  Vercel Inc. (hosting, server logs and BotID, the spam check on
                  the contact form).
                </li>
                <li>
                  Resend, Inc. (delivery of contact form messages to my inbox).
                </li>
                <li>
                  Google Ireland Ltd. (Google Analytics, only with your
                  consent).
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "services-the-site-loads",
          title: "Services the site loads",
          body: (
            <>
              <p>
                A few services load straight into your browser and so receive
                your IP address and browser details: Adobe Systems Software
                Ireland Ltd. (Adobe Fonts, which serves the site&apos;s
                typefaces) and Spotify AB (the cover images of the footer&apos;s
                &quot;Now playing&quot; load from Spotify&apos;s servers).
                Neither sets cookies through this site. Legal basis: my
                legitimate interest in a site that reads well and shows what
                I&apos;m listening to (Art. 6(1)(f) GDPR).
              </p>
              <p>
                When you send the contact form, Vercel BotID analyses signals
                from your browser and the request to tell people from bots, and
                blocks the bots. Legal basis: my legitimate interest in a form
                free of spam (Art. 6(1)(f) GDPR).
              </p>
            </>
          ),
        },
        {
          id: "transfers-outside-the-eea",
          title: "Transfers outside the EEA",
          body: (
            <p>
              Some of these providers are based in the United States. Transfers
              rely on the EU–US Data Privacy Framework or the European
              Commission&apos;s standard contractual clauses.
            </p>
          ),
        },
        {
          id: "how-long-i-keep-it",
          title: "How long I keep it",
          body: (
            <ul>
              <li>
                Contact messages: up to 3 years after our last exchange, or
                until you ask me to delete them, unless they become part of a
                contract (then as long as tax and accounting law requires).
              </li>
              <li>Analytics data: 14 months, then Google deletes it.</li>
              <li>Server logs: up to 30 days.</li>
            </ul>
          ),
        },
        {
          id: "your-rights",
          title: "Your rights",
          body: (
            <>
              <p>
                You can ask me for access to your data, a copy of it, its
                correction or deletion, to restrict its use, or to move it
                elsewhere. You can object to processing based on legitimate
                interest, and withdraw consent at any time without affecting
                what happened before.
              </p>
              <p>
                If you think I handle your data unlawfully, you can complain to
                the President of the Personal Data Protection Office (UODO), ul.
                Stawki 2, 00-193 Warsaw, Poland.
              </p>
            </>
          ),
        },
        {
          id: "changes",
          title: "Changes",
          body: (
            <p>
              When this policy changes, the new version appears here with a new
              date at the top.
            </p>
          ),
        },
      ]}
    />
  );
}
