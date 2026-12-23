import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | FiscGrid",
  description: "Terms of service for FiscGrid by PT THE LARP STUDIO.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-700">
      <Link href="/" className="text-sm font-semibold text-emerald-600 hover:underline">
        ← Back to FiscGrid
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Terms of Service</h1>
      <p className="mt-2 text-xs text-slate-400">Last updated: December 21, 2026</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed">
        <p>
          FiscGrid (operated by <strong>PT THE LARP STUDIO</strong>) provides marketplace
          fee, profit margin, and project cost calculators for planning and estimation
          purposes only. Marketplace fee schedules and tax rates may vary by account tier
          and region; always verify final fees directly with your platform or CPA.
        </p>
      </div>
    </main>
  );
}
