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
import { AutoToolConfig } from "@/data/autoTools";
import { trackEvent } from "@/lib/analytics";

export function AutoEngine({
  config,
  onOpenPro,
}: {
  config: AutoToolConfig;
  onOpenPro: () => void;
}) {
  const isGas = config.mode === "gas";
  const isCaDmv = config.mode === "ca_dmv";

  // Shared numeric state mapped by mode
  const [primaryValue, setPrimaryValue] = useState(config.defaults.primaryValue);
  const [secondaryValue, setSecondaryValue] = useState(
    config.defaults.secondaryValue
  );
  const [thirdValue, setThirdValue] = useState(config.defaults.thirdValue);
  const [extraRate, setExtraRate] = useState(config.defaults.extraRate ?? 0);

  // Mode-specific toggles
  const [roundTrip, setRoundTrip] = useState(false);
  const [passengers, setPassengers] = useState(1);
  const [isPurchase, setIsPurchase] = useState(true);
  const [isEv, setIsEv] = useState(false);
  const [titleFee, setTitleFee] = useState(
    config.defaultTitleFee ?? (isCaDmv ? 15 : 33)
  );
  const [copied, setCopied] = useState(false);

  const gasResult = useMemo(() => {
    const miles = Math.max(0, primaryValue) * (roundTrip ? 2 : 1);
    const mpg = Math.max(1, secondaryValue);
    const pricePerGal = Math.max(0, thirdValue);
    const tolls = Math.max(0, extraRate);
    const split = Math.max(1, Math.round(passengers));

    const gallonsNeeded = miles / mpg;
    const fuelCost = gallonsNeeded * pricePerGal;
    const totalTripCost = fuelCost + tolls;
    const costPerMile = miles > 0 ? totalTripCost / miles : 0;
    const costPerPerson = totalTripCost / split;

    return {
      miles,
      gallonsNeeded,
      fuelCost,
      tolls,
      totalTripCost,
      costPerMile,
      costPerPerson,
      split,
    };
  }, [primaryValue, secondaryValue, thirdValue, extraRate, roundTrip, passengers]);

  const dmvResult = useMemo(() => {
    const value = Math.max(0, primaryValue);
    const taxRatePct = Math.max(0, secondaryValue);
    const baseReg = Math.max(0, thirdValue);
    const vlfPct = Math.max(0, extraRate);

    // CA TIF (Transportation Improvement Fee) brackets
    const caTif = !isCaDmv
      ? 0
      : value < 5000
      ? 28
      : value < 25000
      ? 57
      : value < 35000
      ? 114
      : value < 60000
      ? 143
      : 199;

    const vlfOrAdValorem = value * (vlfPct / 100);
    const evFee = isCaDmv && isEv ? 118 : 0;
    const salesTax = isPurchase ? value * (taxRatePct / 100) : 0;
    const appliedTitleFee = isPurchase ? Math.max(0, titleFee) : 0;
    const annualRenewalTotal = baseReg + caTif + vlfOrAdValorem + evFee;
    const totalDmvCost = annualRenewalTotal + salesTax + appliedTitleFee;

    return {
      value,
      baseReg,
      caTif,
      vlfOrAdValorem,
      evFee,
      salesTax,
      appliedTitleFee,
      annualRenewalTotal,
      totalDmvCost,
    };
  }, [
    primaryValue,
    secondaryValue,
    thirdValue,
    extraRate,
    isCaDmv,
    isPurchase,
    isEv,
    titleFee,
  ]);

  const handleReset = () => {
    setPrimaryValue(config.defaults.primaryValue);
    setSecondaryValue(config.defaults.secondaryValue);
    setThirdValue(config.defaults.thirdValue);
    setExtraRate(config.defaults.extraRate ?? 0);
    setRoundTrip(false);
    setPassengers(1);
    setIsPurchase(true);
    setIsEv(false);
    setTitleFee(config.defaultTitleFee ?? (isCaDmv ? 15 : 33));
  };

  const handleExportCSV = () => {
    trackEvent("export_csv", { tool: config.slug });
    const rows: string[][] = isGas
      ? [
          ["Metric", "Value"],
          ["Tool", config.name],
          ["Total Distance", `${gasResult.miles} miles`],
          ["Vehicle Efficiency", `${secondaryValue} MPG`],
          ["Gallons Needed", `${gasResult.gallonsNeeded.toFixed(2)} gal`],
          ["Fuel Cost", `$${gasResult.fuelCost.toFixed(2)}`],
          ["Tolls & Parking", `$${gasResult.tolls.toFixed(2)}`],
          ["Total Trip Cost", `$${gasResult.totalTripCost.toFixed(2)}`],
          ["Cost per Passenger", `$${gasResult.costPerPerson.toFixed(2)}`],
        ]
      : [
          ["Fee Component", "Amount"],
          ["Tool", config.name],
          ["Transaction Type", isPurchase ? "Purchase / Title Transfer" : "Annual Renewal"],
          ["Vehicle Value", `$${dmvResult.value.toFixed(2)}`],
          ["Base Registration / Plate", `$${dmvResult.baseReg.toFixed(2)}`],
          ...(isCaDmv ? [["CA Transportation Improvement Fee", `$${dmvResult.caTif.toFixed(2)}`]] : []),
          [isCaDmv ? "Vehicle License Fee (0.65% VLF)" : "State Ownership / Ad-Valorem Tax", `$${dmvResult.vlfOrAdValorem.toFixed(2)}`],
          ...(dmvResult.evFee > 0 ? [["EV Road Improvement Fee", `$${dmvResult.evFee.toFixed(2)}`]] : []),
          ["Title / Transfer Fee", `$${dmvResult.appliedTitleFee.toFixed(2)}`],
          ["Sales / Use Tax", `$${dmvResult.salesTax.toFixed(2)}`],
          ["Total Estimated DMV Cost", `$${dmvResult.totalDmvCost.toFixed(2)}`],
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
    a.download = `${config.slug}-fiscgrid.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleExportPDF = () => {
    trackEvent("export_pdf", { tool: config.slug });
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.setTextColor(15, 23, 42);
    doc.text(config.name.toUpperCase(), 14, 22);
    doc.setFontSize(10);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `Generated via FiscGrid • ${new Date().toLocaleDateString("en-US")}`,
      14,
      30
    );

    let y = 46;
    const lines: [string, string][] = isGas
      ? [
          ["Total Distance", `${gasResult.miles} miles (${roundTrip ? "Round Trip" : "One Way"})`],
          ["Gallons Needed", `${gasResult.gallonsNeeded.toFixed(2)} gal`],
          ["Fuel Cost", `$${gasResult.fuelCost.toFixed(2)}`],
          ["Tolls & Parking", `$${gasResult.tolls.toFixed(2)}`],
          ["Total Trip Cost", `$${gasResult.totalTripCost.toFixed(2)}`],
          ["Cost per Mile", `$${gasResult.costPerMile.toFixed(3)}/mi`],
          [`Cost per Passenger (${gasResult.split})`, `$${gasResult.costPerPerson.toFixed(2)}`],
        ]
      : [
          ["Transaction Type", isPurchase ? "Purchase / Title Transfer" : "Annual Renewal"],
          ["Vehicle Value", `$${dmvResult.value.toLocaleString("en-US")}`],
          ["Base Registration / CHP", `$${dmvResult.baseReg.toFixed(2)}`],
          ...(isCaDmv ? ([["CA TIF Fee", `$${dmvResult.caTif.toFixed(2)}`]] as [string, string][]) : []),
          ["VLF / Ad-Valorem Tax", `$${dmvResult.vlfOrAdValorem.toFixed(2)}`],
          ...(dmvResult.evFee > 0 ? ([["EV Road Improvement Fee", `$${dmvResult.evFee.toFixed(2)}`]] as [string, string][]) : []),
          ["Title & Sales Tax", `$${(dmvResult.appliedTitleFee + dmvResult.salesTax).toFixed(2)}`],
          ["Total Estimated DMV Cost", `$${dmvResult.totalDmvCost.toFixed(2)}`],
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
    doc.save(`${config.slug}-fiscgrid.pdf`);
  };

  const handleCopy = () => {
    trackEvent("copy_summary", { tool: config.slug });
    const text = isGas
      ? `${config.name}: ${gasResult.miles} mi @ ${secondaryValue} MPG ($${thirdValue}/gal) = $${gasResult.fuelCost.toFixed(2)} fuel + $${gasResult.tolls.toFixed(2)} tolls = $${gasResult.totalTripCost.toFixed(2)} total`
      : `${config.name} (${isPurchase ? "Purchase" : "Renewal"}): Value $${dmvResult.value.toLocaleString("en-US")} → Total Est. $${dmvResult.totalDmvCost.toFixed(2)} (Reg+VLF $${dmvResult.annualRenewalTotal.toFixed(2)} + Tax $${dmvResult.salesTax.toFixed(2)})`;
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
            {isGas ? "Vehicle Fuel Preset" : "Quick Preset"}
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {config.presets.map((p) => {
              const active =
                primaryValue === p.primaryValue &&
                secondaryValue === p.secondaryValue &&
                thirdValue === p.thirdValue;
              return (
                <button
                  key={p.label}
                  onClick={() => {
                    setPrimaryValue(p.primaryValue);
                    setSecondaryValue(p.secondaryValue);
                    setThirdValue(p.thirdValue);
                    if (p.extraRate !== undefined) setExtraRate(p.extraRate);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-sky-600 bg-sky-50 text-sky-900"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {isGas ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  One-Way Distance (Miles)
                </label>
                <input
                  type="number"
                  min="0"
                  step="5"
                  value={primaryValue}
                  onChange={(e) =>
                    setPrimaryValue(Number(e.target.value) || 0)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Fuel Efficiency (MPG)
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={secondaryValue}
                  onChange={(e) =>
                    setSecondaryValue(Number(e.target.value) || 0)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Gas Price ($ / Gallon)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.05"
                  value={thirdValue}
                  onChange={(e) => setThirdValue(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Tolls &amp; Parking ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={extraRate}
                  onChange={(e) => setExtraRate(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Passengers Splitting Cost
                </label>
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={passengers}
                  onChange={(e) =>
                    setPassengers(Math.max(1, Number(e.target.value) || 1))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-xs font-semibold text-sky-950">
              <input
                type="checkbox"
                checked={roundTrip}
                onChange={(e) => setRoundTrip(e.target.checked)}
                className="h-4 w-4 rounded border-sky-300 text-sky-600"
              />
              Round Trip (Automatically doubles distance)
            </label>
          </>
        ) : (
          <>
            {/* Purchase vs Annual Renewal Toggle */}
            <div className="flex items-center gap-2 rounded-xl border border-sky-200 bg-sky-50/70 p-2">
              <button
                onClick={() => setIsPurchase(true)}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  isPurchase
                    ? "bg-sky-600 text-white shadow-sm"
                    : "text-sky-950 hover:bg-sky-100"
                }`}
              >
                New / Used Purchase (+ Sales Tax)
              </button>
              <button
                onClick={() => setIsPurchase(false)}
                className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                  !isPurchase
                    ? "bg-sky-600 text-white shadow-sm"
                    : "text-sky-950 hover:bg-sky-100"
                }`}
              >
                Annual Registration Renewal
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Vehicle Purchase Price / Value ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="500"
                  value={primaryValue}
                  onChange={(e) =>
                    setPrimaryValue(Number(e.target.value) || 0)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-sky-500 focus:outline-none"
                />
              </div>

              {isPurchase && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    State / County Sales Tax Rate (%)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="15"
                    step="0.25"
                    value={secondaryValue}
                    onChange={(e) =>
                      setSecondaryValue(Number(e.target.value) || 0)
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-sky-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  {isCaDmv
                    ? "Base Reg + CHP Fee ($)"
                    : "State Base Reg / Plate Fee ($)"}
                </label>
                <input
                  type="number"
                  min="0"
                  step="5"
                  value={thirdValue}
                  onChange={(e) => setThirdValue(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  {isCaDmv
                    ? "CA VLF Rate (%)"
                    : "Ownership / Ad-Valorem Tax (%)"}
                </label>
                <input
                  type="number"
                  min="0"
                  max="5"
                  step="0.05"
                  value={extraRate}
                  onChange={(e) => setExtraRate(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>

              {isPurchase && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Title / Transfer Fee ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1"
                    value={titleFee}
                    onChange={(e) => setTitleFee(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-sky-500 focus:outline-none"
                  />
                </div>
              )}
            </div>

            {isCaDmv && (
              <label className="flex cursor-pointer items-center gap-2.5 rounded-xl border border-sky-200 bg-sky-50/70 px-3.5 py-2.5 text-xs font-semibold text-sky-950">
                <input
                  type="checkbox"
                  checked={isEv}
                  onChange={(e) => setIsEv(e.target.checked)}
                  className="h-4 w-4 rounded border-sky-300 text-sky-600"
                />
                Zero-Emission Electric Vehicle (+$118 CA Road Improvement Fee)
              </label>
            )}
          </>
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
                source: "auto_engine",
                tool: config.slug,
              });
              onOpenPro();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Save Trip &amp; Vehicle Logs (Pro)
          </button>
        </div>
      </div>

      {/* Right: Results */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg lg:col-span-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            {isGas ? "Estimated Trip Cost" : "Estimated Total DMV Fees"}
          </span>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-sky-400">
              $
              {(isGas ? gasResult.totalTripCost : dmvResult.totalDmvCost).toLocaleString(
                "en-US",
                { minimumFractionDigits: 2, maximumFractionDigits: 2 }
              )}
            </span>
          </div>

          {isGas ? (
            <div className="mt-6 space-y-3 border-t border-slate-800 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Total Distance</span>
                <span className="font-semibold">
                  {gasResult.miles.toLocaleString("en-US")} miles
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Fuel Needed</span>
                <span className="font-semibold text-sky-300">
                  {gasResult.gallonsNeeded.toFixed(2)} gallons
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Gasoline Cost</span>
                <span className="font-semibold">
                  ${gasResult.fuelCost.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Tolls &amp; Parking</span>
                <span className="font-semibold">
                  ${gasResult.tolls.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-800 pt-3">
                <span className="text-slate-400">Cost per Mile</span>
                <span className="font-semibold">
                  ${gasResult.costPerMile.toFixed(3)} / mi
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  Split ({gasResult.split} passenger{gasResult.split > 1 ? "s" : ""})
                </span>
                <span className="font-bold text-emerald-400">
                  ${gasResult.costPerPerson.toFixed(2)} / person
                </span>
              </div>
            </div>
          ) : (
            <div className="mt-6 space-y-3 border-t border-slate-800 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isCaDmv ? "Base Reg + CHP Fee" : "Base Registration"}
                </span>
                <span className="font-semibold">
                  ${dmvResult.baseReg.toFixed(2)}
                </span>
              </div>
              {isCaDmv && (
                <div className="flex justify-between">
                  <span className="text-slate-400">
                    Transportation Improvement (TIF)
                  </span>
                  <span className="font-semibold">
                    ${dmvResult.caTif.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-slate-400">
                  {isCaDmv ? "Vehicle License Fee (VLF)" : "Ad-Valorem / Ownership Tax"}
                </span>
                <span className="font-semibold text-sky-300">
                  ${dmvResult.vlfOrAdValorem.toFixed(2)}
                </span>
              </div>
              {dmvResult.evFee > 0 && (
                <div className="flex justify-between">
                  <span className="text-slate-400">EV Road Improvement Fee</span>
                  <span className="font-semibold">
                    ${dmvResult.evFee.toFixed(2)}
                  </span>
                </div>
              )}
              {isPurchase && (
                <>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Title / Transfer Fee</span>
                    <span className="font-semibold">
                      ${dmvResult.appliedTitleFee.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">
                      Sales / Use Tax ({secondaryValue}%)
                    </span>
                    <span className="font-semibold text-amber-300">
                      ${dmvResult.salesTax.toFixed(2)}
                    </span>
                  </div>
                </>
              )}
              <div className="flex justify-between border-t border-slate-800 pt-3">
                <span className="text-slate-400">Est. Annual Renewal</span>
                <span className="font-bold text-emerald-400">
                  ${dmvResult.annualRenewalTotal.toFixed(2)} / yr
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Export Actions */}
        <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleExportPDF}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-sky-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-sky-500 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" />
              Export PDF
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
                <Check className="h-3.5 w-3.5 text-sky-400" />
                Copied Summary
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy Summary
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
