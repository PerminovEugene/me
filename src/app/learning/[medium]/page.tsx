import { Metadata } from "next";
import { notFound } from "next/navigation";
import { metadataBase } from "../../metadata";
import { H1 } from "@/components/main/h1.component";
import LearningLog from "@/components/learning/learning-log.component";
import { learningItems } from "@/components/learning/learning.data";
import {
  learningRoutes,
  mediumBySlug,
} from "@/components/learning/learning.lib";

type Params = { medium: string };

/**
 * One page per medium, generated from the media config: adding a medium to
 * `learning.data.ts` adds its route, its nav row and this page at once.
 */
export const generateStaticParams = (): Params[] =>
  learningRoutes.map((route) => ({ medium: route.slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> => {
  const route = mediumBySlug((await params).medium);

  if (!route) {
    return metadataBase;
  }

  const title = `${route.label} I'm learning from | Evgenii Perminov`;

  return {
    ...metadataBase,
    title,
    description: route.blurb,
    openGraph: {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ...(metadataBase.openGraph as any),
      title,
      description: route.blurb,
      url: `https://www.evgeniiperminov.dev${route.link}`,
    },
    alternates: {
      canonical: `https://www.evgeniiperminov.dev${route.link}`,
    },
  };
};

const LearningMediumPage = async ({
  params,
}: {
  params: Promise<Params>;
}) => {
  const route = mediumBySlug((await params).medium);

  if (!route) {
    notFound();
  }

  const items = learningItems.filter((item) => item.medium === route.medium);

  return (
    <div>
      <H1 text={route.label} />

      <p className="mb-10 max-w-2xl text-[15px] leading-relaxed text-muted">
        {route.blurb}
      </p>

      <div className="w-full max-w-5xl">
        <LearningLog items={items} />
      </div>
    </div>
  );
};

export default LearningMediumPage;
