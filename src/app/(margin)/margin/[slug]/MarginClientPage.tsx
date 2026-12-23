"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Percent, Sparkles } from "lucide-react";
import { MarginToolConfig, MARGIN_TOOLS } from "@/data/marginTools";
import { MarginEngine } from "@/components/engines/MarginEngine";
import { ProModal } from "@/components/ProModal";
import { trackEvent } from "@/lib/analytics";

export function MarginClientPage({ tool }: { tool: MarginToolConfig }) {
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

      {/* Dedicated Pillar Navbar (Indigo/Blue theme for Margin & ROI) */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <Link
              href="/margin/markup-calculator"
              className="flex items-center gap-2 font-bold text-slate-900"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
                <Percent className="h-4 w-4" />
              </span>
              <span>
                Fisc<span className="text-indigo-600">Grid</span>{" "}
                <span className="text-xs font-medium text-slate-400">
                  / Margin &amp; ROI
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
                trackEvent("open_pro_modal", { source: "margin_navbar" });
                setProOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
            >
              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
              Pro
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 pt-8 pb-6 sm:px-6">
          <div className="mb-6 max-w-3xl">
            <span className="inline-flex rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              {tool.badge}
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {tool.h1}
            </h1>
            <p className="mt-2 text-base text-slate-600">{tool.subtitle}</p>
          </div>

          <MarginEngine config={tool} onOpenPro={() => setProOpen(true)} />
        </section>

        <section className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              {tool.name} Quick Reference Table (2026)
            </h2>
            <div className="mt-4 overflow-x-auto">
              {tool.mode === "cpm" ? (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-2 font-semibold">Impressions</th>
                      <th className="py-2 font-semibold">Est. Ad Spend ($12.50 CPM)</th>
                      <th className="py-2 font-semibold">Est. Clicks (1.5% CTR)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {[50000, 100000, 250000, 500000].map((imps) => (
                      <tr key={imps}>
                        <td className="py-2.5 font-semibold">
                          {imps.toLocaleString("en-US")}
                        </td>
                        <td className="py-2.5 font-bold text-indigo-700">
                          ${((imps / 1000) * 12.5).toLocaleString("en-US", { minimumFractionDigits: 2 })}
                        </td>
                        <td className="py-2.5">
                          {Math.round(imps * 0.015).toLocaleString("en-US")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-500">
                      <th className="py-2 font-semibold">Target Gross Margin</th>
                      <th className="py-2 font-semibold">Required Markup %</th>
                      <th className="py-2 font-semibold">
                        Price (on ${tool.defaultCost} Cost)
                      </th>
                      <th className="py-2 font-semibold">Gross Profit</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {[25, 40, 50, 65].map((mPct) => {
                      const price = tool.defaultCost / (1 - mPct / 100);
                      const profit = price - tool.defaultCost;
                      const markup = (profit / tool.defaultCost) * 100;
                      return (
                        <tr key={mPct}>
                          <td className="py-2.5 font-semibold">{mPct}%</td>
                          <td className="py-2.5">{markup.toFixed(1)}%</td>
                          <td className="py-2.5 font-bold text-indigo-700">
                            ${price.toFixed(2)}
                          </td>
                          <td className="py-2.5 text-emerald-700">
                            ${profit.toFixed(2)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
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
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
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
              More Margin, Markup &amp; Marketing ROI Calculators
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {MARGIN_TOOLS.filter((t) => t.slug !== tool.slug).map((other) => (
                <Link
                  key={other.slug}
                  href={`/margin/${other.slug}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-indigo-500 hover:text-indigo-700"
                >
                  {other.name}
                  <ArrowRight className="h-3 w-3" />
                </Link>
              ))}
              <Link
                href="/fee/ebay-fee-calculator"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:border-emerald-500"
              >
                eBay Fee Calculator
                <ArrowRight className="h-3 w-3" />
              </Link>
              <Link
                href="/fee/stripe-fee-calculator"
                className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50/60 px-3 py-1.5 text-xs font-semibold text-emerald-700 hover:border-emerald-500"
              >
                Stripe Fee Calculator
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
