"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
  Search,
  ArrowRight,
  Store,
  Percent,
  Hammer,
  TrendingUp,
  Truck,
  Sparkles,
  Calculator,
} from "lucide-react";
import { FEE_TOOLS } from "@/data/feeTools";
import { MARGIN_TOOLS } from "@/data/marginTools";
import { PRICING_TOOLS } from "@/data/pricingTools";
import { COST_TOOLS } from "@/data/costTools";
import { AUTO_TOOLS } from "@/data/autoTools";
import { ProModal } from "@/components/ProModal";
import { trackEvent } from "@/lib/analytics";

export default function HubPage() {
  const [query, setQuery] = useState("");
  const [proOpen, setProOpen] = useState(false);

  const filteredFeeTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return FEE_TOOLS;
    return FEE_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredMarginTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MARGIN_TOOLS;
    return MARGIN_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredPricingTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRICING_TOOLS;
    return PRICING_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredCostTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return COST_TOOLS;
    return COST_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const filteredAutoTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return AUTO_TOOLS;
    return AUTO_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.subtitle.toLowerCase().includes(q)
    );
  }, [query]);

  const hubJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FiscGrid",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://fiscgrid.com",
    publisher: {
      "@type": "Organization",
      name: "PT THE LARP STUDIO",
      email: "thelarpstudio@gmail.com",
    },
  };

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(hubJsonLd) }}
      />
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-emerald-400 shadow-sm">
              <Calculator className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              Fisc<span className="text-emerald-600">Grid</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <Link href="/fee/ebay-fee-calculator" className="hover:text-emerald-600">
              Seller Fees
            </Link>
            <Link href="/margin/markup-calculator" className="hover:text-indigo-600">
              Margin &amp; Markup
            </Link>
            <Link href="/pricing/3d-print-cost-calculator" className="hover:text-violet-600">
              Maker Pricing
            </Link>
            <Link href="/cost/fence-cost-calculator" className="hover:text-amber-600">
              Project Cost
            </Link>
            <Link href="/auto/gas-cost-trip-calculator" className="hover:text-sky-600">
              Auto &amp; DMV
            </Link>
          </nav>

          <button
            onClick={() => {
              trackEvent("open_pro_modal", { source: "hub_navbar" });
              setProOpen(true);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-slate-800 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
            FiscGrid Pro
          </button>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-6xl px-4 pt-12 pb-8 sm:px-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              2026 Business, Seller & Contractor Suite
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Every Fee, Margin & Project Cost Calculator in One Place.
            </h1>
            <p className="mt-3 text-base text-slate-600">
              Stop guessing profits or using ad-cluttered 2000s calculators.
              Calculate exact marketplace fees, reverse payouts, margins, and
              export client-ready PDF/CSV reports instantly.
            </p>

            <div className="relative mt-6 max-w-xl">
              <Search className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search 50 calculators (e.g. eBay, PayPal, Etsy, Roof, Deck, Solar, Texas DMV)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm shadow-sm focus:border-emerald-500 focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Empty Search State */}
        {filteredFeeTools.length === 0 &&
          filteredMarginTools.length === 0 &&
          filteredPricingTools.length === 0 &&
          filteredCostTools.length === 0 &&
          filteredAutoTools.length === 0 && (
          <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
            <div className="rounded-2xl border border-dashed border-slate-200 bg-white p-8 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No calculators matched &ldquo;{query}&rdquo;.
              </p>
              <button
                onClick={() => setQuery("")}
                className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Clear search
              </button>
            </div>
          </section>
        )}

        {/* Pillar 1: Live Now */}
        {filteredFeeTools.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="flex items-center gap-2">
              <Store className="h-5 w-5 text-emerald-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Pillar 1: Marketplace &amp; Payment Fee Calculators
              </h2>
              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
                LIVE
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredFeeTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/fee/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-emerald-500 hover:shadow-md"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                      {tool.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-emerald-700">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {tool.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    Open Calculator
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Pillar 2: Live Now */}
        {filteredMarginTools.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="flex items-center gap-2">
              <Percent className="h-5 w-5 text-indigo-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Pillar 2: Margin, Markup &amp; Marketing ROI
              </h2>
              <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800">
                LIVE
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredMarginTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/margin/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-indigo-500 hover:shadow-md"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-700">
                      {tool.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-indigo-700">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {tool.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-indigo-600">
                    Open Calculator
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Pillar 3: Live Now */}
        {filteredPricingTools.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-violet-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Pillar 3: Custom Product &amp; Maker Pricing
              </h2>
              <span className="rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold text-violet-800">
                LIVE
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPricingTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/pricing/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-violet-500 hover:shadow-md"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-violet-700">
                      {tool.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-violet-700">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {tool.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-violet-600">
                    Open Calculator
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Pillar 4: Live Now */}
        {filteredCostTools.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="flex items-center gap-2">
              <Hammer className="h-5 w-5 text-amber-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Pillar 4: Contractor &amp; Home Project Cost Estimators
              </h2>
              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                LIVE
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredCostTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/cost/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-amber-500 hover:shadow-md"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                      {tool.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-amber-700">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {tool.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-amber-600">
                    Open Calculator
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Pillar 5: Live Now */}
        {filteredAutoTools.length > 0 && (
          <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
            <div className="flex items-center gap-2">
              <Truck className="h-5 w-5 text-sky-600" />
              <h2 className="text-xl font-bold text-slate-900">
                Pillar 5: Auto, Trip &amp; DMV Fees
              </h2>
              <span className="rounded-full bg-sky-100 px-2.5 py-0.5 text-[11px] font-bold text-sky-800">
                LIVE
              </span>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAutoTools.map((tool) => (
                <Link
                  key={tool.slug}
                  href={`/auto/${tool.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-sky-500 hover:shadow-md"
                >
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                      {tool.badge}
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900 group-hover:text-sky-700">
                      {tool.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {tool.subtitle}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-sky-600">
                    Open Calculator
                    <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} FiscGrid — Operated by PT THE LARP STUDIO •{" "}
        <Link href="/privacy" className="hover:underline">Privacy</Link> •{" "}
        <Link href="/terms" className="hover:underline">Terms</Link>
      </footer>

      <ProModal open={proOpen} onClose={() => setProOpen(false)} />
    </div>
  );
}
