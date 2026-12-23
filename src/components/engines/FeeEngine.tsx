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
import { FeeToolConfig } from "@/data/feeTools";
import { trackEvent } from "@/lib/analytics";

export function FeeEngine({
  config,
  onOpenPro,
}: {
  config: FeeToolConfig;
  onOpenPro: () => void;
}) {
  const [salePrice, setSalePrice] = useState(config.defaultSalePrice);
  const [shippingCharged, setShippingCharged] = useState(
    config.defaultShippingCharged
  );
  const [itemCost, setItemCost] = useState(config.defaultItemCost);
  const [shippingCost, setShippingCost] = useState(config.defaultShippingCost);
  const [feePercent, setFeePercent] = useState(config.presets[0].feePercent);
  const [fixedFee, setFixedFee] = useState(config.presets[0].fixedFee);
  const [selectedPresetIdx, setSelectedPresetIdx] = useState(0);
  const [adPercent, setAdPercent] = useState(0);
  const [reverseMode, setReverseMode] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => {
    const rate = (feePercent + adPercent) / 100;

    if (config.supportsReverseMode && reverseMode) {
      const targetNet = Math.max(0, salePrice);
      const chargeAmount =
        targetNet <= 0
          ? 0
          : rate < 1
          ? (targetNet + fixedFee) / (1 - rate)
          : targetNet + fixedFee;
      const totalFees = Math.max(0, chargeAmount - targetNet);
      return {
        grossRevenue: chargeAmount,
        platformFee: totalFees,
        adFee: 0,
        totalFees,
        netProfit: targetNet,
        marginPct: chargeAmount > 0 ? (targetNet / chargeAmount) * 100 : 0,
        roiPct: 0,
        breakEvenPrice: chargeAmount,
        effectiveFeePct:
          chargeAmount > 0 ? (totalFees / chargeAmount) * 100 : 0,
      };
    }

    const isCopart = config.platform === "copart";
    const grossRevenue = isCopart
      ? salePrice
      : salePrice + shippingCharged;

    const platformFee =
      grossRevenue * (feePercent / 100) + (grossRevenue > 0 ? fixedFee : 0);
    const adFee = grossRevenue * (adPercent / 100);
    const totalFees = platformFee + adFee;

    if (isCopart) {
      const totalOutTheDoor = salePrice + totalFees + shippingCost;
      return {
        grossRevenue: totalOutTheDoor,
        platformFee,
        adFee,
        totalFees,
        netProfit: totalOutTheDoor, // used as Total Cost for Copart
        marginPct: 0,
        roiPct: 0,
        breakEvenPrice: totalOutTheDoor,
        effectiveFeePct: salePrice > 0 ? (totalFees / salePrice) * 100 : 0,
      };
    }

    const totalCosts = itemCost + shippingCost + totalFees;
    const netProfit = grossRevenue - totalCosts;
    const marginPct = grossRevenue > 0 ? (netProfit / grossRevenue) * 100 : 0;
    const roiPct =
      itemCost + shippingCost > 0
        ? (netProfit / (itemCost + shippingCost)) * 100
        : 0;
    const breakEvenPrice =
      rate < 1
        ? Math.max(0, (itemCost + shippingCost + fixedFee) / (1 - rate) - shippingCharged)
        : 0;

    return {
      grossRevenue,
      platformFee,
      adFee,
      totalFees,
      netProfit,
      marginPct,
      roiPct,
      breakEvenPrice,
      effectiveFeePct: grossRevenue > 0 ? (totalFees / grossRevenue) * 100 : 0,
    };
  }, [
    salePrice,
    shippingCharged,
    itemCost,
    shippingCost,
    feePercent,
    fixedFee,
    adPercent,
    reverseMode,
    config,
  ]);

  const isCopart = config.platform === "copart";

  const handleExportCSV = () => {
    trackEvent("export_csv", { tool: config.slug });
    const rows: string[][] = reverseMode
      ? [
          ["Metric", "Value"],
          ["Tool", config.name],
          ["Mode", "Reverse Mode (Pass Fee to Client)"],
          ["Desired Net Payout", `$${result.netProfit.toFixed(2)}`],
          ["Amount to Charge Client", `$${result.grossRevenue.toFixed(2)}`],
          ["Platform & Processing Fees", `$${result.totalFees.toFixed(2)}`],
          ["Effective Fee Rate", `${result.effectiveFeePct.toFixed(2)}%`],
        ]
      : isCopart
      ? [
          ["Metric", "Value"],
          ["Tool", config.name],
          ["Winning Bid Amount", `$${salePrice.toFixed(2)}`],
          ["Auction & Gate Fees", `$${result.totalFees.toFixed(2)}`],
          ["Towing / Transport Cost", `$${shippingCost.toFixed(2)}`],
          ["Total Out-The-Door Cost", `$${result.netProfit.toFixed(2)}`],
          ["Effective Fee Rate", `${result.effectiveFeePct.toFixed(2)}%`],
        ]
      : [
          ["Metric", "Value"],
          ["Tool", config.name],
          ["Sale Price", `$${salePrice.toFixed(2)}`],
          ["Gross Revenue", `$${result.grossRevenue.toFixed(2)}`],
          ["Platform Fees", `$${result.totalFees.toFixed(2)}`],
          ["Item + Shipping Cost", `$${(itemCost + shippingCost).toFixed(2)}`],
          ["Net Profit", `$${result.netProfit.toFixed(2)}`],
          ["Profit Margin", `${result.marginPct.toFixed(2)}%`],
          ["ROI", `${result.roiPct.toFixed(2)}%`],
          ["Break-Even Sale Price", `$${result.breakEvenPrice.toFixed(2)}`],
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
    doc.text(`Generated via FiscGrid • ${new Date().toLocaleDateString("en-US")}`, 14, 30);

    let y = 46;
    const lines: [string, string][] = [
      [isCopart ? "Winning Bid Amount" : "Sale Price", `$${salePrice.toFixed(2)}`],
      ["Platform & Processing Fees", `$${result.totalFees.toFixed(2)} (${result.effectiveFeePct.toFixed(2)}%)`],
      [isCopart ? "Transport / Towing" : "Item + Shipping Cost", `$${(itemCost + shippingCost).toFixed(2)}`],
      [isCopart ? "Total Out-The-Door Cost" : "Estimated Net Profit", `$${result.netProfit.toFixed(2)}`],
    ];
    if (!isCopart && !reverseMode) {
      lines.push(["Profit Margin", `${result.marginPct.toFixed(2)}%`]);
      lines.push(["Break-Even Price", `$${result.breakEvenPrice.toFixed(2)}`]);
    }
    lines.forEach(([k, v]) => {
      doc.setTextColor(51, 65, 85);
      doc.text(k, 14, y);
      doc.setTextColor(15, 23, 42);
      doc.text(v, 130, y);
      y += 10;
    });

    doc.setFontSize(8);
    doc.setTextColor(148, 163, 184);
    doc.text("Generated with FiscGrid Free — Upgrade to Pro for branded client PDFs", 14, 285);
    doc.save(`${config.slug}-fiscgrid.pdf`);
  };

  const handleCopy = () => {
    trackEvent("copy_summary", { tool: config.slug });
    navigator.clipboard.writeText(
      `${config.name}\nGross: $${result.grossRevenue.toFixed(2)}\nTotal Fees: $${result.totalFees.toFixed(2)}\n${isCopart ? "Total Cost" : "Net Profit"}: $${result.netProfit.toFixed(2)}`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      {/* Presets & Reverse Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex-1 min-w-[240px]">
          <label className="block text-xs font-semibold text-slate-600">
            Fee Tier / Category Preset
          </label>
          <select
            value={selectedPresetIdx}
            onChange={(e) => {
              const idx = Number(e.target.value);
              setSelectedPresetIdx(idx);
              const p = config.presets[idx];
              if (p) {
                setFeePercent(p.feePercent);
                setFixedFee(p.fixedFee);
              }
            }}
            className="mt-1 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium focus:border-emerald-500 focus:outline-none"
          >
            {config.presets.map((p, idx) => (
              <option key={p.label} value={idx}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        {config.supportsReverseMode && (
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2 text-xs font-semibold text-emerald-900">
            <input
              type="checkbox"
              checked={reverseMode}
              onChange={(e) => setReverseMode(e.target.checked)}
              className="h-4 w-4 rounded border-emerald-300 text-emerald-600"
            />
            Reverse Mode (Pass Fee to Client)
          </label>
        )}

        <button
          onClick={() => {
            setSalePrice(config.defaultSalePrice);
            setShippingCharged(config.defaultShippingCharged);
            setItemCost(config.defaultItemCost);
            setShippingCost(config.defaultShippingCost);
            setFeePercent(config.presets[0].feePercent);
            setFixedFee(config.presets[0].fixedFee);
            setSelectedPresetIdx(0);
            setAdPercent(0);
            setReverseMode(false);
          }}
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-400 hover:text-slate-700 cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Inputs & Live Output */}
      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          <div>
            <label className="block text-xs font-semibold text-slate-600">
              {reverseMode
                ? "Desired Net Payout ($)"
                : isCopart
                ? "Winning Bid Amount ($)"
                : "Item Sale Price ($)"}
            </label>
            <input
              type="number"
              min={0}
              step={1}
              value={salePrice}
              onChange={(e) => setSalePrice(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-base font-bold text-slate-900 focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {!reverseMode && !isCopart && config.platform !== "stripe" && config.platform !== "square" && (
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Shipping Charged to Buyer ($)
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={shippingCharged}
                onChange={(e) => setShippingCharged(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}

          {!reverseMode && !isCopart && config.platform !== "stripe" && config.platform !== "square" && (
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Product / Inventory Cost ($)
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={itemCost}
                onChange={(e) => setItemCost(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}

          {!reverseMode && config.platform !== "stripe" && config.platform !== "square" && (
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                {isCopart
                  ? "Towing / Transport Cost ($)"
                  : config.platform === "fba"
                  ? "Inbound Shipping / Unit ($)"
                  : "Shipping Label Cost ($)"}
              </label>
              <input
                type="number"
                min={0}
                step={0.5}
                value={shippingCost}
                onChange={(e) => setShippingCost(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              Platform Fee Rate (%)
            </label>
            <input
              type="number"
              min={0}
              max={100}
              step={0.1}
              value={feePercent}
              onChange={(e) => setFeePercent(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600">
              {config.platform === "fba"
                ? "FBA Fulfillment Fee ($)"
                : isCopart
                ? "Gate + Virtual + Title Fees ($)"
                : "Fixed Fee Per Order ($)"}
            </label>
            <input
              type="number"
              min={0}
              step={0.05}
              value={fixedFee}
              onChange={(e) => setFixedFee(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>

          {(config.platform === "ebay" || config.platform === "fba") && (
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Promoted / PPC Ad Rate (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                step={0.5}
                value={adPercent}
                onChange={(e) => setAdPercent(Number(e.target.value) || 0)}
                className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold focus:border-emerald-500 focus:outline-none"
              />
            </div>
          )}
        </div>

        {/* Summary Card */}
        <div className="flex flex-col justify-between rounded-xl bg-slate-900 p-5 text-white lg:col-span-5">
          <div>
            <span className="text-xs font-medium text-slate-400">
              {reverseMode
                ? "Amount to Charge Client"
                : isCopart
                ? "Total Out-The-Door Cost"
                : "Estimated Net Profit"}
            </span>
            <div
              className={`mt-1 text-4xl font-extrabold font-mono ${
                !isCopart && result.netProfit < 0
                  ? "text-rose-400"
                  : "text-emerald-400"
              }`}
            >
              $
              {(reverseMode ? result.grossRevenue : result.netProfit).toFixed(
                2
              )}
            </div>
            <span className="text-xs text-slate-400">
              Effective fee rate: {result.effectiveFeePct.toFixed(2)}%
            </span>
          </div>

          <div className="mt-5 space-y-2 border-t border-slate-800 pt-4 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">
                {isCopart ? "Winning Bid" : "Gross Revenue"}
              </span>
              <span className="font-mono font-semibold">
                ${(isCopart ? salePrice : result.grossRevenue).toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Total Platform Fees</span>
              <span className="font-mono font-semibold text-amber-300">
                -${result.totalFees.toFixed(2)}
              </span>
            </div>
            {!isCopart && !reverseMode && (
              <>
                <div className="flex justify-between">
                  <span className="text-slate-400">Profit Margin / ROI</span>
                  <span className="font-mono font-semibold text-emerald-300">
                    {result.marginPct.toFixed(1)}% / {result.roiPct.toFixed(0)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Break-Even Sale Price</span>
                  <span className="font-mono font-semibold">
                    ${result.breakEvenPrice.toFixed(2)}
                  </span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4">
        <button
          onClick={handleExportPDF}
          className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
        >
          <Download className="h-4 w-4" />
          Download PDF Report
        </button>
        <button
          onClick={handleExportCSV}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
        >
          <FileSpreadsheet className="h-4 w-4 text-slate-500" />
          Export CSV
        </button>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              Copied!
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-slate-500" />
              Copy Summary
            </>
          )}
        </button>
        <button
          onClick={() => {
            trackEvent("open_pro_modal", { source: config.slug });
            onOpenPro();
          }}
          className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-emerald-600 cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-emerald-500" />
          Unlock Pro Quotes
        </button>
      </div>
    </div>
  );
}
