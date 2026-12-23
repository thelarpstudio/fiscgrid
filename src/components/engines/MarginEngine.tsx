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
  ArrowLeftRight,
} from "lucide-react";
import { MarginToolConfig } from "@/data/marginTools";
import { trackEvent } from "@/lib/analytics";

type SolveDirection = "from_markup" | "from_margin" | "from_price";
type CpmSolveMode = "find_cpm" | "find_spend" | "find_impressions";

export function MarginEngine({
  config,
  onOpenPro,
}: {
  config: MarginToolConfig;
  onOpenPro: () => void;
}) {
  const isCpm = config.mode === "cpm";

  // Standard Margin/Markup/Shopify state
  const [solveDirection, setSolveDirection] = useState<SolveDirection>(
    config.mode === "margin" ? "from_margin" : "from_markup"
  );
  const [cost, setCost] = useState(config.defaultCost);
  const [markupInput, setMarkupInput] = useState(config.defaultMarkupPct);
  const [marginInput, setMarginInput] = useState(config.defaultMarginPct);
  const [priceInput, setPriceInput] = useState(config.defaultSellingPrice);
  const [feePercent, setFeePercent] = useState(config.defaultFeePct);
  const [fixedFee, setFixedFee] = useState(config.defaultFixedFee);

  // CPM state
  const [cpmSolveMode, setCpmSolveMode] = useState<CpmSolveMode>("find_cpm");
  const [adSpend, setAdSpend] = useState(config.defaultAdSpend ?? 2500);
  const [impressions, setImpressions] = useState(
    config.defaultImpressions ?? 200000
  );
  const [targetCpm, setTargetCpm] = useState(12.5);
  const [ctrPct, setCtrPct] = useState(config.defaultCtrPct ?? 1.5);
  const [convRatePct, setConvRatePct] = useState(
    config.defaultConvRatePct ?? 2.5
  );
  const [orderValue, setOrderValue] = useState(85);
  const [grossMarginPct, setGrossMarginPct] = useState(
    config.defaultMarginPct || 60
  );

  const [copied, setCopied] = useState(false);

  const marginResult = useMemo(() => {
    const safeCost = Math.max(0, cost);
    let sellingPrice = 0;

    if (solveDirection === "from_markup") {
      sellingPrice = safeCost * (1 + markupInput / 100);
    } else if (solveDirection === "from_margin") {
      const m = Math.min(99.9, Math.max(-900, marginInput)) / 100;
      sellingPrice = m < 1 ? safeCost / (1 - m) : safeCost;
    } else {
      sellingPrice = Math.max(0, priceInput);
    }

    const grossProfit = sellingPrice - safeCost;
    const grossMargin =
      sellingPrice > 0 ? (grossProfit / sellingPrice) * 100 : 0;
    const markupPct = safeCost > 0 ? (grossProfit / safeCost) * 100 : 0;

    const paymentFee =
      sellingPrice > 0 ? sellingPrice * (feePercent / 100) + fixedFee : 0;
    const netProfit = grossProfit - paymentFee;
    const netMargin = sellingPrice > 0 ? (netProfit / sellingPrice) * 100 : 0;

    const matrixDeltas = [-10, -5, 0, 5, 10];
    const matrix = matrixDeltas.map((delta) => {
      const tierPrice = Math.max(0, sellingPrice * (1 + delta / 100));
      const tierFee =
        tierPrice > 0 ? tierPrice * (feePercent / 100) + fixedFee : 0;
      const tierNet = tierPrice - safeCost - tierFee;
      const tierMargin = tierPrice > 0 ? (tierNet / tierPrice) * 100 : 0;
      const tierMarkup =
        safeCost > 0 ? ((tierPrice - safeCost) / safeCost) * 100 : 0;
      return {
        label: delta === 0 ? "Current" : `${delta > 0 ? "+" : ""}${delta}%`,
        price: tierPrice,
        netProfit: tierNet,
        marginPct: tierMargin,
        markupPct: tierMarkup,
      };
    });

    return {
      sellingPrice,
      grossProfit,
      grossMargin,
      markupPct,
      paymentFee,
      netProfit,
      netMargin,
      matrix,
    };
  }, [
    cost,
    solveDirection,
    markupInput,
    marginInput,
    priceInput,
    feePercent,
    fixedFee,
  ]);

  const cpmResult = useMemo(() => {
    let spend = Math.max(0, adSpend);
    let imps = Math.max(0, impressions);
    let cpm = Math.max(0, targetCpm);

    if (cpmSolveMode === "find_cpm") {
      cpm = imps > 0 ? (spend / imps) * 1000 : 0;
    } else if (cpmSolveMode === "find_spend") {
      spend = (imps / 1000) * cpm;
    } else {
      imps = cpm > 0 ? (spend / cpm) * 1000 : 0;
    }

    const clicks = imps * (Math.max(0, ctrPct) / 100);
    const effectiveCpc = clicks > 0 ? spend / clicks : 0;
    const conversions = clicks * (Math.max(0, convRatePct) / 100);
    const cpa = conversions > 0 ? spend / conversions : 0;
    const estRevenue = conversions * Math.max(0, orderValue);
    const roas = spend > 0 ? estRevenue / spend : 0;
    const breakEvenRoas =
      grossMarginPct > 0 ? 1 / (Math.min(100, grossMarginPct) / 100) : 0;
    const estNetContribution =
      estRevenue * (Math.min(100, Math.max(0, grossMarginPct)) / 100) - spend;

    return {
      spend,
      imps,
      cpm,
      clicks,
      effectiveCpc,
      conversions,
      cpa,
      estRevenue,
      roas,
      breakEvenRoas,
      estNetContribution,
    };
  }, [
    cpmSolveMode,
    adSpend,
    impressions,
    targetCpm,
    ctrPct,
    convRatePct,
    orderValue,
    grossMarginPct,
  ]);

  const handleReset = () => {
    if (isCpm) {
      setCpmSolveMode("find_cpm");
      setAdSpend(config.defaultAdSpend ?? 2500);
      setImpressions(config.defaultImpressions ?? 200000);
      setTargetCpm(12.5);
      setCtrPct(config.defaultCtrPct ?? 1.5);
      setConvRatePct(config.defaultConvRatePct ?? 2.5);
      setOrderValue(85);
      setGrossMarginPct(config.defaultMarginPct || 60);
    } else {
      setSolveDirection(config.mode === "margin" ? "from_margin" : "from_markup");
      setCost(config.defaultCost);
      setMarkupInput(config.defaultMarkupPct);
      setMarginInput(config.defaultMarginPct);
      setPriceInput(config.defaultSellingPrice);
      setFeePercent(config.defaultFeePct);
      setFixedFee(config.defaultFixedFee);
    }
  };

  const handleExportCSV = () => {
    trackEvent("export_csv", { tool: config.slug });
    let rows: string[][];
    if (isCpm) {
      rows = [
        ["Metric", "Value"],
        ["Tool", config.name],
        ["Ad Spend", `$${cpmResult.spend.toFixed(2)}`],
        ["Impressions", `${Math.round(cpmResult.imps)}`],
        ["CPM", `$${cpmResult.cpm.toFixed(2)}`],
        ["Estimated Clicks", `${Math.round(cpmResult.clicks)}`],
        ["Effective CPC", `$${cpmResult.effectiveCpc.toFixed(2)}`],
        ["Estimated Conversions", `${cpmResult.conversions.toFixed(1)}`],
        ["Estimated CPA", `$${cpmResult.cpa.toFixed(2)}`],
        ["Projected ROAS", `${cpmResult.roas.toFixed(2)}x`],
        ["Break-Even ROAS", `${cpmResult.breakEvenRoas.toFixed(2)}x`],
      ];
    } else {
      rows = [
        ["Price Tier", "Selling Price", "Net Profit", "Margin %", "Markup %"],
        ...marginResult.matrix.map((row) => [
          row.label,
          `$${row.price.toFixed(2)}`,
          `$${row.netProfit.toFixed(2)}`,
          `${row.marginPct.toFixed(2)}%`,
          `${row.markupPct.toFixed(2)}%`,
        ]),
      ];
    }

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
    const lines: [string, string][] = isCpm
      ? [
          ["Total Ad Spend", `$${cpmResult.spend.toFixed(2)}`],
          ["Total Impressions", `${Math.round(cpmResult.imps).toLocaleString("en-US")}`],
          ["CPM (Cost per 1,000)", `$${cpmResult.cpm.toFixed(2)}`],
          ["Effective CPC", `$${cpmResult.effectiveCpc.toFixed(2)}`],
          ["Estimated CPA", `$${cpmResult.cpa.toFixed(2)}`],
          ["Projected ROAS", `${cpmResult.roas.toFixed(2)}x`],
          ["Break-Even ROAS", `${cpmResult.breakEvenRoas.toFixed(2)}x`],
        ]
      : [
          ["Unit Cost (COGS)", `$${cost.toFixed(2)}`],
          ["Selling Price", `$${marginResult.sellingPrice.toFixed(2)}`],
          ["Gross Profit", `$${marginResult.grossProfit.toFixed(2)}`],
          ["Gross Margin %", `${marginResult.grossMargin.toFixed(2)}%`],
          ["Markup %", `${marginResult.markupPct.toFixed(2)}%`],
          ["Payment Fees", `$${marginResult.paymentFee.toFixed(2)}`],
          ["Net Profit", `$${marginResult.netProfit.toFixed(2)} (${marginResult.netMargin.toFixed(2)}%)`],
        ];

    doc.setFontSize(11);
    lines.forEach(([label, val]) => {
      doc.setTextColor(71, 85, 105);
      doc.text(label, 14, y);
      doc.setTextColor(15, 23, 42);
      doc.text(val, 140, y);
      y += 9;
    });

    if (!isCpm) {
      y += 6;
      doc.setFontSize(12);
      doc.setTextColor(79, 70, 229);
      doc.text("Pricing & Margin Matrix", 14, y);
      y += 8;
      doc.setFontSize(10);
      marginResult.matrix.forEach((tier) => {
        doc.setTextColor(71, 85, 105);
        doc.text(tier.label, 14, y);
        doc.setTextColor(15, 23, 42);
        doc.text(
          `$${tier.price.toFixed(2)}  |  Net: $${tier.netProfit.toFixed(2)}  |  Margin: ${tier.marginPct.toFixed(1)}%  |  Markup: ${tier.markupPct.toFixed(1)}%`,
          50,
          y
        );
        y += 7;
      });
    }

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
    const text = isCpm
      ? `${config.name}: Spend $${cpmResult.spend.toFixed(2)} | ${Math.round(cpmResult.imps).toLocaleString("en-US")} Imps | CPM $${cpmResult.cpm.toFixed(2)} | ROAS ${cpmResult.roas.toFixed(2)}x (Break-even ${cpmResult.breakEvenRoas.toFixed(2)}x)`
      : `${config.name}: Cost $${cost.toFixed(2)} → Price $${marginResult.sellingPrice.toFixed(2)} | Margin ${marginResult.grossMargin.toFixed(2)}% | Markup ${marginResult.markupPct.toFixed(2)}% | Net Profit $${marginResult.netProfit.toFixed(2)}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left: Inputs */}
      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:col-span-7">
        {/* Preset Selector */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Quick Industry Preset
          </label>
          <div className="mt-2 flex flex-wrap gap-2">
            {config.presets.map((p) => {
              const usesMarginPreset =
                config.mode === "margin" || config.mode === "shopify";
              const active = isCpm
                ? adSpend === p.cost && impressions === p.primaryValue
                : cost === p.cost &&
                  (usesMarginPreset
                    ? solveDirection === "from_margin" &&
                      marginInput === p.primaryValue
                    : solveDirection === "from_markup" &&
                      markupInput === p.primaryValue) &&
                  (p.feePercent === undefined || feePercent === p.feePercent);
              return (
                <button
                  key={p.label}
                  onClick={() => {
                    if (isCpm) {
                      setCpmSolveMode("find_cpm");
                      setAdSpend(p.cost);
                      setImpressions(p.primaryValue);
                      if (p.primaryValue > 0) {
                        setTargetCpm(
                          Number(((p.cost / p.primaryValue) * 1000).toFixed(2))
                        );
                      }
                    } else {
                      setCost(p.cost);
                      if (usesMarginPreset) {
                        setSolveDirection("from_margin");
                        setMarginInput(p.primaryValue);
                      } else {
                        setSolveDirection("from_markup");
                        setMarkupInput(p.primaryValue);
                      }
                      if (p.feePercent !== undefined) setFeePercent(p.feePercent);
                      if (p.fixedFee !== undefined) setFixedFee(p.fixedFee);
                    }
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                    active
                      ? "border-indigo-600 bg-indigo-50 text-indigo-800"
                      : "border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>
        </div>

        {isCpm ? (
          <>
            {/* CPM 3-Way Mode Toggle */}
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 p-2">
              {(
                [
                  { id: "find_cpm", label: "Find CPM ($)" },
                  { id: "find_spend", label: "Find Ad Spend ($)" },
                  { id: "find_impressions", label: "Find Impressions" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => setCpmSolveMode(m.id)}
                  className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    cpmSolveMode === m.id
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-indigo-900 hover:bg-indigo-100"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {cpmSolveMode !== "find_spend" && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Total Ad Spend ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="10"
                    value={adSpend}
                    onChange={(e) => setAdSpend(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              {cpmSolveMode !== "find_impressions" && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Total Impressions
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="1000"
                    value={impressions}
                    onChange={(e) =>
                      setImpressions(Number(e.target.value) || 0)
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              {cpmSolveMode !== "find_cpm" && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Target CPM ($ per 1,000)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.25"
                    value={targetCpm}
                    onChange={(e) => setTargetCpm(Number(e.target.value) || 0)}
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Expected CTR (%)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={ctrPct}
                  onChange={(e) => setCtrPct(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Landing Page Conv. Rate (%)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={convRatePct}
                  onChange={(e) => setConvRatePct(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Avg Order Value ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="1"
                  value={orderValue}
                  onChange={(e) => setOrderValue(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Product Gross Margin (%)
                </label>
                <input
                  type="number"
                  min="1"
                  max="100"
                  step="1"
                  value={grossMarginPct}
                  onChange={(e) =>
                    setGrossMarginPct(Number(e.target.value) || 0)
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>
          </>
        ) : (
          <>
            {/* 2-Way / 3-Way Mode Toggle */}
            <div className="flex flex-wrap items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 p-2">
              <ArrowLeftRight className="ml-1 h-4 w-4 text-indigo-600 hidden sm:block" />
              {(
                [
                  { id: "from_markup", label: "Cost + Markup %" },
                  { id: "from_margin", label: "Cost + Target Margin %" },
                  { id: "from_price", label: "Cost + Selling Price" },
                ] as const
              ).map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    if (m.id === "from_markup") {
                      setMarkupInput(
                        Number(marginResult.markupPct.toFixed(2))
                      );
                    } else if (m.id === "from_margin") {
                      setMarginInput(
                        Number(marginResult.grossMargin.toFixed(2))
                      );
                    } else {
                      setPriceInput(
                        Number(marginResult.sellingPrice.toFixed(2))
                      );
                    }
                    setSolveDirection(m.id);
                  }}
                  className={`flex-1 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                    solveDirection === m.id
                      ? "bg-indigo-600 text-white shadow-sm"
                      : "text-indigo-900 hover:bg-indigo-100"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Unit Cost / COGS ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.5"
                  value={cost}
                  onChange={(e) => setCost(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                />
              </div>

              {solveDirection === "from_markup" && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Markup Percentage (%)
                  </label>
                  <input
                    type="number"
                    step="1"
                    value={markupInput}
                    onChange={(e) =>
                      setMarkupInput(Number(e.target.value) || 0)
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              {solveDirection === "from_margin" && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Target Gross Margin (%)
                  </label>
                  <input
                    type="number"
                    max="99.9"
                    step="0.5"
                    value={marginInput}
                    onChange={(e) =>
                      setMarginInput(Number(e.target.value) || 0)
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              {solveDirection === "from_price" && (
                <div>
                  <label className="text-xs font-semibold text-slate-700">
                    Selling Price ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    value={priceInput}
                    onChange={(e) =>
                      setPriceInput(Number(e.target.value) || 0)
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold focus:border-indigo-500 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Payment / Platform Fee (%)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={feePercent}
                  onChange={(e) => setFeePercent(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700">
                  Fixed Fee per Order ($)
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.05"
                  value={fixedFee}
                  onChange={(e) => setFixedFee(Number(e.target.value) || 0)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Pricing & Margin Matrix */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Pricing & Margin Sensitivity Matrix
              </div>
              <div className="mt-2.5 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-1.5 font-semibold">Tier</th>
                      <th className="py-1.5 font-semibold">Price</th>
                      <th className="py-1.5 font-semibold">Net Profit</th>
                      <th className="py-1.5 font-semibold">Margin</th>
                      <th className="py-1.5 font-semibold">Markup</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/70">
                    {marginResult.matrix.map((row) => (
                      <tr
                        key={row.label}
                        className={
                          row.label === "Current"
                            ? "bg-indigo-50/80 font-semibold text-indigo-950"
                            : "text-slate-700"
                        }
                      >
                        <td className="py-1.5">{row.label}</td>
                        <td className="py-1.5">${row.price.toFixed(2)}</td>
                        <td className="py-1.5">${row.netProfit.toFixed(2)}</td>
                        <td className="py-1.5">{row.marginPct.toFixed(1)}%</td>
                        <td className="py-1.5">{row.markupPct.toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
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
                source: "margin_engine_bulk",
                tool: config.slug,
              });
              onOpenPro();
            }}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Bulk SKU Matrix Import (Pro)
          </button>
        </div>
      </div>

      {/* Right: Results */}
      <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-900 p-6 text-white shadow-lg lg:col-span-5">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-400">
            {isCpm ? "CPM & Funnel Economics" : "Calculated Margin & Price"}
          </span>

          {isCpm ? (
            <>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-4xl font-extrabold tracking-tight text-white">
                  {cpmSolveMode === "find_impressions"
                    ? Math.round(cpmResult.imps).toLocaleString("en-US")
                    : cpmSolveMode === "find_spend"
                    ? `$${cpmResult.spend.toFixed(2)}`
                    : `$${cpmResult.cpm.toFixed(2)}`}
                </span>
                <span className="text-xs font-semibold text-indigo-300">
                  {cpmSolveMode === "find_impressions"
                    ? "Impressions"
                    : cpmSolveMode === "find_spend"
                    ? "Required Spend"
                    : "CPM"}
                </span>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-800 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Ad Spend</span>
                  <span className="font-semibold">
                    ${cpmResult.spend.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Total Impressions</span>
                  <span className="font-semibold">
                    {Math.round(cpmResult.imps).toLocaleString("en-US")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Effective CPM</span>
                  <span className="font-semibold text-indigo-300">
                    ${cpmResult.cpm.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Est. Clicks / Effective CPC</span>
                  <span className="font-semibold">
                    {Math.round(cpmResult.clicks).toLocaleString("en-US")} ($
                    {cpmResult.effectiveCpc.toFixed(2)})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Est. Conversions / CPA</span>
                  <span className="font-semibold">
                    {cpmResult.conversions.toFixed(1)} ($
                    {cpmResult.cpa.toFixed(2)})
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-800 pt-3">
                  <span className="text-slate-400">Projected ROAS</span>
                  <span
                    className={`font-bold ${
                      cpmResult.roas >= cpmResult.breakEvenRoas
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    {cpmResult.roas.toFixed(2)}x
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Break-Even ROAS</span>
                  <span className="font-bold text-indigo-300">
                    {cpmResult.breakEvenRoas.toFixed(2)}x
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="mt-2 flex items-baseline gap-2">
                <span
                  className={`text-4xl font-extrabold tracking-tight ${
                    marginResult.netProfit >= 0
                      ? "text-indigo-400"
                      : "text-rose-400"
                  }`}
                >
                  ${marginResult.sellingPrice.toFixed(2)}
                </span>
                <span className="text-xs font-semibold text-slate-400">
                  Selling Price
                </span>
              </div>

              <div className="mt-6 space-y-3 border-t border-slate-800 pt-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Unit Cost (COGS)</span>
                  <span className="font-semibold">${cost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Gross Profit</span>
                  <span className="font-semibold text-emerald-400">
                    ${marginResult.grossProfit.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Gross Margin %</span>
                  <span className="font-bold text-indigo-300">
                    {marginResult.grossMargin.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Markup %</span>
                  <span className="font-bold text-white">
                    {marginResult.markupPct.toFixed(2)}%
                  </span>
                </div>
                {marginResult.paymentFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-slate-400">
                      Payment / Platform Fees
                    </span>
                    <span className="font-semibold text-rose-400">
                      -${marginResult.paymentFee.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between border-t border-slate-800 pt-3">
                  <span className="text-slate-400">
                    Net Profit (After Fees)
                  </span>
                  <span
                    className={`font-bold ${
                      marginResult.netProfit >= 0
                        ? "text-emerald-400"
                        : "text-rose-400"
                    }`}
                  >
                    ${marginResult.netProfit.toFixed(2)} (
                    {marginResult.netMargin.toFixed(1)}%)
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Export Actions */}
        <div className="mt-6 space-y-2.5 border-t border-slate-800 pt-5">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleExportPDF}
              className="flex items-center justify-center gap-1.5 rounded-xl bg-indigo-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-indigo-500 cursor-pointer"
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
                <Check className="h-3.5 w-3.5 text-indigo-400" />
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
