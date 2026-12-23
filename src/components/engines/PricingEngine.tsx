"use client";

import { useState, useMemo } from "react";
import { jsPDF } from "jspdf";
import {
  Download,
  FileSpreadsheet,
  Copy,
  Check,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { PricingToolConfig } from "@/data/pricingTools";
import { trackEvent } from "@/lib/analytics";

export function PricingEngine({
  config,
  onOpenPro,
}: {
  config: PricingToolConfig;
  onOpenPro: () => void;
}) {
  const [materialUnits, setMaterialUnits] = useState(
    config.defaults.materialUnits
  );
  const [materialUnitCost, setMaterialUnitCost] = useState(
    config.defaults.materialUnitCost
  );
  const [laborHours, setLaborHours] = useState(config.defaults.laborHours);
  const [laborRate, setLaborRate] = useState(config.defaults.laborRate);
  const [machineHours, setMachineHours] = useState(
    config.defaults.machineHours
  );
  const [machineRate, setMachineRate] = useState(config.defaults.machineRate);
  const [packagingCost, setPackagingCost] = useState(
    config.defaults.packagingCost
  );
  const [fixedOverhead, setFixedOverhead] = useState(
    config.defaults.fixedOverhead
  );
  const [wastePct, setWastePct] = useState(config.defaults.wastePct);
  const [targetMarginPct, setTargetMarginPct] = useState(
    config.defaults.targetMarginPct
  );
  const [batchQty, setBatchQty] = useState(config.defaults.batchQty);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const safeQty = Math.max(1, batchQty);
    const baseMaterial =
      (Math.max(0, materialUnits) / config.materialDivisor) *
      Math.max(0, materialUnitCost);
    const wasteCost = baseMaterial * (Math.max(0, wastePct) / 100);
    const totalMaterial = baseMaterial + wasteCost;

    const totalLabor = Math.max(0, laborHours) * Math.max(0, laborRate);
    const totalMachine = Math.max(0, machineHours) * Math.max(0, machineRate);
    const totalOverhead =
      totalMachine + Math.max(0, fixedOverhead) + Math.max(0, packagingCost);

    const totalBatchCost = totalMaterial + totalLabor + totalOverhead;
    const unitCost = totalBatchCost / safeQty;

    const clampedMargin = Math.min(95, Math.max(0, targetMarginPct));
    const suggestedUnitPrice =
      clampedMargin < 100 ? unitCost / (1 - clampedMargin / 100) : unitCost;
    const suggestedBatchPrice = suggestedUnitPrice * safeQty;

    const wholesaleMargin = Math.max(10, clampedMargin - 15);
    const wholesaleUnitPrice = unitCost / (1 - wholesaleMargin / 100);
    const wholesaleBatchPrice = wholesaleUnitPrice * safeQty;

    const profitPerUnit = suggestedUnitPrice - unitCost;
    const totalBatchProfit = suggestedBatchPrice - totalBatchCost;
    const materialSharePct =
      suggestedBatchPrice > 0
        ? (totalMaterial / suggestedBatchPrice) * 100
        : 0;

    return {
      safeQty,
      baseMaterial,
      wasteCost,
      totalMaterial,
      totalLabor,
      totalOverhead,
      totalBatchCost,
      unitCost,
      suggestedUnitPrice,
      suggestedBatchPrice,
      wholesaleUnitPrice,
      wholesaleBatchPrice,
      wholesaleMargin,
      profitPerUnit,
      totalBatchProfit,
      materialSharePct,
    };
  }, [
    materialUnits,
    materialUnitCost,
    laborHours,
    laborRate,
    machineHours,
    machineRate,
    packagingCost,
    fixedOverhead,
    wastePct,
    targetMarginPct,
    batchQty,
    config.materialDivisor,
  ]);

  const isServingMode = config.mode === "food" || config.mode === "cake";

  const applyPreset = (p: PricingToolConfig["defaults"]) => {
    setMaterialUnits(p.materialUnits);
    setMaterialUnitCost(p.materialUnitCost);
    setLaborHours(p.laborHours);
    setLaborRate(p.laborRate);
    setMachineHours(p.machineHours);
    setMachineRate(p.machineRate);
    setPackagingCost(p.packagingCost);
    setFixedOverhead(p.fixedOverhead);
    setWastePct(p.wastePct);
    setTargetMarginPct(p.targetMarginPct);
    setBatchQty(p.batchQty);
  };

  const handleExportCSV = () => {
    trackEvent("export_csv", { tool: config.slug });
    const rows = [
      ["Line Item", "Amount"],
      ["Tool", config.name],
      ["Material Cost (incl. Waste)", `$${result.totalMaterial.toFixed(2)}`],
      ["Labor Cost", `$${result.totalLabor.toFixed(2)}`],
      ["Machine, Packaging & Overhead", `$${result.totalOverhead.toFixed(2)}`],
      ["Total Production Cost", `$${result.totalBatchCost.toFixed(2)}`],
      [`Cost per ${config.unitLabel}`, `$${result.unitCost.toFixed(2)}`],
      ["Target Profit Margin", `${targetMarginPct.toFixed(1)}%`],
      [
        isServingMode ? "Suggested Total Cake/Batch Quote" : "Suggested Batch Retail Quote",
        `$${result.suggestedBatchPrice.toFixed(2)}`,
      ],
      [
        `Suggested Price per ${config.unitLabel}`,
        `$${result.suggestedUnitPrice.toFixed(2)}`,
      ],
      [
        `Wholesale / Bulk Quote (${result.wholesaleMargin.toFixed(0)}% Margin)`,
        `$${result.wholesaleBatchPrice.toFixed(2)}`,
      ],
      ["Total Estimated Profit", `$${result.totalBatchProfit.toFixed(2)}`],
    ];
    const csv = rows
      .map((r) =>
        r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${config.slug}-quote-fiscgrid.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    trackEvent("export_pdf", { tool: config.slug });
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text(`${config.name.toUpperCase()} — CLIENT QUOTE`, 14, 22);
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Generated via FiscGrid • ${new Date().toLocaleDateString("en-US")}`,
      14,
      30
    );

    let y = 46;
    const lines: [string, string][] = [
      ["Materials + Waste Buffer", `$${result.totalMaterial.toFixed(2)}`],
      ["Labor Cost", `$${result.totalLabor.toFixed(2)}`],
      ["Machine, Packaging & Overhead", `$${result.totalOverhead.toFixed(2)}`],
      ["Total Production Cost", `$${result.totalBatchCost.toFixed(2)}`],
      [`Quantity (${config.unitLabel}s)`, `${result.safeQty}`],
      [`Cost per ${config.unitLabel}`, `$${result.unitCost.toFixed(2)}`],
      ["Target Gross Margin", `${targetMarginPct.toFixed(1)}%`],
      [
        "Suggested Client Quote (Total)",
        `$${result.suggestedBatchPrice.toFixed(2)}`,
      ],
      [
        `Price per ${config.unitLabel}`,
        `$${result.suggestedUnitPrice.toFixed(2)}`,
      ],
      [
        `Wholesale / Bulk Tier (${result.wholesaleMargin.toFixed(0)}% Margin)`,
        `$${result.wholesaleBatchPrice.toFixed(2)}`,
      ],
    ];

    doc.setFontSize(11);
    lines.forEach(([label, val]) => {
      doc.setTextColor(71, 85, 105);
      doc.text(label, 14, y);
      doc.setTextColor(15, 23, 42);
      doc.text(val, 140, y);
      y += 9;
    });

    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      "Generated with FiscGrid Free — Upgrade to Pro for branded client PDFs",
      14,
      285
    );
    doc.save(`${config.slug}-quote-fiscgrid.pdf`);
  };

  const handleCopy = () => {
    trackEvent("copy_summary", { tool: config.slug });
    const text = `${config.name}: Cost $${result.totalBatchCost.toFixed(2)} (${result.safeQty} ${config.unitLabel}s) → Quote $${result.suggestedBatchPrice.toFixed(2)} ($${result.suggestedUnitPrice.toFixed(2)}/${config.unitLabel}) | Margin ${targetMarginPct.toFixed(1)}% | Profit $${result.totalBatchProfit.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Inputs */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
        {/* Presets */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Quick Maker Presets
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {config.presets.map((p) => {
              const active =
                materialUnits === p.materialUnits &&
                materialUnitCost === p.materialUnitCost &&
                laborHours === p.laborHours &&
                batchQty === p.batchQty &&
                targetMarginPct === p.targetMarginPct;
              return (
                <button
                  key={p.label}
                  onClick={() => applyPreset(p)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-violet-600 bg-violet-50 text-violet-800"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.materialUnitsLabel}
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={materialUnits}
              onChange={(e) => setMaterialUnits(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.materialUnitCostLabel}
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={materialUnitCost}
              onChange={(e) =>
                setMaterialUnitCost(Number(e.target.value) || 0)
              }
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.laborLabel}
            </label>
            <input
              type="number"
              min="0"
              step="0.25"
              value={laborHours}
              onChange={(e) => setLaborHours(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              Hourly Labor Rate ($ / hr)
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={laborRate}
              onChange={(e) => setLaborRate(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.machineLabel}
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={machineHours}
              onChange={(e) => setMachineHours(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.machineRateLabel}
            </label>
            <input
              type="number"
              min="0"
              step="0.1"
              value={machineRate}
              onChange={(e) => setMachineRate(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.packagingLabel}
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={packagingCost}
              onChange={(e) => setPackagingCost(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.overheadLabel}
            </label>
            <input
              type="number"
              min="0"
              step="0.5"
              value={fixedOverhead}
              onChange={(e) => setFixedOverhead(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              Waste / Failure Buffer (%)
            </label>
            <input
              type="number"
              min="0"
              max="100"
              step="1"
              value={wastePct}
              onChange={(e) => setWastePct(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-violet-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.batchQtyLabel}
            </label>
            <input
              type="number"
              min="1"
              step="1"
              value={batchQty}
              onChange={(e) =>
                setBatchQty(Math.max(1, Number(e.target.value) || 1))
              }
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-violet-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Target Margin Slider */}
        <div className="rounded-xl border border-violet-200 bg-violet-50/60 p-4">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-violet-950">
              Target Profit Margin (%)
            </label>
            <span className="text-sm font-extrabold text-violet-700">
              {targetMarginPct}%
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="85"
            step="1"
            value={targetMarginPct}
            onChange={(e) => setTargetMarginPct(Number(e.target.value))}
            className="mt-2 w-full accent-violet-600 cursor-pointer"
          />
          <div className="mt-1 flex justify-between text-[11px] text-violet-700/80">
            <span>10% (Volume)</span>
            <span>50% (Standard)</span>
            <span>85% (Luxury)</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <button
            onClick={() => applyPreset(config.defaults)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset defaults
          </button>

          <button
            onClick={() => {
              trackEvent("open_pro_modal", {
                source: "pricing_engine_quote",
                tool: config.slug,
              });
              onOpenPro();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-600 hover:text-violet-700 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Branded Client Quote PDF (Pro)
          </button>
        </div>
      </div>

      {/* Right: Results */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg lg:col-span-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-violet-400">
            Suggested Client Quote
          </span>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-violet-400">
              $
              {isServingMode
                ? result.suggestedBatchPrice.toFixed(2)
                : result.suggestedUnitPrice.toFixed(2)}
            </span>
            <span className="text-xs font-semibold text-slate-400">
              {isServingMode
                ? `Total (${result.safeQty} ${config.unitLabel}s)`
                : `per ${config.unitLabel}`}
            </span>
          </div>

          <div className="mt-1 text-xs text-slate-400">
            {isServingMode
              ? `$${result.suggestedUnitPrice.toFixed(2)} per ${config.unitLabel} • `
              : result.safeQty > 1
              ? `Batch Total: $${result.suggestedBatchPrice.toFixed(2)} • `
              : ""}
            Total Profit: ${result.totalBatchProfit.toFixed(2)}
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">
                Materials + {wastePct}% Waste
              </span>
              <span className="font-semibold">
                ${result.totalMaterial.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Labor Cost</span>
              <span className="font-semibold">
                ${result.totalLabor.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">
                Machine, Packaging &amp; Overhead
              </span>
              <span className="font-semibold">
                ${result.totalOverhead.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-800 pt-3">
              <span className="text-slate-400">Total Production Cost</span>
              <span className="font-bold text-amber-300">
                ${result.totalBatchCost.toFixed(2)} ($
                {result.unitCost.toFixed(2)}/{config.unitLabel})
              </span>
            </div>

            {config.mode === "food" && (
              <div className="flex justify-between">
                <span className="text-slate-400">Ingredient Food Cost %</span>
                <span
                  className={`font-bold ${
                    result.materialSharePct <= 35
                      ? "text-emerald-400"
                      : "text-amber-300"
                  }`}
                >
                  {result.materialSharePct.toFixed(1)}%
                </span>
              </div>
            )}

            <div className="flex justify-between">
              <span className="text-slate-400">
                Wholesale / Bulk ({result.wholesaleMargin.toFixed(0)}% Margin)
              </span>
              <span className="font-semibold text-violet-300">
                $
                {isServingMode
                  ? result.wholesaleBatchPrice.toFixed(2)
                  : result.wholesaleUnitPrice.toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between border-t border-slate-800 pt-3">
              <span className="text-slate-400">Net Profit (at Target)</span>
              <span className="font-bold text-emerald-400">
                ${result.totalBatchProfit.toFixed(2)} ({targetMarginPct}%)
              </span>
            </div>
          </div>
        </div>

        {/* Export Actions */}
        <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleExportPDF}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-violet-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-500 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Client Quote PDF
            </button>
            <button
              onClick={handleExportCSV}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-slate-800 px-3 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-slate-700 cursor-pointer"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              Export CSV
            </button>
          </div>
          <button
            onClick={handleCopy}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl border border-slate-700 px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-violet-400" />
                Copied Quote Summary
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Quote Summary
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
