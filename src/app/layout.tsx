import "./globals.css";
import type { Metadata } from "next";
import { Newsreader, Instrument_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import Providers from "./providers";
import Header from "./components/site/Header";
import Footer from "./components/site/Footer";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.sharmadhiraj.com.np"),
  title: {
    default: "Dhiraj Sharma",
    template: "%s — Dhiraj Sharma",
  },
  description:
    "I write software, and sometimes songs. Both are about structure and feeling. Notes, links, and things I make by Dhiraj Sharma.",
  keywords: [
    "Dhiraj Sharma",
    "dhiru.dev",
    "blog",
    "personal site",
    "software developer",
    "writer",
    "musician",
    "notes",
    "links",
  ],
  authors: [{ name: "Dhiraj Sharma", url: "https://www.sharmadhiraj.com.np" }],
  creator: "Dhiraj Sharma",
  alternates: {
    types: {
      "application/rss+xml": "/feed.xml",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.sharmadhiraj.com.np",
    siteName: "Dhiraj Sharma",
    title: "Dhiraj Sharma",
    description:
      "I write software, and sometimes songs. Both are about structure and feeling.",
    images: [{ url: "/images/hero.jpg", width: 1600, height: 1200 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dhiraj Sharma",
    description:
      "I write software, and sometimes songs. Both are about structure and feeling.",
    images: ["/images/hero.jpg"],
  },
};

const SITE_URL = "https://www.sharmadhiraj.com.np";

const personLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Dhiraj Sharma",
      url: SITE_URL,
      jobTitle: "Software developer",
      sameAs: [
        "https://github.com/Dhiru772",
        "https://www.youtube.com/@dhiru772",
        "https://www.linkedin.com/in/dhiraj-sharma-504654281/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "dhiru.dev",
      alternateName: "Dhiraj Sharma",
      author: { "@id": `${SITE_URL}/#person` },
    },
  ],
};

// Runs before first paint: no flash of the wrong theme, and no hidden content
// if the bundle never loads.
const bootScript = `
(function () {
  var root = document.documentElement;
  root.classList.add('js');
  var stored = null;
  try { stored = localStorage.getItem('theme'); } catch (e) {}
  var theme = stored === 'day' || stored === 'night'
    ? stored
    : 'night';
  root.setAttribute('data-mode', theme);
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${newsreader.variable} ${instrumentSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <Script id="theme-boot" strategy="beforeInteractive">
          {bootScript}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-bg focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
