import { Metadata } from "next";

export const metadataBase: Metadata = {
  title: "Evgenii Perminov | Principal Software Engineer & Tech Enthusiast",
  description:
    "Software engineer specializing in AI/ML engineering — RAG pipelines, embeddings and vector search — on top of TypeScript, Node.js and React. Visit my portfolio, read articles on tech topics, or contact me for collaboration opportunities.",
  keywords: [
    "Evgenii Perminov",
    "Software Engineer",
    "Web Development",
    "AI Engineer",
    "Machine Learning",
    "RAG",
    "Embeddings",
    "Vector Search",
    "LLM",
    "Tech Enthusiast",
    "Hire Principal Software Engineer",
    "Node.js",
    "React.js",
    "TypeScript",
    "Full Stack Developer",
    "Remote Developer",
  ],
  openGraph: {
    title: "Evgenii Perminov | Principal Software Engineer",
    description:
      "Software engineer specializing in AI/ML engineering — RAG pipelines, embeddings and vector search — on top of TypeScript, Node.js and React. Visit for portfolio, articles, and contact information.",
    url: "https://www.evgeniiperminov.dev", // Replace with your actual URL once available
    siteName: "Evgenii Perminov",
    images: [
      {
        url: "/files/design/me.jpg", // Using your profile image from homepage
        width: 800,
        height: 800,
        alt: "Evgenii Perminov - Software Engineer",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Evgenii Perminov | Principal Software Engineer",
    description:
      "Software engineer specializing in AI/ML engineering — RAG pipelines, embeddings and vector search — on top of TypeScript, Node.js and React.",
    images: ["/files/design/me.jpg"],
  },
  authors: [
    { name: "Evgenii Perminov", url: "https://www.evgeniiperminov.dev" },
  ],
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
