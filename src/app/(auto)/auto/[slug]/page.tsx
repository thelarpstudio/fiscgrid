import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AUTO_TOOLS } from "@/data/autoTools";
import { AutoClientPage } from "./AutoClientPage";

export function generateStaticParams() {
  return AUTO_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tool = AUTO_TOOLS.find((t) => t.slug === slug);
  if (!tool) return {};
  return {
    title: tool.title,
    description: tool.metaDescription,
    alternates: { canonical: `/auto/${tool.slug}` },
    openGraph: {
      title: tool.title,
      description: tool.metaDescription,
      url: `/auto/${tool.slug}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: tool.title,
      description: tool.metaDescription,
    },
  };
}

export default async function AutoToolPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const tool = AUTO_TOOLS.find((t) => t.slug === slug);
  if (!tool) notFound();

  return <AutoClientPage tool={tool} />;
}
