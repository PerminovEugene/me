import type { Metadata } from "next";
import { JetBrains_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import Header from "../components/header/header.component";
import StatusBar from "@/components/status-bar/status-bar.component";
import Main from "@/components/lib/main.component";
import { SpeedInsights } from "@vercel/speed-insights/next";
import CookieConsentBanner from "@/components/ga/cookie-consent-banner";
import GAComponent from "@/components/ga/ga.component";
import Script from "next/script";

// Chrome — nav, pane titles, labels, code. A dev-tools face, not the
// framework default.
const jbMono = JetBrains_Mono({
  variable: "--font-jb-mono",
  subsets: ["latin"],
  display: "swap",
});

// Prose — long-form article and CV text, where mono would tire the eye.
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Evgenii Perminov | Principal Software Engineer",
  description:
    "Personal website of Evgenii Perminov, a full-stack developer with expertise in TS, Node.js and React. Currently diving into AI and ML — RAG, embeddings and vector search. Sharing insights on programming, technology, and web development.",
  keywords: [
    "Evgenii Perminov",
    "full-stack developer",
    "JavaScript",
    "TypeScript",
    "AI engineer",
    "machine learning",
    "RAG",
    "embeddings",
    "vector search",
    "LLM",
    "Next.js",
    "software engineer",
    "web development",
  ],
  authors: [
    { name: "Evgenii Perminov", url: "https://www.evgeniiperminov.dev" },
  ],
  openGraph: {
    title: "Evgenii Perminov | Principal Software Engineer",
    description:
      "Explore my personal website featuring projects, blog posts, and insights on AI/ML engineering, RAG pipelines, and web development.",
    url: "https://www.evgeniiperminov.dev",
    siteName: "Evgenii Perminov",
    images: [
      {
        url: "/files/design/me.jpg",
        width: 800,
        height: 800,
        alt: "Evgenii Perminov - Software Engineer",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evgenii Perminov | Full-Stack Developer & Tech Enthusiast",
    description:
      "Check out my personal website for insights on AI/ML engineering, RAG pipelines and TypeScript development.",
    images: ["/files/design/me.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.evgeniiperminov.dev",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
        />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0b0f14" />
        <Script id="person-schema" type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            name: "Evgenii Perminov",
            url: "https://www.evgeniiperminov.dev",
            jobTitle: "Principal Software Engineer",
            knowsAbout: [
              "Full Stack Development",
              "TypeScript",
              "Node.js",
              "React",
              "Artificial Intelligence",
              "Machine Learning",
              "Retrieval-Augmented Generation",
              "Embeddings",
              "Vector Search",
            ],
            sameAs: [
              "https://github.com/PerminovEugene",
              "https://linkedin.com/in/Eugene-Perminov",
            ],
          })}
        </Script>
      </head>
      <body
        className={`${jbMono.variable} ${plexSans.variable} antialiased min-h-screen flex flex-col`}
      >
        <Header />
        <Main>{children}</Main>
        <StatusBar />
        <CookieConsentBanner />
        <SpeedInsights />
        <GAComponent />
      </body>
    </html>
  );
}
