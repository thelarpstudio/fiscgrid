"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Store, Sparkles } from "lucide-react";
import { FeeToolConfig, FEE_TOOLS } from "@/data/feeTools";
import { FeeEngine } from "@/components/engines/FeeEngine";
import { ProModal } from "@/components/ProModal";
import { trackEvent } from "@/lib/analytics";

export function FeeClientPage({ tool }: { tool: FeeToolConfig }) {
  const [proOpen, setProOpen] = useState(false);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: `FiscGrid ${tool.name}`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: tool.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Dedicated Pillar Navbar (feels like an independent Seller Fee app) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/fee/ebay-fee-calculator"
              className="flex items-center gap-2 font-bold text-slate-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                <Store className="h-4 w-4" />
              </span>
              <span>
                Fisc<span className="text-emerald-600">Grid</span>{" "}
                <span className="text-xs font-medium text-slate-400">
                  / Seller Fees
                </span>
              </span>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              All Calculators
            </Link>
            <button
              onClick={() => {
                trackEvent("open_pro_modal", { source: "fee_navbar" });
                setProOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              Pro
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-8 pb-6 sm:px-6">
          <div className="mb-6 max-w-3xl">
            <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              {tool.badge}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {tool.h1}
            </h1>
            <p className="mt-2 text-base text-slate-600">{tool.subtitle}</p>
          </div>

          <FeeEngine config={tool} onOpenPro={() => setProOpen(true)} />
        </section>

        <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              {tool.name} Quick Reference Table (2026)
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Based on {tool.presets[0].label}.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                    <th className="py-2 font-semibold">
                      {tool.platform === "copart"
                        ? "Winning Bid"
                        : tool.supportsReverseMode
                        ? "Target Payout"
                        : "Sale Price"}
                    </th>
                    <th className="py-2 font-semibold">Est. Platform Fees</th>
                    <th className="py-2 font-semibold">
                      {tool.platform === "copart"
                        ? "Out-The-Door (excl. tow)"
                        : tool.supportsReverseMode
                        ? "Invoice Amount"
                        : "Payout Before COGS"}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {(tool.platform === "copart"
                    ? [1500, 3000, 5000, 10000]
                    : [25, 50, 100, 500]
                  ).map((amt) => {
                    const p = tool.presets[0];
                    const rate = p.feePercent / 100;
                    const fee = tool.supportsReverseMode
                      ? (amt + p.fixedFee) / (1 - rate) - amt
                      : amt * rate + p.fixedFee;
                    const netOrTotal =
                      tool.platform === "copart" || tool.supportsReverseMode
                        ? amt + fee
                        : amt - fee;
                    return (
                      <tr key={amt}>
                        <td className="py-2.5 font-semibold">
                          ${amt.toLocaleString("en-US")}
                        </td>
                        <td className="py-2.5 text-amber-700">
                          ${fee.toFixed(2)}
                        </td>
                        <td className="py-2.5 font-bold text-emerald-700">
                          ${netOrTotal.toFixed(2)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              How {tool.name} Works
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-slate-600">
              {tool.highlights.map((h) => (
                <li key={h} className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
          <h2 className="text-xl font-bold text-slate-900">
            Frequently Asked Questions
          </h2>
          <div className="mt-4 space-y-3">
            {tool.faqs.map((faq) => (
              <div
                key={faq.q}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <h3 className="text-base font-bold text-slate-900">{faq.q}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="text-sm font-bold text-slate-900">
              More Seller & Payment Fee Calculators
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {FEE_TOOLS.filter((t) => t.slug !== tool.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/fee/${other.slug}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-emerald-500 hover:text-emerald-700"
                >
                  {other.name}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
              <Link
                href="/margin/markup-calculator"
                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50/60 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:border-indigo-500"
              >
                Markup Calculator
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/margin/shopify-margin-calculator"
                className="inline-flex items-center gap-1 rounded-lg border border-indigo-200 bg-indigo-50/60 px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:border-indigo-500"
              >
                Shopify Margin Calculator
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} FiscGrid — PT THE LARP STUDIO •{" "}
        <Link href="/privacy" className="hover:underline">Privacy</Link> •{" "}
        <Link href="/terms" className="hover:underline">Terms</Link>
      </footer>

      <ProModal open={proOpen} onClose={() => setProOpen(false)} />
    </div>
  );
}
