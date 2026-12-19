import type { Metadata } from "next";
import { notFound } from "next/navigation";

import PortfolioPage from "@/components/PortfolioPage";
import { ROUTE_SECTIONS, isSectionId } from "@/lib/navigation";
import { SECTION_METADATA } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return ROUTE_SECTIONS.map((section) => ({ section }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  if (!isSectionId(section)) {
    return {};
  }

  const meta = SECTION_METADATA[section];
  return {
    title: section === "home" ? { absolute: meta.title } : meta.title,
    description: meta.description,
    alternates: {
      canonical: "/"
    },
    openGraph: {
      title: section === "home" ? meta.title : `${meta.title} | Vineel Dongri`,
      description: meta.description,
      url: section === "home" ? "/" : `/${section}`
    }
  };
}

export default async function SectionPage({
  params
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  if (!isSectionId(section)) {
    notFound();
  }

  return <PortfolioPage initialSection={section} />;
}
