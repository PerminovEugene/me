import { Metadata } from "next";
import { metadataBase } from "../metadata";
import { H1 } from "@/components/main/h1.component";
import LearningLog from "@/components/learning/learning-log.component";
import { learningItems, tracks } from "@/components/learning/learning.data";

export const metadata: Metadata = {
  ...metadataBase,
  title: "Learning | Evgenii Perminov",
  description:
    "What Evgenii Perminov is working through right now and what he has finished — books, courses, articles and videos, with the skills they serve.",
  keywords: [
    ...(metadataBase.keywords as string[]),
    "learning log",
    "books",
    "courses",
    "continuous learning",
  ],
  openGraph: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    ...(metadataBase.openGraph as any),
    title: "Learning | Evgenii Perminov",
    description:
      "What I'm working through right now and what I've finished — books, courses, articles and videos.",
    url: "https://www.evgeniiperminov.dev/learning",
  },
  alternates: {
    canonical: "https://www.evgeniiperminov.dev/learning",
  },
};

const LearningPage = () => (
  <div>
    <H1 text="Learning" />

    <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-muted">
      What I&apos;m working through, and what I finished. Some of it serves a
      skill I&apos;m after — those are the tracks below. The rest I read because
      I wanted to.
    </p>

    <div className="w-full max-w-5xl">
      <LearningLog items={learningItems} tracks={tracks} />
    </div>
  </div>
);

export default LearningPage;
