import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CoachingWebsite from "@/components/CoachingWebsite";
import { institutes, instituteSlugs, type InstituteSlug } from "@/data/institutes";

type DemoPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return instituteSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: DemoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const institute = institutes[slug as InstituteSlug];

  if (!institute) {
    return {
      title: "Demo Not Found",
    };
  }

  return {
    title: `${institute.name} | ${institute.niche} in Sambalpur`,
    description: `${institute.name} offers ${institute.niche} in ${institute.area}, Sambalpur with regular tests, doubt support, course guidance and admission enquiry.`,
  };
}

export default async function DemoPage({ params }: DemoPageProps) {
  const { slug } = await params;
  const institute = institutes[slug as InstituteSlug];

  if (!institute) {
    notFound();
  }

  return <CoachingWebsite institute={institute} />;
}
