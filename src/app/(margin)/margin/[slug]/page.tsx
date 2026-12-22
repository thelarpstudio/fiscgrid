import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MARGIN_TOOLS } from "@/data/marginTools";
import { MarginClientPage } from "./MarginClientPage";

export function generateStaticParams() {
  return MARGIN_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = MARGIN_TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.metaDescription,
    alternates: { canonical: `/margin/${tool.slug}` },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: `/margin/${tool.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.metaDescription,
    },
  };
}

export default async function MarginToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = MARGIN_TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();

  return <MarginClientPage tool={tool} />;
}
