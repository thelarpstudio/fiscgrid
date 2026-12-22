"use client";

import { useEffect } from "react";
import { X, Check, Sparkles, ShieldCheck } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ProModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
      >
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          <Sparkles className="h-3.5 w-3.5" />
          FiscGrid Pro
        </div>

        <h3 className="mt-3 text-xl font-bold text-slate-900">
          Unlock All 50+ Calculators & Clean Client Quote PDFs
        </h3>
        <p className="mt-1.5 text-sm text-slate-600">
          One Pro pass unlocks watermark-free PDFs, CSV exports, and saved
          presets across every FiscGrid Fee, Margin, Pricing & Cost tool.
        </p>

        <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
          {[
            "Watermark-free Branded PDF Profit Reports & Client Quotes",
            "Unlimited CSV Exports for Accountants & Inventory Sheets",
            "Save Custom Fee & Material Presets Across All Pillars",
            "100% Ad-Free Workspace Forever",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <a
            href="#checkout-monthly"
            onClick={(e) => {
              e.preventDefault();
              trackEvent("click_pro_plan", { plan: "monthly" });
              alert("Connect your LemonSqueezy / Paddle checkout URL here!");
            }}
            className="flex flex-col items-center justify-center rounded-xl border border-slate-200 p-3 text-center transition hover:border-emerald-500 hover:bg-emerald-50/40"
          >
            <span className="text-xs font-semibold text-slate-500">Monthly</span>
            <span className="mt-0.5 text-lg font-bold text-slate-900">
              $9<span className="text-xs font-normal text-slate-500">/mo</span>
            </span>
          </a>

          <a
            href="#checkout-lifetime"
            onClick={(e) => {
              e.preventDefault();
              trackEvent("click_pro_plan", { plan: "lifetime" });
              alert("Connect your LemonSqueezy / Paddle checkout URL here!");
            }}
            className="relative flex flex-col items-center justify-center rounded-xl border-2 border-emerald-600 bg-emerald-50/50 p-3 text-center transition hover:bg-emerald-50"
          >
            <span className="absolute -top-2.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
              Best Value
            </span>
            <span className="text-xs font-semibold text-emerald-800">
              Lifetime Pass
            </span>
            <span className="mt-0.5 text-lg font-bold text-slate-900">
              $19<span className="text-xs font-normal text-slate-500"> once</span>
            </span>
          </a>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-xs text-slate-400">
          <ShieldCheck className="h-4 w-4 text-emerald-600" />
          1 Pro account covers all FiscGrid pillars
        </div>
      </div>
    </div>
  );
}
