export type MarginToolMode = "markup" | "margin" | "shopify" | "cpm";

export interface MarginPreset {
  label: string;
  cost: number;
  primaryValue: number; // markup % or margin % or impressions (for CPM)
  feePercent?: number;
  fixedFee?: number;
}

export interface MarginToolConfig {
  slug: string;
  mode: MarginToolMode;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  defaultCost: number;
  defaultMarkupPct: number;
  defaultMarginPct: number;
  defaultSellingPrice: number;
  defaultFeePct: number;
  defaultFixedFee: number;
  // CPM defaults
  defaultAdSpend?: number;
  defaultImpressions?: number;
  defaultCtrPct?: number;
  defaultConvRatePct?: number;
  defaultOrderProfit?: number;
  presets: MarginPreset[];
  highlights: string[];
  faqs: { q: string; a: string }[];
}

export const MARGIN_TOOLS: MarginToolConfig[] = [
  {
    slug: "markup-calculator",
    mode: "markup",
    name: "Markup Calculator",
    title: "Markup Calculator (2026) — Cost, Markup % & Gross Margin | FiscGrid",
    metaDescription:
      "Free markup calculator. Convert cost and markup % into selling price and gross margin %, or reverse-calculate required markup from your target margin.",
    h1: "Markup & Selling Price Calculator",
    subtitle:
      "Instantly calculate your selling price, gross profit, and true gross margin percentage from item cost and markup—plus a multi-tier pricing matrix.",
    badge: "2-Way Markup ↔ Margin",
    defaultCost: 40,
    defaultMarkupPct: 50,
    defaultMarginPct: 33.33,
    defaultSellingPrice: 60,
    defaultFeePct: 0,
    defaultFixedFee: 0,
    presets: [
      { label: "Retail Keystone (100% Markup → 50% Margin)", cost: 25, primaryValue: 100 },
      { label: "Standard Wholesale (50% Markup → 33.3% Margin)", cost: 40, primaryValue: 50 },
      { label: "High-Volume / Grocery (25% Markup → 20% Margin)", cost: 16, primaryValue: 25 },
      { label: "Premium / Boutique (150% Markup → 60% Margin)", cost: 30, primaryValue: 150 },
    ],
    highlights: [
      "Markup is calculated on cost ((Price − Cost) / Cost), while Gross Margin is calculated on revenue ((Price − Cost) / Price).",
      "Switch seamlessly between Cost + Markup %, Cost + Target Margin %, or Cost + Selling Price.",
      "Includes a live 5-tier Pricing & Margin Matrix and 1-click CSV/PDF export for your catalog.",
    ],
    faqs: [
      {
        q: "What is the difference between markup and gross margin?",
        a: "Markup is the percentage added on top of your cost to set the selling price, whereas gross margin is the percentage of the final selling price that is profit. For example, a $40 item with a 50% markup sells for $60, which yields a $20 profit and a 33.33% gross margin.",
      },
      {
        q: "How do I convert a target gross margin into markup?",
        a: "Use the formula: Markup % = Margin % / (1 − Margin %). For instance, to achieve a 40% gross margin, you need a 66.67% markup on cost.",
      },
    ],
  },
  {
    slug: "gross-margin-calculator",
    mode: "margin",
    name: "Gross Margin Calculator",
    title: "Gross Margin Calculator (2026) — Profit Margin & Markup | FiscGrid",
    metaDescription:
      "Calculate gross profit margin %, markup %, and optimal selling price from your unit cost or target margin. Export pricing matrices to CSV or PDF.",
    h1: "Gross Margin & Profit Calculator",
    subtitle:
      "Find your exact gross profit margin, required markup percentage, and unit profit across multiple price tiers in real time.",
    badge: "Target Margin Solver",
    defaultCost: 35,
    defaultMarkupPct: 66.67,
    defaultMarginPct: 40,
    defaultSellingPrice: 58.33,
    defaultFeePct: 0,
    defaultFixedFee: 0,
    presets: [
      { label: "SaaS / Digital Target (80% Margin)", cost: 10, primaryValue: 80 },
      { label: "E-Commerce Brand Target (60% Margin)", cost: 24, primaryValue: 60 },
      { label: "Healthy Retail Target (45% Margin)", cost: 33, primaryValue: 45 },
      { label: "Distribution / B2B (25% Margin)", cost: 75, primaryValue: 25 },
    ],
    highlights: [
      "Solve for Selling Price directly from your Cost and Target Gross Margin % without manual algebra.",
      "Compare how small 5%–10% price adjustments impact both Gross Margin and Markup.",
      "Export a clean Pricing & Margin Matrix CSV or PDF for finance reviews and team handoffs.",
    ],
    faqs: [
      {
        q: "What is a good gross profit margin?",
        a: "It depends on the industry: software and digital products often target 70%–85%, DTC e-commerce brands aim for 55%–70% before ad spend, and traditional retail averages 30%–50%.",
      },
      {
        q: "Can gross margin ever exceed 100%?",
        a: "No. Because gross margin is profit divided by revenue, even if your cost is $0, your gross margin caps at 100%.",
      },
    ],
  },
  {
    slug: "shopify-margin-calculator",
    mode: "shopify",
    name: "Shopify Margin Calculator",
    title: "Shopify Margin Calculator (2026) — Profit After Shopify Fees | FiscGrid",
    metaDescription:
      "Calculate your true Shopify profit margin after Shopify Payments fees (2.9% + $0.30, 2.7% + $0.30, or 2.5% + $0.30), COGS, and shipping.",
    h1: "Shopify Profit & Margin Calculator",
    subtitle:
      "Factor in Shopify Payments processing fees, COGS, and target markup to see your real net margin per order before running ads.",
    badge: "Includes 2026 Shopify Plan Fees",
    defaultCost: 18,
    defaultMarkupPct: 200,
    defaultMarginPct: 66.67,
    defaultSellingPrice: 54,
    defaultFeePct: 2.9,
    defaultFixedFee: 0.3,
    presets: [
      { label: "Basic Shopify (2.9% + $0.30)", cost: 18, primaryValue: 65, feePercent: 2.9, fixedFee: 0.3 },
      { label: "Grow / Shopify Plan (2.7% + $0.30)", cost: 18, primaryValue: 65, feePercent: 2.7, fixedFee: 0.3 },
      { label: "Advanced Shopify (2.5% + $0.30)", cost: 18, primaryValue: 65, feePercent: 2.5, fixedFee: 0.3 },
      { label: "Shopify + 3rd-Party Gateway (+2% Fee)", cost: 18, primaryValue: 65, feePercent: 4.9, fixedFee: 0.3 },
    ],
    highlights: [
      "Pre-loaded with 2026 Shopify Payments domestic card rates (Basic 2.9% + $0.30, Grow 2.7% + $0.30, Advanced 2.5% + $0.30).",
      "Separates Gross Margin (before payment fees) from Net Margin (after Shopify transaction fees).",
      "Shows exact dollar profit available to spend on Meta/Google Ads (Break-Even CPA).",
    ],
    faqs: [
      {
        q: "How much does Shopify take per sale in 2026?",
        a: "On Shopify Payments, online credit card rates are 2.9% + $0.30 (Basic), 2.7% + $0.30 (Grow/Shopify), and 2.5% + $0.30 (Advanced). If you use an external payment gateway, Shopify charges an additional 0.6%–2.0% third-party transaction fee.",
      },
      {
        q: "What profit margin do Shopify stores need to run paid ads?",
        a: "Most profitable Shopify DTC brands aim for a 60%–70% gross margin after COGS and payment fees so they have enough contribution margin to absorb customer acquisition costs (CAC).",
      },
    ],
  },
  {
    slug: "cpm-cost-per-impression-calculator",
    mode: "cpm",
    name: "CPM Calculator",
    title: "CPM Calculator (Cost Per Thousand Impressions) & Break-Even ROAS | FiscGrid",
    metaDescription:
      "Calculate CPM (cost per 1,000 impressions), ad spend, total impressions, effective CPC, CPA, and break-even ROAS for Meta, Google, and TikTok ads.",
    h1: "CPM & Marketing ROI Calculator",
    subtitle:
      "Calculate Cost Per 1,000 Impressions (CPM), total ad spend, or impressions—plus projected CPC, CPA, and break-even ROAS.",
    badge: "Ad Spend + Break-Even ROAS",
    defaultCost: 0,
    defaultMarkupPct: 0,
    defaultMarginPct: 60,
    defaultSellingPrice: 0,
    defaultFeePct: 0,
    defaultFixedFee: 0,
    defaultAdSpend: 2500,
    defaultImpressions: 200000,
    defaultCtrPct: 1.5,
    defaultConvRatePct: 2.5,
    defaultOrderProfit: 45,
    presets: [
      { label: "Meta / Instagram Feed ($12.50 CPM)", cost: 2500, primaryValue: 200000 },
      { label: "TikTok Ads Broad ($7.50 CPM)", cost: 1500, primaryValue: 200000 },
      { label: "LinkedIn B2B Sponsored ($35.00 CPM)", cost: 3500, primaryValue: 100000 },
      { label: "YouTube / Display ($6.00 CPM)", cost: 1200, primaryValue: 200000 },
    ],
    highlights: [
      "Solve in any direction: find CPM from Ad Spend & Impressions, or estimate budget needed for a target impression volume.",
      "Automatically projects Clicks, Effective CPC, Conversions, CPA, and Break-Even ROAS from your funnel rates.",
      "Export campaign unit-economics reports to CSV or PDF for media buyers and clients.",
    ],
    faqs: [
      {
        q: "How is CPM calculated?",
        a: "CPM stands for Cost Per Mille (1,000 impressions). The formula is: CPM = (Total Ad Spend ÷ Total Impressions) × 1,000.",
      },
      {
        q: "How does CPM affect my break-even ROAS?",
        a: "Higher CPMs increase your cost per click (CPC) and cost per acquisition (CPA) unless your click-through rate (CTR) and conversion rate improve proportionally. Your break-even ROAS depends on your gross margin: Break-Even ROAS = 1 ÷ Gross Margin %.",
      },
    ],
  },
  {
    slug: "cogs-calculator",
    mode: "margin",
    name: "COGS Calculator",
    title: "COGS Calculator (Cost of Goods Sold) & Unit Margin | FiscGrid",
    metaDescription:
      "Calculate Cost of Goods Sold (COGS) margin, target selling price, markup %, and net profit per unit for e-commerce, wholesale, and retail.",
    h1: "Cost of Goods Sold (COGS) & Margin Calculator",
    subtitle:
      "Determine your optimal retail price and net unit profit from landed Cost of Goods Sold (COGS), payment fees, and target gross margin.",
    badge: "Unit Economics & COGS",
    defaultCost: 22,
    defaultMarkupPct: 150,
    defaultMarginPct: 60,
    defaultSellingPrice: 55,
    defaultFeePct: 2.9,
    defaultFixedFee: 0.3,
    presets: [
      { label: "DTC E-Commerce Brand (65% Margin)", cost: 18, primaryValue: 65, feePercent: 2.9, fixedFee: 0.3 },
      { label: "Retail / Wholesale (50% Margin)", cost: 25, primaryValue: 50, feePercent: 2.6, fixedFee: 0.1 },
      { label: "High-Turn Consumer Goods (35% Margin)", cost: 14, primaryValue: 35, feePercent: 2.9, fixedFee: 0.3 },
    ],
    highlights: [
      "Converts your landed COGS (manufacturing + freight + duties) into an exact selling price for your target margin.",
      "Shows a 5-tier Pricing & Margin Sensitivity Matrix so you can test discounts without eroding profit.",
    ],
    faqs: [
      {
        q: "What should be included in Cost of Goods Sold (COGS)?",
        a: "Include direct raw materials, manufacturing/assembly cost, inbound freight, customs duties, and primary product packaging—excluding indirect overhead like rent or marketing.",
      },
    ],
  },
  {
    slug: "overhead-cost-calculator",
    mode: "markup",
    name: "Overhead Cost Calculator",
    title: "Overhead Cost & Pricing Calculator (2026) — Markup & Margin | FiscGrid",
    metaDescription:
      "Factor business overhead and direct costs into your pricing. Calculate required markup %, gross margin, and net profit per job or unit.",
    h1: "Overhead Cost & Profit Pricing Calculator",
    subtitle:
      "Ensure your pricing covers both direct job costs and shop/business overhead—with instant margin and markup sensitivity tables.",
    badge: "Job & Shop Overhead",
    defaultCost: 120,
    defaultMarkupPct: 65,
    defaultMarginPct: 39.39,
    defaultSellingPrice: 198,
    defaultFeePct: 0,
    defaultFixedFee: 0,
    presets: [
      { label: "Service Agency / Studio (80% Markup)", cost: 250, primaryValue: 80 },
      { label: "Contractor / Trade Shop (55% Markup)", cost: 400, primaryValue: 55 },
      { label: "Retail / Brick & Mortar (100% Markup)", cost: 50, primaryValue: 100 },
    ],
    highlights: [
      "Prevents underpricing by showing the exact gap between direct cost markup and true gross margin.",
      "Export a Pricing & Margin Sensitivity Matrix CSV or PDF for team pricing reviews.",
    ],
    faqs: [
      {
        q: "How do I factor overhead into my product or service markup?",
        a: "First calculate your overhead rate as a percentage of direct costs, add it to your base unit cost, and then apply your target profit markup on top.",
      },
    ],
  },
];
