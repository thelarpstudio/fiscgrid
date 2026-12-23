import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | FiscGrid",
  description: "Privacy policy for FiscGrid by PT THE LARP STUDIO.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 text-slate-700">
      <Link href="/" className="text-sm font-semibold text-emerald-600 hover:underline">
        ← Back to FiscGrid
      </Link>
      <h1 className="mt-4 text-3xl font-bold text-slate-900">Privacy Policy</h1>
      <p className="mt-2 text-xs text-slate-400">Last updated: December 21, 2026</p>
      <div className="mt-6 space-y-4 text-sm leading-relaxed">
        <p>
          FiscGrid (operated by <strong>PT THE LARP STUDIO</strong>) runs all fee,
          margin, pricing, and cost calculations locally in your browser.
          We do not sell or store your entered financial figures on external servers.
        </p>
        <p>
          Contact: <a href="mailto:thelarpstudio@gmail.com" className="text-emerald-600 underline">thelarpstudio@gmail.com</a>
        </p>
      </div>
    </main>
  );
}
