export type PricingToolMode = "3d-print" | "food" | "wrap" | "cake";

export interface PricingPreset {
  label: string;
  materialUnits: number;
  materialUnitCost: number;
  laborHours: number;
  laborRate: number;
  machineHours: number;
  machineRate: number;
  packagingCost: number;
  fixedOverhead: number;
  wastePct: number;
  targetMarginPct: number;
  batchQty: number;
}

export interface PricingToolConfig {
  slug: string;
  mode: PricingToolMode;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  materialUnitsLabel: string;
  materialUnitCostLabel: string;
  materialDivisor: number; // 1000 for grams->kg, 1 for sqft/batch
  laborLabel: string;
  machineLabel: string;
  machineRateLabel: string;
  packagingLabel: string;
  overheadLabel: string;
  batchQtyLabel: string;
  unitLabel: string;
  defaults: PricingPreset;
  presets: PricingPreset[];
  highlights: string[];
  faqs: { q: string; a: string }[];
}

export const PRICING_TOOLS: PricingToolConfig[] = [
  {
    slug: "3d-print-cost-calculator",
    mode: "3d-print",
    name: "3D Print Cost Calculator",
    title: "3D Print Cost & Pricing Calculator (2026) — Filament, Power & Margin | FiscGrid",
    metaDescription:
      "Calculate exact 3D printing costs including filament weight (g), electricity & machine wear, post-processing labor, failure buffer, and retail/wholesale pricing.",
    h1: "3D Print Cost & Pricing Calculator",
    subtitle:
      "Price your 3D printed parts accurately—factoring filament weight, print hours, electricity/wear, post-processing labor, failure buffer, and target margin.",
    badge: "Maker & Print Farm Suite",
    materialUnitsLabel: "Filament Weight (grams)",
    materialUnitCostLabel: "Spool Cost ($ / kg)",
    materialDivisor: 1000,
    laborLabel: "Prep & Post-Processing (hrs)",
    machineLabel: "Print Time (hours)",
    machineRateLabel: "Power & Wear ($ / hr)",
    packagingLabel: "Hardware & Packaging ($)",
    overheadLabel: "Slicing / Shop Overhead ($)",
    batchQtyLabel: "Parts per Batch (Qty)",
    unitLabel: "Part",
    defaults: {
      label: "Standard PLA Functional Part (120g, 5h)",
      materialUnits: 120,
      materialUnitCost: 22,
      laborHours: 0.25,
      laborRate: 25,
      machineHours: 5,
      machineRate: 0.65,
      packagingCost: 1.5,
      fixedOverhead: 1.0,
      wastePct: 10,
      targetMarginPct: 60,
      batchQty: 1,
    },
    presets: [
      {
        label: "PLA Mini / Figurine (45g, 3h)",
        materialUnits: 45,
        materialUnitCost: 22,
        laborHours: 0.2,
        laborRate: 25,
        machineHours: 3,
        machineRate: 0.55,
        packagingCost: 1.25,
        fixedOverhead: 0.75,
        wastePct: 10,
        targetMarginPct: 65,
        batchQty: 1,
      },
      {
        label: "PETG / ABS Bracket (180g, 7h)",
        materialUnits: 180,
        materialUnitCost: 26,
        laborHours: 0.35,
        laborRate: 30,
        machineHours: 7,
        machineRate: 0.75,
        packagingCost: 2.0,
        fixedOverhead: 1.5,
        wastePct: 12,
        targetMarginPct: 60,
        batchQty: 1,
      },
      {
        label: "Carbon Fiber Nylon (150g, 8h)",
        materialUnits: 150,
        materialUnitCost: 68,
        laborHours: 0.5,
        laborRate: 35,
        machineHours: 8,
        machineRate: 1.25,
        packagingCost: 2.5,
        fixedOverhead: 2.0,
        wastePct: 15,
        targetMarginPct: 55,
        batchQty: 1,
      },
      {
        label: "Print Farm Batch (10x Units, 600g)",
        materialUnits: 600,
        materialUnitCost: 20,
        laborHours: 1.0,
        laborRate: 25,
        machineHours: 14,
        machineRate: 0.65,
        packagingCost: 8.0,
        fixedOverhead: 3.0,
        wastePct: 8,
        targetMarginPct: 55,
        batchQty: 10,
      },
    ],
    highlights: [
      "Converts filament weight in grams directly against your $/kg spool price and adds a failure/purge waste buffer.",
      "Accounts for unattended printer time (electricity + nozzle/belt depreciation) separately from hands-on post-processing labor.",
      "Generates both Suggested Retail Price and Wholesale/Bulk Price plus a 1-click Client Quote PDF.",
    ],
    faqs: [
      {
        q: "How much should I charge per hour for 3D printing?",
        a: "Most print farms charge $0.50–$1.50/hr for machine time (covering electricity and maintenance) plus $20–$35/hr for active design, support removal, and assembly labor, then apply a 50%–65% gross margin.",
      },
      {
        q: "What failure buffer percentage should I use for 3D prints?",
        a: "A 10% buffer is standard for tuned PLA/PETG printers, while engineering filaments like ABS, ASA, or Carbon Fiber Nylon typically warrant 12%–15%.",
      },
    ],
  },
  {
    slug: "food-cost-calculator",
    mode: "food",
    name: "Food Cost Calculator",
    title: "Food Cost Calculator (2026) — Recipe Cost, Food Cost % & Menu Price | FiscGrid",
    metaDescription:
      "Free restaurant & catering food cost calculator. Compute recipe cost per serving, food cost percentage (28%–35% target), labor, packaging, and menu price.",
    h1: "Food Cost & Menu Pricing Calculator",
    subtitle:
      "Calculate exact recipe cost per serving, true food cost percentage, kitchen labor, packaging, and profitable menu or catering prices.",
    badge: "Restaurant & Catering Suite",
    materialUnitsLabel: "Ingredient Batch Multiplier",
    materialUnitCostLabel: "Raw Ingredients Cost ($)",
    materialDivisor: 1,
    laborLabel: "Prep & Kitchen Labor (hrs)",
    machineLabel: "Cooking / Oven Time (hrs)",
    machineRateLabel: "Kitchen Utilities ($ / hr)",
    packagingLabel: "To-Go Boxes & Garnish ($)",
    overheadLabel: "Kitchen Overhead ($)",
    batchQtyLabel: "Servings / Portions",
    unitLabel: "Serving",
    defaults: {
      label: "Signature Entree Batch (10 Servings)",
      materialUnits: 1,
      materialUnitCost: 48,
      laborHours: 1.5,
      laborRate: 20,
      machineHours: 1,
      machineRate: 4.5,
      packagingCost: 6.5,
      fixedOverhead: 5.0,
      wastePct: 8,
      targetMarginPct: 68,
      batchQty: 10,
    },
    presets: [
      {
        label: "Quick-Service Bowl (12 Servings)",
        materialUnits: 1,
        materialUnitCost: 38,
        laborHours: 1.0,
        laborRate: 18,
        machineHours: 0.75,
        machineRate: 3.5,
        packagingCost: 8.4,
        fixedOverhead: 4.0,
        wastePct: 6,
        targetMarginPct: 70,
        batchQty: 12,
      },
      {
        label: "Fine Dining Entree (8 Plates)",
        materialUnits: 1,
        materialUnitCost: 76,
        laborHours: 2.0,
        laborRate: 26,
        machineHours: 1.5,
        machineRate: 5.0,
        packagingCost: 0,
        fixedOverhead: 10.0,
        wastePct: 10,
        targetMarginPct: 68,
        batchQty: 8,
      },
      {
        label: "Catering Tray (25 Guests)",
        materialUnits: 1,
        materialUnitCost: 115,
        laborHours: 2.5,
        laborRate: 22,
        machineHours: 2.0,
        machineRate: 4.5,
        packagingCost: 16.0,
        fixedOverhead: 12.0,
        wastePct: 7,
        targetMarginPct: 62,
        batchQty: 25,
      },
    ],
    highlights: [
      "Displays your Ingredient Food Cost % against the 28%–35% restaurant industry benchmark.",
      "Includes kitchen prep labor, spoilage/trim waste %, and takeout packaging so delivery orders stay profitable.",
      "Export a clean Menu Costing Sheet CSV or Client Catering Quote PDF in one click.",
    ],
    faqs: [
      {
        q: "What is a good food cost percentage for a restaurant?",
        a: "Most profitable restaurants target a raw ingredient food cost percentage between 28% and 35% of the menu price, leaving enough margin to cover kitchen labor, rent, and profit.",
      },
      {
        q: "How do I calculate menu price from food cost?",
        a: "Divide your total cost per serving by (1 − Target Profit Margin %), or divide raw ingredient cost by your target food cost percentage (e.g., $4.50 ÷ 0.30 = $15.00 menu price).",
      },
    ],
  },
  {
    slug: "vehicle-wrap-pricing-calculator",
    mode: "wrap",
    name: "Vehicle Wrap Pricing Calculator",
    title: "Vehicle Wrap Pricing Calculator (2026) — Vinyl SqFt, Labor & Quote | FiscGrid",
    metaDescription:
      "Calculate vehicle wrap quotes accurately. Factor in vinyl & overlaminate cost per sq ft, print/install hours, waste buffer, and shop profit margin.",
    h1: "Vehicle Wrap Pricing & Quote Calculator",
    subtitle:
      "Generate accurate commercial and color-change vehicle wrap quotes—combining vinyl sq ft, overlaminate, design/install hours, and shop margin.",
    badge: "Sign & Wrap Shop Estimator",
    materialUnitsLabel: "Vinyl Area (Sq Ft)",
    materialUnitCostLabel: "Vinyl + Laminate ($ / Sq Ft)",
    materialDivisor: 1,
    laborLabel: "Design & Install Labor (hrs)",
    machineLabel: "Printer / Plotter Run (hrs)",
    machineRateLabel: "Ink & Machine ($ / hr)",
    packagingLabel: "Prep / Primer / Blades ($)",
    overheadLabel: "Bay / Shop Overhead ($)",
    batchQtyLabel: "Number of Vehicles",
    unitLabel: "Vehicle",
    defaults: {
      label: "Full Commercial Sedan / SUV Wrap (250 sq ft)",
      materialUnits: 250,
      materialUnitCost: 3.25,
      laborHours: 16,
      laborRate: 45,
      machineHours: 4,
      machineRate: 18,
      packagingCost: 45,
      fixedOverhead: 120,
      wastePct: 12,
      targetMarginPct: 50,
      batchQty: 1,
    },
    presets: [
      {
        label: "Partial Wrap / Commercial Decals (110 sq ft)",
        materialUnits: 110,
        materialUnitCost: 3.1,
        laborHours: 7,
        laborRate: 45,
        machineHours: 2,
        machineRate: 16,
        packagingCost: 25,
        fixedOverhead: 75,
        wastePct: 10,
        targetMarginPct: 52,
        batchQty: 1,
      },
      {
        label: "Full Color-Change Coupe/Sedan (240 sq ft)",
        materialUnits: 240,
        materialUnitCost: 4.1,
        laborHours: 20,
        laborRate: 50,
        machineHours: 0,
        machineRate: 0,
        packagingCost: 55,
        fixedOverhead: 140,
        wastePct: 15,
        targetMarginPct: 48,
        batchQty: 1,
      },
      {
        label: "Sprinter / Box Van Full Wrap (380 sq ft)",
        materialUnits: 380,
        materialUnitCost: 3.25,
        laborHours: 24,
        laborRate: 45,
        machineHours: 6,
        machineRate: 18,
        packagingCost: 65,
        fixedOverhead: 160,
        wastePct: 12,
        targetMarginPct: 50,
        batchQty: 1,
      },
      {
        label: "Fleet Package (5x Cargo Vans, 1,500 sq ft)",
        materialUnits: 1500,
        materialUnitCost: 2.95,
        laborHours: 90,
        laborRate: 42,
        machineHours: 22,
        machineRate: 16,
        packagingCost: 220,
        fixedOverhead: 500,
        wastePct: 10,
        targetMarginPct: 45,
        batchQty: 5,
      },
    ],
    highlights: [
      "Calculates vinyl + overlaminate material cost by square foot plus a 10%–15% overlap/re-print waste buffer.",
      "Separates shop bay overhead, printer ink/run time, and skilled installer labor hours.",
      "Outputs per-vehicle quote, effective $/sq ft rate, and fleet discount tier in a 1-click Client Quote PDF.",
    ],
    faqs: [
      {
        q: "How much does a full vehicle wrap cost to produce vs. quote?",
        a: "Materials for a 250 sq ft full wrap typically cost $750–$1,050 (including waste), while 16–22 hours of skilled labor plus shop overhead bring total shop cost to $1,700–$2,300. At a 48%–50% gross margin, shops typically quote $3,400–$4,500.",
      },
      {
        q: "How much waste factor should I add for vehicle wraps?",
        a: "Most wrap shops add a 10%–15% waste buffer to cover panel overlaps, trimming, bumper contours, and occasional re-prints.",
      },
    ],
  },
  {
    slug: "cake-pricing-calculator",
    mode: "cake",
    name: "Cake Pricing Calculator",
    title: "Cake Pricing Calculator (2026) — Ingredients, Decorating Labor & Profit | FiscGrid",
    metaDescription:
      "Calculate custom cake prices accurately. Factor in baking ingredients, fondant, decorating hours, cake boards/boxes, overhead, and target profit margin.",
    h1: "Custom Cake Pricing Calculator",
    subtitle:
      "Stop undercharging for custom cakes—calculate ingredients, baking & decorating hours, boxes/boards, kitchen overhead, and your true profit margin.",
    badge: "Bakery & Home Baker Suite",
    materialUnitsLabel: "Recipe Batch Multiplier",
    materialUnitCostLabel: "Ingredients & Fondant ($)",
    materialDivisor: 1,
    laborLabel: "Baking & Decorating (hrs)",
    machineLabel: "Oven / Mixer Run (hrs)",
    machineRateLabel: "Kitchen Power ($ / hr)",
    packagingLabel: "Cake Board, Box & Toppers ($)",
    overheadLabel: "Delivery Prep / Misc ($)",
    batchQtyLabel: "Total Servings",
    unitLabel: "Serving",
    defaults: {
      label: "2-Tier Custom Buttercream Cake (40 Servings)",
      materialUnits: 1,
      materialUnitCost: 34,
      laborHours: 4.5,
      laborRate: 25,
      machineHours: 2.0,
      machineRate: 2.0,
      packagingCost: 14,
      fixedOverhead: 8,
      wastePct: 8,
      targetMarginPct: 50,
      batchQty: 40,
    },
    presets: [
      {
        label: "Single-Tier Birthday Cake (16 Servings)",
        materialUnits: 1,
        materialUnitCost: 18,
        laborHours: 2.5,
        laborRate: 24,
        machineHours: 1.0,
        machineRate: 1.8,
        packagingCost: 8,
        fixedOverhead: 5,
        wastePct: 8,
        targetMarginPct: 50,
        batchQty: 16,
      },
      {
        label: "2-Tier Custom Fondant/Floral (45 Servings)",
        materialUnits: 1,
        materialUnitCost: 42,
        laborHours: 6.0,
        laborRate: 28,
        machineHours: 2.5,
        machineRate: 2.0,
        packagingCost: 18,
        fixedOverhead: 10,
        wastePct: 10,
        targetMarginPct: 52,
        batchQty: 45,
      },
      {
        label: "3-Tier Wedding Cake (100 Servings)",
        materialUnits: 1,
        materialUnitCost: 85,
        laborHours: 11.0,
        laborRate: 32,
        machineHours: 4.0,
        machineRate: 2.2,
        packagingCost: 36,
        fixedOverhead: 25,
        wastePct: 10,
        targetMarginPct: 55,
        batchQty: 100,
      },
    ],
    highlights: [
      "Tracks both total custom cake quote and exact Price per Serving (essential for wedding and event clients).",
      "Values your decorating hours fairly alongside ingredients, dowels, cake boards, and boxes.",
      "Download a branded Client Cake Quote PDF or CSV breakdown in one click.",
    ],
    faqs: [
      {
        q: "How do professional bakers price custom cakes?",
        a: "Calculate your full ingredient, board/box, overhead, and hourly decorating labor costs, then apply a 45%–55% gross profit margin. For wedding cakes, this typically translates to $5–$10+ per serving depending on complexity.",
      },
      {
        q: "Should I charge separately for cake boards, dowels, and boxes?",
        a: "Yes—or include them directly in your packaging cost line item above so they are never eaten out of your profit margin.",
      },
    ],
  },
];
