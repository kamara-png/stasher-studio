import type { Metadata } from "next";
import DocPage from "@/components/pages/DocPage";

const email = "calvinkamarack@gmail.com";

export const metadata: Metadata = {
  title: "Cookie Policy | stasher studio",
  description:
    "This site uses one cookie of its own to remember your choice, and analytics cookies only if you say yes. Here is the full list.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <DocPage
      title="Cookie Policy"
      email={email}
      updated="29.10.2026"
      intro="This site uses one cookie of its own to remember your choice, and analytics cookies only if you say yes. Here is the full list."
      sections={[
        {
          id: "what-cookies-are",
          title: "What cookies are",
          body: (
            <p>
              Cookies are small text files a website stores in your browser.
              Some are needed for the site to work; others, like analytics, are
              optional and need your consent first.
            </p>
          ),
        },
        {
          id: "necessary",
          title: "Necessary",
          body: (
            <>
              <p>
                Always on, because without it the site would ask you about
                cookies on every visit.
              </p>
              <ul>
                <li>
                  consent: remembers whether you accepted or declined
                  analytics. First party, kept for 12 months.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "analytics",
          title: "Analytics (optional)",
          body: (
            <>
              <p>
                Set only after you accept analytics. They help me see which
                pages people read and where the site could be better. I
                don&apos;t use them for advertising.
              </p>
              <ul>
                <li>
                  _ga: Google Analytics 4, tells visits apart. First party, kept
                  for 13 months.
                </li>
                <li>
                  _ga_&lt;ID&gt;: Google Analytics 4, keeps the state of a
                  session. First party, kept for 13 months.
                </li>
              </ul>
            </>
          ),
        },
        {
          id: "other-services",
          title: "Other services",
          body: (
            <p>
              The spam check on the contact form (Vercel BotID) and the
              site&apos;s typefaces (Adobe Fonts) don&apos;t store cookies on
              this site. The cover images in the footer&apos;s &quot;Now
              playing&quot; load from Spotify&apos;s servers; this site&apos;s
              code sets no cookies for them. All three receive your IP address
              and browser details when they load; the privacy policy says more.
            </p>
          ),
        },
        {
          id: "changing-your-mind",
          title: "Changing your mind",
          body: (
            <>
              <p>
                You can change your choice at any time with the button below or
                the &quot;Cookie settings&quot; link in the footer. Declining
                removes the analytics cookies this site has set. You can also
                block or delete cookies in your browser&apos;s settings.
              </p>
              <button type="button">Cookie settings</button>
            </>
          ),
        },
      ]}
    />
  );
}
