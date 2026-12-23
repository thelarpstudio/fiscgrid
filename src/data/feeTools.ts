export type FeePlatformId = "ebay" | "fba" | "stripe" | "square" | "copart";

export interface FeePreset {
  label: string;
  feePercent: number;
  fixedFee: number;
  extraFlatFee?: number;
}

export interface FeeToolConfig {
  slug: string;
  platform: FeePlatformId;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  defaultSalePrice: number;
  defaultShippingCharged: number;
  defaultItemCost: number;
  defaultShippingCost: number;
  supportsReverseMode: boolean;
  presets: FeePreset[];
  highlights: string[];
  faqs: { q: string; a: string }[];
}

export const FEE_TOOLS: FeeToolConfig[] = [
  {
    slug: "ebay-fee-calculator",
    platform: "ebay",
    name: "eBay Fee Calculator",
    title: "eBay Fee Calculator (2026) — Final Value Fee & Net Profit | FiscGrid",
    metaDescription:
      "Calculate exact 2026 eBay final value fees (13.6% + $0.40), promoted listing ad fees, net profit, ROI, and break-even price in seconds.",
    h1: "eBay Fee & Profit Calculator",
    subtitle:
      "Estimate your 2026 eBay final value fees, shipping label costs, promoted listing fees, and exact net take-home profit before you list.",
    badge: "Updated 2026 eBay Rates",
    defaultSalePrice: 65,
    defaultShippingCharged: 8,
    defaultItemCost: 22,
    defaultShippingCost: 7.5,
    supportsReverseMode: false,
    presets: [
      { label: "Most Categories (13.6% + $0.40)", feePercent: 13.6, fixedFee: 0.4 },
      { label: "Books, DVDs & Music (15.3% + $0.40)", feePercent: 15.3, fixedFee: 0.4 },
      { label: "Sneakers > $150 (8% + $0.40)", feePercent: 8.0, fixedFee: 0.4 },
      { label: "Guitars & Basses (6.35% + $0.40)", feePercent: 6.35, fixedFee: 0.4 },
      { label: "eBay Store Subscriber (12.7% + $0.40)", feePercent: 12.7, fixedFee: 0.4 },
    ],
    highlights: [
      "eBay calculates Final Value Fees on the total amount the buyer pays (Item Price + Shipping + Sales Tax).",
      "Includes optional Promoted Listings ad rate (%) so you never underestimate marketing costs.",
      "Shows your exact Break-Even Sale Price so you never accidentally sell at a loss.",
    ],
    faqs: [
      {
        q: "How much does eBay charge in fees in 2026?",
        a: "For most categories, eBay charges a 13.6% Final Value Fee on the total sale amount (including shipping) plus a $0.40 per-order fee for orders over $10 ($0.30 for orders $10 or less).",
      },
      {
        q: "Does eBay charge a fee on shipping?",
        a: "Yes. eBay applies the Final Value Fee percentage to both the item price and any shipping amount you charge the buyer.",
      },
    ],
  },
  {
    slug: "ebay-profit-calculator",
    platform: "ebay",
    name: "eBay Profit Calculator",
    title: "eBay Profit & ROI Calculator (2026) — Break-Even & Margin | FiscGrid",
    metaDescription:
      "Free eBay profit calculator for resellers. Compute net profit, profit margin %, ROI, and minimum break-even price after all eBay fees.",
    h1: "eBay Profit & Margin Calculator",
    subtitle:
      "Built for resellers and thrifters—calculate true net profit, ROI percentage, and break-even price after eBay fees and shipping.",
    badge: "Reseller Profit Suite",
    defaultSalePrice: 85,
    defaultShippingCharged: 0,
    defaultItemCost: 25,
    defaultShippingCost: 9.5,
    supportsReverseMode: false,
    presets: [
      { label: "Standard Reseller (13.6% + $0.40)", feePercent: 13.6, fixedFee: 0.4 },
      { label: "eBay Store Basic (12.7% + $0.40)", feePercent: 12.7, fixedFee: 0.4 },
      { label: "Top Rated Plus 10% Discount (~12.24% + $0.40)", feePercent: 12.24, fixedFee: 0.4 },
    ],
    highlights: [
      "Accounts for Free Shipping listings (where shipping label cost comes out of your gross revenue).",
      "Calculates both Profit Margin (% of sale) and ROI (% return on your inventory cost).",
      "Export your SKU profit calculations to CSV or PDF in one click.",
    ],
    faqs: [
      {
        q: "What is a good profit margin on eBay?",
        a: "Most full-time eBay resellers target at least a 25%–35% net profit margin (or 100%+ ROI on thrifted/arbitrage inventory) after fees and shipping.",
      },
    ],
  },
  {
    slug: "amazon-fba-fee-calculator",
    platform: "fba",
    name: "Amazon FBA Fee Calculator",
    title: "Amazon FBA Fee & Profit Calculator (2026) — Margin & ROI | FiscGrid",
    metaDescription:
      "Calculate Amazon FBA referral fees (15%), FBA fulfillment pick & pack fees, landed cost, net profit, and ROI instantly.",
    h1: "Amazon FBA Fee & Profit Calculator",
    subtitle:
      "Estimate Amazon referral fees, FBA fulfillment fees, inbound shipping, and PPC ad spend to find your true per-unit net profit.",
    badge: "FBA Seller Estimator",
    defaultSalePrice: 34.99,
    defaultShippingCharged: 0,
    defaultItemCost: 8.5,
    defaultShippingCost: 1.75,
    supportsReverseMode: false,
    presets: [
      { label: "Small Standard Size (15% Ref + $3.22 FBA)", feePercent: 15.0, fixedFee: 3.22 },
      { label: "Large Standard 1 lb (15% Ref + $5.40 FBA)", feePercent: 15.0, fixedFee: 5.4 },
      { label: "Large Standard 2 lb (15% Ref + $6.85 FBA)", feePercent: 15.0, fixedFee: 6.85 },
      { label: "Large Bulky / Oversize (15% Ref + $9.73 FBA)", feePercent: 15.0, fixedFee: 9.73 },
    ],
    highlights: [
      "Combines Amazon's 15% referral fee with FBA pick, pack & weight-handling fulfillment tiers.",
      "Includes landed unit cost, inbound freight per unit, and optional Amazon PPC ACOS (%).",
      "Instant ROI and break-even price calculation for private label and wholesale.",
    ],
    faqs: [
      {
        q: "What are the main Amazon FBA seller fees?",
        a: "The two largest per-unit fees are the Referral Fee (typically 15% of the total sales price) and the FBA Fulfillment Fee (starting around $3.22 for small standard items based on size and weight).",
      },
    ],
  },
  {
    slug: "stripe-fee-calculator",
    platform: "stripe",
    name: "Stripe Fee Calculator",
    title: "Stripe Fee Calculator (2026) — Standard & Reverse Payout | FiscGrid",
    metaDescription:
      "Free Stripe fee calculator (2.9% + $0.30). Calculate exact Stripe processing fees or reverse-calculate how much to invoice to receive your target net payout.",
    h1: "Stripe Fee & Reverse Payout Calculator",
    subtitle:
      "Calculate Stripe card processing fees (2.9% + $0.30) or use Reverse Mode to find the exact invoice total needed to net your target amount.",
    badge: "Includes Reverse Invoice Mode",
    defaultSalePrice: 500,
    defaultShippingCharged: 0,
    defaultItemCost: 0,
    defaultShippingCost: 0,
    supportsReverseMode: true,
    presets: [
      { label: "US Standard Card (2.9% + $0.30)", feePercent: 2.9, fixedFee: 0.3 },
      { label: "International Card (+1.5% -> 4.4% + $0.30)", feePercent: 4.4, fixedFee: 0.3 },
      { label: "Intl + Currency Conversion (5.4% + $0.30)", feePercent: 5.4, fixedFee: 0.3 },
      { label: "In-Person Terminal (2.7% + $0.05)", feePercent: 2.7, fixedFee: 0.05 },
    ],
    highlights: [
      "Toggle 'Reverse Mode' to pass Stripe fees cleanly onto client invoices.",
      "Supports domestic US cards, international cards (+1.5%), and currency conversion (+1%).",
      "Zero sign-up, instant calculation as you type.",
    ],
    faqs: [
      {
        q: "How do I calculate how much to charge on Stripe to receive an exact amount?",
        a: "Use the formula: Charge = (Desired Net + $0.30) / (1 - 0.029). Simply switch on 'Reverse Mode' in FiscGrid above to compute it automatically.",
      },
    ],
  },
  {
    slug: "square-fee-calculator",
    platform: "square",
    name: "Square Fee Calculator",
    title: "Square Fee Calculator (2026) — POS, Online & Keyed-In | FiscGrid",
    metaDescription:
      "Calculate Square processing fees for in-person tap/chip (2.6% + $0.10), online (2.9% + $0.30), and keyed-in cards (3.5% + $0.15).",
    h1: "Square Processing Fee Calculator",
    subtitle:
      "Compare Square in-person POS, online checkout, and manually keyed-in card fees—plus reverse-calculate what to charge.",
    badge: "POS & Online Rates",
    defaultSalePrice: 200,
    defaultShippingCharged: 0,
    defaultItemCost: 0,
    defaultShippingCost: 0,
    supportsReverseMode: true,
    presets: [
      { label: "In-Person Tap / Chip / Swipe (2.6% + $0.10)", feePercent: 2.6, fixedFee: 0.1 },
      { label: "Online / Invoice / Payment Link (2.9% + $0.30)", feePercent: 2.9, fixedFee: 0.3 },
      { label: "Manually Keyed-In / Card on File (3.5% + $0.15)", feePercent: 3.5, fixedFee: 0.15 },
    ],
    highlights: [
      "Covers all three primary Square US pricing tiers in one click.",
      "Includes Reverse Mode so you know exactly what to bill a client to cover Square fees.",
    ],
    faqs: [
      {
        q: "What is Square's fee for in-person vs. online payments?",
        a: "Square typically charges 2.6% + $0.10 for in-person tapped/dipped cards, 2.9% + $0.30 for online/invoice payments, and 3.5% + $0.15 for manually keyed-in cards.",
      },
    ],
  },
  {
    slug: "copart-fee-calculator",
    platform: "copart",
    name: "Copart Fee Calculator",
    title: "Copart Auction Fee Calculator (2026) — Out-The-Door Cost | FiscGrid",
    metaDescription:
      "Estimate total Copart vehicle auction buyer fees, gate fee ($79), virtual bid fee, title fee, and towing cost before bidding.",
    h1: "Copart Auction Fee Calculator",
    subtitle:
      "Calculate your true out-the-door Copart auction cost including buyer fee %, $79 gate fee, virtual bid fee, and transport.",
    badge: "Auto Auction Estimator",
    defaultSalePrice: 4500,
    defaultShippingCharged: 0,
    defaultItemCost: 0,
    defaultShippingCost: 350,
    supportsReverseMode: false,
    presets: [
      { label: "Standard Online Bid (~10% + $79 Gate + $95 Virtual/Title)", feePercent: 10.0, fixedFee: 174 },
      { label: "Low-Value Lot <$1,500 (~12% + $79 Gate + $65 Virtual/Title)", feePercent: 12.0, fixedFee: 144 },
      { label: "High-Value Lot >$10,000 (~7.5% + $79 Gate + $145 Virtual/Title)", feePercent: 7.5, fixedFee: 224 },
    ],
    highlights: [
      "Factors in Copart's standard Gate Fee ($79), Virtual Bid Fee, and Environmental/Title fees.",
      "Add your estimated towing/transport cost to see your maximum safe bid price.",
    ],
    faqs: [
      {
        q: "What extra fees does Copart charge on top of the winning bid?",
        a: "Beyond the tiered Buyer Fee, Copart typically adds a $79 Gate Fee, a Virtual Bid Fee (for online live bidding), a $15 Environmental Fee, and optional title mailing/storage fees.",
      },
    ],
  },
  {
    slug: "paypal-fee-calculator",
    platform: "stripe",
    name: "PayPal Fee Calculator",
    title: "PayPal Fee Calculator (2026) — Goods & Services + Reverse Mode | FiscGrid",
    metaDescription:
      "Calculate 2026 PayPal fees (2.99% + $0.49, 3.49% + $0.49 checkout, 2.29% QR) or use Reverse Mode to find how much to invoice to receive your exact payout.",
    h1: "PayPal Fee & Reverse Payout Calculator",
    subtitle:
      "Calculate PayPal Goods & Services, Checkout, and International fees—or reverse-calculate what to request so you receive your full net amount.",
    badge: "Includes Reverse Invoice Mode",
    defaultSalePrice: 250,
    defaultShippingCharged: 0,
    defaultItemCost: 0,
    defaultShippingCost: 0,
    supportsReverseMode: true,
    presets: [
      { label: "Standard Goods & Services / Invoicing (2.99% + $0.49)", feePercent: 2.99, fixedFee: 0.49 },
      { label: "PayPal Checkout / Guest Card (3.49% + $0.49)", feePercent: 3.49, fixedFee: 0.49 },
      { label: "International Commercial (+1.5% → 4.49% + $0.49)", feePercent: 4.49, fixedFee: 0.49 },
      { label: "In-Person QR Code >$10 (2.29% + $0.09)", feePercent: 2.29, fixedFee: 0.09 },
    ],
    highlights: [
      "Updated with 2026 PayPal US commercial rates (2.99% + $0.49 for invoicing, 3.49% + $0.49 for Checkout).",
      "Toggle Reverse Mode to pass PayPal processing fees cleanly onto client invoices.",
    ],
    faqs: [
      {
        q: "How much does PayPal charge for Goods & Services in 2026?",
        a: "PayPal charges 2.99% + $0.49 for standard Goods & Services and PayPal Invoicing, and 3.49% + $0.49 for PayPal Checkout / Venmo / guest card payments in the US.",
      },
      {
        q: "How do I avoid losing money to PayPal fees when invoicing clients?",
        a: "Switch on Reverse Mode above to calculate the exact gross invoice amount so that after PayPal deducts 2.99% + $0.49, you still receive your full desired payout.",
      },
    ],
  },
  {
    slug: "etsy-fee-calculator",
    platform: "ebay",
    name: "Etsy Fee Calculator",
    title: "Etsy Fee Calculator (2026) — 6.5% Transaction, Payment & Profit | FiscGrid",
    metaDescription:
      "Calculate 2026 Etsy seller fees (6.5% transaction fee, 3% + $0.25 Etsy Payments, $0.20 listing fee, and 12–15% Offsite Ads) plus net profit.",
    h1: "Etsy Seller Fee & Profit Calculator",
    subtitle:
      "Estimate Etsy's 6.5% transaction fee, 3% + $0.25 payment processing, $0.20 listing fee, shipping costs, and optional Offsite Ads.",
    badge: "Updated 2026 Etsy Rates",
    defaultSalePrice: 45,
    defaultShippingCharged: 5,
    defaultItemCost: 12,
    defaultShippingCost: 4.75,
    supportsReverseMode: false,
    presets: [
      { label: "Standard US Etsy Sale (9.5% + $0.45 incl. Listing)", feePercent: 9.5, fixedFee: 0.45 },
      { label: "Etsy + Offsite Ads 15% (<$10k/yr shop)", feePercent: 24.5, fixedFee: 0.45 },
      { label: "Etsy + Offsite Ads 12% (>$10k/yr shop)", feePercent: 21.5, fixedFee: 0.45 },
    ],
    highlights: [
      "Combines Etsy's 6.5% Transaction Fee (applied to item + shipping) with 3% + $0.25 Etsy Payments and the $0.20 listing fee.",
      "Includes preset tiers for Etsy Offsite Ads (12% or 15%) and custom Promoted/Etsy Ads rate.",
    ],
    faqs: [
      {
        q: "What percentage does Etsy take per sale in 2026?",
        a: "Etsy charges a 6.5% transaction fee on the total order (item + shipping), plus 3% + $0.25 for Etsy Payments (US) and a $0.20 listing renewal fee—totaling roughly 9.5% + $0.45.",
      },
    ],
  },
];
