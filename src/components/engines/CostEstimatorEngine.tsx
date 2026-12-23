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
import { CostToolConfig } from "@/data/costTools";
import { trackEvent } from "@/lib/analytics";

export function CostEstimatorEngine({
  config,
  onOpenPro,
}: {
  config: CostToolConfig;
  onOpenPro: () => void;
}) {
  const [primaryDim, setPrimaryDim] = useState(config.defaultPrimaryDim);
  const [secondaryDim, setSecondaryDim] = useState(config.defaultSecondaryDim);
  const [extraParam, setExtraParam] = useState(config.defaultExtraParam);
  const [tierIdx, setTierIdx] = useState(1); // Standard tier default
  const [wastePct, setWastePct] = useState(config.defaultWastePct);
  const [prepCost, setPrepCost] = useState(config.defaultPrepCost);
  const [includeLabor, setIncludeLabor] = useState(true);
  const [copied, setCopied] = useState(false);

  const selectedTier = config.tiers[tierIdx] ?? config.tiers[1];

  const result = useMemo(() => {
    const p = Math.max(0, primaryDim);
    const s = Math.max(0, secondaryDim);
    const ex = Math.max(0, extraParam);
    const wasteMult = 1 + Math.max(0, wastePct) / 100;

    let quantityDisplay = "";
    let secondaryMetricLabel = "";
    let secondaryMetricValue = "";
    let materialCost = 0;
    let laborCost = 0;
    let baseUnitsForRate = 0;

    if (config.calcType === "area_sqft") {
      const rawSqFt = p * s;
      const totalSqFt = rawSqFt * wasteMult;
      baseUnitsForRate = totalSqFt;
      materialCost = totalSqFt * selectedTier.materialRate;
      laborCost = includeLabor ? rawSqFt * selectedTier.laborRate : 0;
      quantityDisplay = `${Math.round(totalSqFt).toLocaleString("en-US")} sq ft (incl. ${wastePct}% waste)`;

      if (config.unitCoverage && config.unitCoverageLabel) {
        const unitsNeeded = Math.ceil(totalSqFt / config.unitCoverage);
        secondaryMetricLabel = config.unitCoverageLabel;
        secondaryMetricValue = `${unitsNeeded.toLocaleString("en-US")}`;
      } else {
        secondaryMetricLabel = "Net Floor / Wall Area";
        secondaryMetricValue = `${Math.round(rawSqFt).toLocaleString("en-US")} sq ft`;
      }
    } else if (config.calcType === "concrete_slab") {
      const rawSqFt = p * s;
      const thicknessIn = Math.max(2, ex || 4);
      const cubicYards = ((rawSqFt * (thicknessIn / 12)) / 27) * wasteMult;
      const bags80lb = Math.ceil(cubicYards * 45);
      baseUnitsForRate = rawSqFt;
      materialCost = cubicYards * selectedTier.materialRate;
      laborCost = includeLabor ? rawSqFt * selectedTier.laborRate : 0;
      quantityDisplay = `${cubicYards.toFixed(2)} cubic yards`;
      secondaryMetricLabel = "Equivalent 80-lb Bags";
      secondaryMetricValue = `${bags80lb.toLocaleString("en-US")} bags`;
    } else if (config.calcType === "linear_fence") {
      const linearFt = p;
      const gates = Math.round(s);
      const panels = Math.ceil(linearFt / 8);
      const posts = panels + 1 + gates;
      baseUnitsForRate = Math.max(1, linearFt);
      materialCost =
        linearFt * wasteMult * selectedTier.materialRate + gates * 145;
      laborCost = includeLabor
        ? linearFt * selectedTier.laborRate + gates * 80
        : 0;
      quantityDisplay = `${linearFt} linear ft (${gates} gates)`;
      secondaryMetricLabel = "Posts / 8-ft Panels";
      secondaryMetricValue = `${posts} posts / ${panels} panels`;
    } else if (config.calcType === "fence_post_depth") {
      const heightFt = Math.max(2, p);
      const posts = Math.max(1, Math.round(s));
      const frostIn = ex;
      const holeDepthIn = Math.max(24, Math.round(heightFt * 6 + frostIn));
      const totalPostLenFt = heightFt + holeDepthIn / 12;
      const bagsPerPost = tierIdx === 2 ? 3 : 2;
      const totalBags = Math.ceil(posts * bagsPerPost * wasteMult);
      baseUnitsForRate = posts;
      materialCost =
        posts * selectedTier.materialRate + totalBags * selectedTier.laborRate;
      laborCost = 0; // material-only structural calculator
      quantityDisplay = `${holeDepthIn}" hole depth (${totalPostLenFt.toFixed(1)} ft posts)`;
      secondaryMetricLabel = "50-lb Concrete Bags Needed";
      secondaryMetricValue = `${totalBags} bags`;
    } else if (config.calcType === "painting") {
      const wallSqFt = Math.max(0, 2 * (p + s) * 9 - 40);
      const coats = Math.max(1, Math.round(ex || 2));
      const gallons = Math.ceil((wallSqFt * coats * wasteMult) / 350);
      baseUnitsForRate = Math.max(1, wallSqFt);
      materialCost = gallons * selectedTier.materialRate;
      laborCost = includeLabor
        ? wallSqFt * selectedTier.laborRate * (coats > 1 ? 1 + (coats - 1) * 0.45 : 1)
        : 0;
      quantityDisplay = `${gallons} gallon${gallons === 1 ? "" : "s"} (${coats} coats)`;
      secondaryMetricLabel = "Est. Paintable Wall Area";
      secondaryMetricValue = `${Math.round(wallSqFt).toLocaleString("en-US")} sq ft`;
    } else if (config.calcType === "windows") {
      const stdWin = Math.round(p);
      const bayWin = Math.round(s);
      const equivUnits = stdWin + bayWin * 1.8;
      baseUnitsForRate = Math.max(1, stdWin + bayWin);
      materialCost = equivUnits * selectedTier.materialRate * wasteMult;
      laborCost = includeLabor ? equivUnits * selectedTier.laborRate : 0;
      quantityDisplay = `${stdWin} standard + ${bayWin} oversize`;
      secondaryMetricLabel = "Total Window Units";
      secondaryMetricValue = `${stdWin + bayWin} windows`;
    } else if (config.calcType === "linear_gutter") {
      const linearFt = p;
      const downspouts = Math.round(s);
      const sections = Math.ceil(linearFt / 10);
      baseUnitsForRate = Math.max(1, linearFt);
      materialCost =
        linearFt * wasteMult * selectedTier.materialRate + downspouts * 38;
      laborCost = includeLabor
        ? linearFt * selectedTier.laborRate + downspouts * 45
        : 0;
      quantityDisplay = `${linearFt} linear ft (${downspouts} downspouts)`;
      secondaryMetricLabel = "10-ft Gutter Runs";
      secondaryMetricValue = `${sections} sections / ${downspouts} downspouts`;
    } else if (config.calcType === "solar") {
      const kwSize = Math.max(1, p);
      const panels = Math.max(1, Math.round(s || kwSize * 2.5));
      baseUnitsForRate = kwSize;
      const grossSystemCost =
        kwSize * 1000 * (selectedTier.materialRate + (includeLabor ? selectedTier.laborRate : 0));
      const itcCredit = grossSystemCost * 0.3;
      materialCost = kwSize * 1000 * selectedTier.materialRate;
      laborCost = includeLabor ? kwSize * 1000 * selectedTier.laborRate : 0;
      quantityDisplay = `${kwSize} kW (${panels} panels)`;
      secondaryMetricLabel = "30% Federal Solar Tax Credit";
      secondaryMetricValue = `-$${itcCredit.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
    } else if (config.calcType === "deck_stairs") {
      const totalRiseIn = Math.max(12, p);
      const widthFt = Math.max(3, s);
      const risers = Math.max(2, Math.round(totalRiseIn / 7.5));
      const treads = risers - 1;
      const stringers = Math.max(3, Math.ceil((widthFt * 12) / 16) + 1);
      baseUnitsForRate = risers;
      materialCost =
        (treads * widthFt * selectedTier.materialRate + stringers * 42) *
        wasteMult;
      laborCost = includeLabor ? risers * selectedTier.laborRate : 0;
      quantityDisplay = `${risers} risers (${(totalRiseIn / risers).toFixed(1)}" rise) • ${treads * 10}" run`;
      secondaryMetricLabel = "Treads / Stringers Needed";
      secondaryMetricValue = `${treads} treads / ${stringers} stringers`;
    } else {
      // moving
      const miles = p;
      const bedrooms = Math.max(1, s);
      baseUnitsForRate = bedrooms;
      materialCost = miles * selectedTier.materialRate * wasteMult;
      laborCost = includeLabor ? bedrooms * selectedTier.laborRate : 0;
      quantityDisplay = `${miles} miles • ${bedrooms} BR`;
      secondaryMetricLabel = "Recommended Truck";
      secondaryMetricValue =
        bedrooms <= 1 ? "12–16 ft" : bedrooms <= 3 ? "20–22 ft" : "26 ft";
    }

    const totalEstimate = materialCost + laborCost + Math.max(0, prepCost);
    const costPerUnit =
      baseUnitsForRate > 0 ? totalEstimate / baseUnitsForRate : 0;

    return {
      quantityDisplay,
      secondaryMetricLabel,
      secondaryMetricValue,
      materialCost,
      laborCost,
      totalEstimate,
      costPerUnit,
    };
  }, [
    primaryDim,
    secondaryDim,
    extraParam,
    tierIdx,
    wastePct,
    prepCost,
    includeLabor,
    selectedTier,
    config,
  ]);

  const handleReset = () => {
    setPrimaryDim(config.defaultPrimaryDim);
    setSecondaryDim(config.defaultSecondaryDim);
    setExtraParam(config.defaultExtraParam);
    setTierIdx(1);
    setWastePct(config.defaultWastePct);
    setPrepCost(config.defaultPrepCost);
    setIncludeLabor(true);
  };

  const handleExportCSV = () => {
    trackEvent("export_csv", { tool: config.slug });
    const rows = [
      ["Line Item", "Value"],
      ["Estimator", config.name],
      ["Material Tier", selectedTier.label],
      ["Project Scope / Quantity", result.quantityDisplay],
      [result.secondaryMetricLabel, result.secondaryMetricValue],
      ["Materials Cost", `$${result.materialCost.toFixed(2)}`],
      ["Labor Cost", `$${result.laborCost.toFixed(2)}`],
      ["Prep / Permits / Haul-Away", `$${prepCost.toFixed(2)}`],
      ["Total Project Estimate", `$${result.totalEstimate.toFixed(2)}`],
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
    a.download = `${config.slug}-estimate-fiscgrid.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    trackEvent("export_pdf", { tool: config.slug });
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text(`${config.name.toUpperCase()} — ESTIMATE`, 14, 22);
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Generated via FiscGrid • ${new Date().toLocaleDateString("en-US")}`,
      14,
      30
    );

    let y = 46;
    const lines: [string, string][] = [
      ["Material / Service Tier", selectedTier.label],
      ["Project Scope / Quantity", result.quantityDisplay],
      [result.secondaryMetricLabel, result.secondaryMetricValue],
      ["Materials Cost", `$${result.materialCost.toFixed(2)}`],
      ["Installation / Crew Labor", `$${result.laborCost.toFixed(2)}`],
      ["Prep, Permits & Disposal", `$${prepCost.toFixed(2)}`],
      [
        "TOTAL PROJECT ESTIMATE",
        `$${result.totalEstimate.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}`,
      ],
    ];

    doc.setFontSize(11);
    lines.forEach(([label, val]) => {
      doc.setTextColor(71, 85, 105);
      doc.text(label, 14, y);
      doc.setTextColor(15, 23, 42);
      doc.text(val, 130, y);
      y += 10;
    });

    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text(
      "Generated with FiscGrid Free — Upgrade to Pro for branded client PDFs",
      14,
      285
    );
    doc.save(`${config.slug}-estimate-fiscgrid.pdf`);
  };

  const handleCopy = () => {
    trackEvent("copy_summary", { tool: config.slug });
    const text = `${config.name} (${selectedTier.label}): ${result.quantityDisplay} | ${result.secondaryMetricLabel}: ${result.secondaryMetricValue} | Total Estimate: $${result.totalEstimate.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const showLaborToggle = config.calcType !== "fence_post_depth";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Inputs */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
        {/* Material Tier Selector */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Material / Service Tier
          </label>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {config.tiers.map((t, idx) => (
              <button
                key={t.label}
                onClick={() => setTierIdx(idx)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition cursor-pointer ${
                  tierIdx === idx
                    ? "border-amber-600 bg-amber-50 text-amber-950"
                    : "border-slate-200 text-slate-600 hover:border-slate-300"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dimensions & Cost Inputs */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.primaryDimLabel}
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={primaryDim}
              onChange={(e) => setPrimaryDim(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              {config.secondaryDimLabel}
            </label>
            <input
              type="number"
              min="0"
              step="1"
              value={secondaryDim}
              onChange={(e) => setSecondaryDim(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-amber-500 focus:outline-none"
            />
          </div>

          {config.extraParamLabel && (
            <div>
              <label className="text-xs font-semibold text-slate-700">
                {config.extraParamLabel}
              </label>
              <input
                type="number"
                min="0"
                step="1"
                value={extraParam}
                onChange={(e) => setExtraParam(Number(e.target.value) || 0)}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-slate-700">
              Waste / Contingency Factor (%)
            </label>
            <input
              type="number"
              min="0"
              max="50"
              step="1"
              value={wastePct}
              onChange={(e) => setWastePct(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-slate-700">
              Prep, Permits &amp; Haul-Away ($)
            </label>
            <input
              type="number"
              min="0"
              step="25"
              value={prepCost}
              onChange={(e) => setPrepCost(Number(e.target.value) || 0)}
              className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        {showLaborToggle && (
          <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs font-semibold text-amber-950">
            <input
              type="checkbox"
              checked={includeLabor}
              onChange={(e) => setIncludeLabor(e.target.checked)}
              className="h-4 w-4 rounded border-amber-300 text-amber-600"
            />
            Include Professional Installation / Crew Labor (Uncheck for DIY Material-Only)
          </label>
        )}

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <button
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset defaults
          </button>

          <button
            onClick={() => {
              trackEvent("open_pro_modal", {
                source: "cost_engine_estimate",
                tool: config.slug,
              });
              onOpenPro();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 hover:text-amber-800 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Branded Contractor Proposal PDF (Pro)
          </button>
        </div>
      </div>

      {/* Right: Results */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg lg:col-span-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
            Estimated Project Cost
          </span>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-amber-400">
              ${result.totalEstimate.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Scope: {result.quantityDisplay}
          </div>

          <div className="mt-6 space-y-3 border-t border-slate-800 pt-4 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-400">
                {result.secondaryMetricLabel}
              </span>
              <span className="font-bold text-amber-300">
                {result.secondaryMetricValue}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Materials Cost</span>
              <span className="font-semibold">
                ${result.materialCost.toFixed(2)}
              </span>
            </div>
            {showLaborToggle && (
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {includeLabor ? "Pro Installation / Labor" : "Labor (DIY $0)"}
                </span>
                <span className="font-semibold">
                  ${result.laborCost.toFixed(2)}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-400">Prep, Permits &amp; Haul-Away</span>
              <span className="font-semibold">${prepCost.toFixed(2)}</span>
            </div>
            {config.calcType !== "fence_post_depth" && (
              <div className="flex justify-between border-t border-slate-800 pt-3">
                <span className="text-slate-400">All-In Unit Rate</span>
                <span className="font-bold text-emerald-400">
                  ${result.costPerUnit.toFixed(2)} /{" "}
                  {config.calcType === "linear_fence" ||
                  config.calcType === "linear_gutter"
                    ? "lin ft"
                    : config.calcType === "windows"
                    ? "window"
                    : config.calcType === "moving"
                    ? "bedroom"
                    : config.calcType === "solar"
                    ? "kW"
                    : config.calcType === "deck_stairs"
                    ? "step"
                    : "sq ft"}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Export Actions */}
        <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleExportPDF}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2.5 text-xs font-semibold text-slate-950 transition hover:bg-amber-400 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Client Estimate PDF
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
                <Check className="h-3.5 w-3.5 text-amber-400" />
                Copied Estimate Summary
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Estimate Summary
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
