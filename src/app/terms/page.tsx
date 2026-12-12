import type { Metadata } from "next";
import DocPage from "@/components/pages/DocPage";

const email = "calvinkamarack@gmail.com";

export const metadata: Metadata = {
  title: "Terms of Use | stasher studio",
  description:
    "The rules for using this website and its contact form. Short, because the site is short: you read, and if you like, you write to me.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <DocPage
      title="Terms of Use"
      email={email}
      updated="30.10.2026"
      intro="The rules for using this website and its contact form. Short, because the site is short: you read, and if you like, you write to me."
      sections={[
        {
          id: "the-provider",
          title: "The provider",
          body: (
            <p>
              This website and its electronic services are provided by Calvin
              Kamara, running the sole proprietorship Calvin Kamara (stasher
              studio), Nairobi, Kenya, tax ID (NIP) 7812048851, REGON 524808073,
              email <a href={`mailto:${email}`}>{email}</a>.
            </p>
          ),
        },
        {
          id: "the-services",
          title: "The services",
          body: (
            <>
              <p>
                Free of charge, the site lets you read its content (projects and
                notes) and send a message through the contact form. Sending a
                message does not create any contract; it starts a conversation.
              </p>
              <p>
                The form service begins when you send a message and ends once it
                is answered. Browsing ends when you leave the page. You can stop
                using either at any time.
              </p>
            </>
          ),
        },
        {
          id: "what-you-need",
          title: "What you need",
          body: (
            <ul>
              <li>
                A device with internet access and an up-to-date browser with
                JavaScript enabled (the form&apos;s spam check needs it).
              </li>
              <li>An email address, if you want an answer.</li>
            </ul>
          ),
        },
        {
          id: "risks",
          title: "Risks",
          body: (
            <p>
              Using the internet carries general risks, such as malware,
              phishing or unauthorised access to your device or data. To limit
              them, the site is served over an encrypted connection (HTTPS) and
              the contact form uses a spam check. Keep your browser up to date
              and be careful with links and attachments from people you
              don&apos;t know.
            </p>
          ),
        },
        {
          id: "fair-use",
          title: "Fair use",
          body: (
            <p>
              Please don&apos;t send unlawful or offensive content, spam, or
              anything meant to disrupt the site. Messages like that will be
              deleted without a reply.
            </p>
          ),
        },
        {
          id: "content-and-rights",
          title: "Content and rights",
          body: (
            <p>
              The site&apos;s texts, designs and images are protected by
              copyright. They belong to me or to the clients and authors
              credited with them. You may share links to them; please ask before
              reusing anything else.
            </p>
          ),
        },
        {
          id: "complaints",
          title: "Complaints",
          body: (
            <p>
              If something on the site doesn&apos;t work as it should, write to{" "}
              <a href={`mailto:${email}`}>{email}</a> with a short description.
              I reply within 14 days.
            </p>
          ),
        },
        {
          id: "final-provisions",
          title: "Final provisions",
          body: (
            <p>
              Polish law applies. If you are a consumer, you keep the
              protection the mandatory laws of your country of residence give
              you. These terms may change with the site; the current version is
              always here, with its date at the top. Your personal data is
              covered by the privacy policy.
            </p>
          ),
        },
      ]}
    />
  );
}
