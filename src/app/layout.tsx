import type { Metadata } from "next";
import { Geist_Mono, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/tokens.css";
import "@/styles/globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SmoothScroll from "@/components/effects/SmoothScroll";
import BurnHover from "@/components/ui/BurnHover";


const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-geist-mono",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://stasher.studio"),
  title: "Stasher Studios ",
  description:
    "Calvin Kamara, UX/UI and product designer in Nairobi, Kenya. Websites, web and mobile apps for companies and agencies.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistMono.variable} ${inter.variable}`}>
      <head>
        {/* The site is already dark; stop Dark Reader from rewriting the
            markup before hydration (which causes React hydration errors). */}
        <meta name="darkreader-lock" />
        <link
          rel="preconnect"
          href="https://use.typekit.net"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://use.typekit.net/omg1nuw.css"
        />
      </head>

      <body>
        <Header />

        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <SmoothScroll />
        <BurnHover />
        <Analytics />
      </body>
    </html>
  );
}