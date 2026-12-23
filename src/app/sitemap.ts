import type { MetadataRoute } from "next";
import { FEE_TOOLS } from "@/data/feeTools";
import { MARGIN_TOOLS } from "@/data/marginTools";
import { PRICING_TOOLS } from "@/data/pricingTools";
import { COST_TOOLS } from "@/data/costTools";
import { AUTO_TOOLS } from "@/data/autoTools";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://fiscgrid.vercel.app";
  const staticRoutes = ["", "/privacy", "/terms"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.5,
  }));

  const feeRoutes = FEE_TOOLS.map((t) => ({
    url: `${baseUrl}/fee/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const marginRoutes = MARGIN_TOOLS.map((t) => ({
    url: `${baseUrl}/margin/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const pricingRoutes = PRICING_TOOLS.map((t) => ({
    url: `${baseUrl}/pricing/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const costRoutes = COST_TOOLS.map((t) => ({
    url: `${baseUrl}/cost/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const autoRoutes = AUTO_TOOLS.map((t) => ({
    url: `${baseUrl}/auto/${t.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  return [
    ...staticRoutes,
    ...feeRoutes,
    ...marginRoutes,
    ...pricingRoutes,
    ...costRoutes,
    ...autoRoutes,
  ];
}
