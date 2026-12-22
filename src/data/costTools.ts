export type CostCalcType =
  | "area_sqft"
  | "concrete_slab"
  | "linear_fence"
  | "fence_post_depth"
  | "painting"
  | "windows"
  | "moving";

export interface CostTier {
  label: string;
  materialRate: number;
  laborRate: number;
}

export interface CostToolConfig {
  slug: string;
  calcType: CostCalcType;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  primaryDimLabel: string;
  secondaryDimLabel: string;
  extraParamLabel?: string;
  defaultPrimaryDim: number;
  defaultSecondaryDim: number;
  defaultExtraParam: number;
  defaultWastePct: number;
  defaultPrepCost: number;
  unitCoverage?: number; // e.g. 15 sqft per box, 100 sqft per roof square
  unitCoverageLabel?: string;
  tiers: [CostTier, CostTier, CostTier];
  highlights: string[];
  faqs: { q: string; a: string }[];
}

export const COST_TOOLS: CostToolConfig[] = [
  {
    slug: "fence-cost-calculator",
    calcType: "linear_fence",
    name: "Fence Cost Calculator",
    title: "Fence Cost Calculator (2026) — Wood, Vinyl & Chain Link Estimate | FiscGrid",
    metaDescription:
      "Calculate fence installation cost by linear foot, gate count, material tier (chain link, pine, cedar/vinyl), posts needed, and labor.",
    h1: "Fence Installation Cost Calculator",
    subtitle:
      "Estimate total fence material, posts, gates, and installation labor by linear footage—ready for homeowner budgets or contractor quotes.",
    badge: "Linear Foot & Gate Estimator",
    primaryDimLabel: "Fence Length (Linear Ft)",
    secondaryDimLabel: "Number of Gates",
    defaultPrimaryDim: 160,
    defaultSecondaryDim: 2,
    defaultExtraParam: 0,
    defaultWastePct: 5,
    defaultPrepCost: 250,
    tiers: [
      { label: "Economy (Chain Link)", materialRate: 14, laborRate: 10 },
      { label: "Standard (Pressure-Treated Pine)", materialRate: 21, laborRate: 14 },
      { label: "Premium (Cedar / Vinyl Privacy)", materialRate: 34, laborRate: 17 },
    ],
    highlights: [
      "Automatically calculates posts needed (8-ft spacing + corner/gate posts) and 8-ft fence panels.",
      "Includes per-gate hardware & framing allowance ($225/gate) plus old fence tear-out.",
      "Download a 1-Click Client Estimate PDF or CSV material summary.",
    ],
    faqs: [
      {
        q: "How much does a 150–200 ft fence cost installed in 2026?",
        a: "Installed fencing typically runs $24–$35/linear ft for pressure-treated wood and $38–$55/linear ft for vinyl or cedar privacy fencing, putting a 160-ft project around $4,200–$8,500 depending on gates and terrain.",
      },
      {
        q: "How many posts do I need for a fence?",
        a: "Divide your total linear footage by 8 feet (standard panel width), add 1 end post, and add 1 extra post per gate.",
      },
    ],
  },
  {
    slug: "fence-post-depth-calculator",
    calcType: "fence_post_depth",
    name: "Fence Post Depth Calculator",
    title: "Fence Post Depth & Concrete Calculator (2026) — Hole Depth & Bags | FiscGrid",
    metaDescription:
      "Calculate exact fence post hole depth using the 1/3 rule + frost line buffer, total post length needed, and 50-lb concrete bags required.",
    h1: "Fence Post Depth & Concrete Calculator",
    subtitle:
      "Calculate frost-safe fence post hole depth, total lumber post length, and exact 50-lb concrete bags needed so your fence never leans.",
    badge: "1/3 Rule + Frost Line",
    primaryDimLabel: "Above-Ground Height (Ft)",
    secondaryDimLabel: "Total Number of Posts",
    extraParamLabel: "Frost / Soft-Soil Buffer (In)",
    defaultPrimaryDim: 6,
    defaultSecondaryDim: 22,
    defaultExtraParam: 0,
    defaultWastePct: 10,
    defaultPrepCost: 0,
    tiers: [
      { label: "4x4 Wood Post (2 bags/post)", materialRate: 16, laborRate: 6 },
      { label: "2.5\" Steel Post (2 bags/post)", materialRate: 24, laborRate: 6 },
      { label: "6x6 Heavy Gate Post (3 bags/post)", materialRate: 34, laborRate: 6 },
    ],
    highlights: [
      "Applies the structural 1/3 bury rule (e.g., 6-ft fence = 36-inch hole depth, 24-inch minimum) plus optional frost-line buffer.",
      "Outputs exact total post length needed (e.g., 9-ft or 10-ft posts) and 50-lb concrete bag count with waste.",
      "Estimates combined post lumber and concrete material cost in seconds.",
    ],
    faqs: [
      {
        q: "How deep should fence posts be buried for a 6-foot fence?",
        a: "Following the 1/3 rule, a 6-foot above-ground fence requires a 36-inch (3-foot) deep hole using 9-foot or 10-foot posts. In cold climates, dig below your local frost line.",
      },
      {
        q: "How many bags of concrete per fence post?",
        a: "A standard 4x4 post in a 10–12 inch diameter, 36-inch deep hole typically uses two 50-lb bags of fast-setting concrete, while 6x6 gate posts require 3 bags.",
      },
    ],
  },
  {
    slug: "tile-calculator",
    calcType: "area_sqft",
    name: "Tile Calculator",
    title: "Tile Calculator (2026) — Sq Ft, Boxes Needed & Installation Cost | FiscGrid",
    metaDescription:
      "Calculate tile square footage, 10%–15% cut waste, boxes of tile needed, thinset/grout materials, and professional tile installation cost.",
    h1: "Tile Square Footage & Cost Calculator",
    subtitle:
      "Measure floor or wall tile area, add cut waste, determine exact boxes to order, and estimate materials + pro installation labor.",
    badge: "Sq Ft, Boxes & Labor",
    primaryDimLabel: "Room Length (Ft)",
    secondaryDimLabel: "Room Width (Ft)",
    defaultPrimaryDim: 14,
    defaultSecondaryDim: 12,
    defaultWastePct: 10,
    defaultExtraParam: 0,
    defaultPrepCost: 180,
    unitCoverage: 15,
    unitCoverageLabel: "Tile Boxes (15 sq ft/box)",
    tiers: [
      { label: "Economy Ceramic ($2.50/sq ft)", materialRate: 2.5, laborRate: 7.5 },
      { label: "Standard Porcelain ($5.50/sq ft)", materialRate: 5.5, laborRate: 9.5 },
      { label: "Premium Natural Stone ($11/sq ft)", materialRate: 11, laborRate: 13 },
    ],
    highlights: [
      "Converts room dimensions into total square feet plus a 10%–15% diagonal/cut waste factor.",
      "Shows exact number of 15-sq-ft tile boxes to buy so you never run short mid-install.",
      "Separates tile material cost, thinset/backboard prep, and installer labor.",
    ],
    faqs: [
      {
        q: "How much extra tile should I order for waste?",
        a: "Add 10% for standard straight-lay grid patterns and 15% for diagonal, herringbone, or rooms with many corners and alcoves.",
      },
    ],
  },
  {
    slug: "concrete-slab-cost-calculator",
    calcType: "concrete_slab",
    name: "Concrete Slab Cost Calculator",
    title: "Concrete Slab Cost Calculator (2026) — Cubic Yards & Pour Estimate | FiscGrid",
    metaDescription:
      "Calculate concrete cubic yards needed, 80-lb bags equivalent, ready-mix delivery cost, rebar/forming prep, and finishing labor for slabs & patios.",
    h1: "Concrete Slab & Cubic Yard Calculator",
    subtitle:
      "Calculate exact cubic yards of concrete by length, width, and slab thickness (4\"–6\"), plus ready-mix material, rebar prep, and finishing labor.",
    badge: "Cubic Yards & Pour Cost",
    primaryDimLabel: "Slab Length (Ft)",
    secondaryDimLabel: "Slab Width (Ft)",
    extraParamLabel: "Slab Thickness (Inches)",
    defaultPrimaryDim: 20,
    defaultSecondaryDim: 20,
    defaultExtraParam: 4,
    defaultWastePct: 10,
    defaultPrepCost: 450,
    tiers: [
      { label: "Standard 3,000 PSI Broom Finish", materialRate: 155, laborRate: 4.5 },
      { label: "4,000 PSI Fiber-Reinforced Slab", materialRate: 175, laborRate: 5.5 },
      { label: "Stamped / Decorative Patio", materialRate: 195, laborRate: 10.5 },
    ],
    highlights: [
      "Computes exact Cubic Yards ((L × W × Thickness/12) ÷ 27) plus 10% pour overage.",
      "Also shows equivalent 80-lb concrete bags for small DIY pad comparisons.",
      "Combines ready-mix $/cubic yard with per-sq-ft forming, pouring, and finishing labor.",
    ],
    faqs: [
      {
        q: "How much does a 20x20 concrete slab cost in 2026?",
        a: "A 20×20 (400 sq ft) 4-inch slab requires about 5.4 cubic yards (including 10% waste) and typically costs $3,200–$5,500 professionally poured and finished, or more for stamped decorative concrete.",
      },
    ],
  },
  {
    slug: "moving-cost-calculator",
    calcType: "moving",
    name: "Moving Cost Calculator",
    title: "Moving Cost Calculator (2026) — Local & Long-Distance Estimate | FiscGrid",
    metaDescription:
      "Estimate local or long-distance moving costs based on home size (bedrooms), mileage, service tier (DIY truck vs. full-service), and packing.",
    h1: "Moving Cost & Distance Calculator",
    subtitle:
      "Compare DIY truck rental, hybrid container/labor, and full-service movers by home size and distance.",
    badge: "Local & Long-Distance",
    primaryDimLabel: "Distance (Miles)",
    secondaryDimLabel: "Home Size (Bedrooms)",
    defaultPrimaryDim: 120,
    defaultSecondaryDim: 3,
    defaultExtraParam: 0,
    defaultWastePct: 10,
    defaultPrepCost: 150,
    tiers: [
      { label: "DIY Rental Truck + Fuel", materialRate: 1.4, laborRate: 110 },
      { label: "Hybrid Pod + Loading Labor", materialRate: 2.2, laborRate: 360 },
      { label: "Full-Service Moving Crew", materialRate: 3.1, laborRate: 680 },
    ],
    highlights: [
      "Models both distance-based linehaul/fuel rates and bedroom-based loading/crew hours.",
      "Includes a 10% contingency buffer for fuel surcharges, stairs, or heavy-item handling.",
      "Compare DIY vs. Full-Service quotes side by side and export a budget PDF.",
    ],
    faqs: [
      {
        q: "How much does it cost to move a 3-bedroom house?",
        a: "A local 3-bedroom move typically runs $1,200–$2,400 with full-service movers, while long-distance moves range from $2,500–$6,000+ depending on mileage and packing.",
      },
    ],
  },
  {
    slug: "bathroom-remodel-cost-calculator",
    calcType: "area_sqft",
    name: "Bathroom Remodel Cost Calculator",
    title: "Bathroom Remodel Cost Calculator (2026) — Budget & Labor Estimate | FiscGrid",
    metaDescription:
      "Estimate bathroom remodel costs by square footage and finish tier (cosmetic refresh, mid-range gut, or luxury spa remodel).",
    h1: "Bathroom Remodel Cost Estimator",
    subtitle:
      "Plan your bathroom renovation budget by square footage, finish tier, plumbing/tile labor, and contingency reserve.",
    badge: "Home Renovation Estimator",
    primaryDimLabel: "Bathroom Length (Ft)",
    secondaryDimLabel: "Bathroom Width (Ft)",
    defaultPrimaryDim: 10,
    defaultSecondaryDim: 8,
    defaultExtraParam: 0,
    defaultWastePct: 10,
    defaultPrepCost: 1200,
    tiers: [
      { label: "Cosmetic Refresh (Paint, Vanity, Trim)", materialRate: 45, laborRate: 55 },
      { label: "Standard Mid-Range Remodel", materialRate: 85, laborRate: 115 },
      { label: "Luxury Custom Tile & Wet Room", materialRate: 145, laborRate: 175 },
    ],
    highlights: [
      "Models material fixtures (vanity, tile, glass, plumbing trim) separately from licensed trade labor.",
      "Includes a 10% hidden-damage contingency buffer (crucial for subfloor or plumbing surprises).",
      "Exports a clean 1-Click Remodel Budget PDF for homeowners or contractors.",
    ],
    faqs: [
      {
        q: "What is the average cost of a bathroom remodel in 2026?",
        a: "A cosmetic refresh for a 5×8 or 8×10 bath typically costs $7,000–$10,000, a full mid-range remodel averages $15,000–$22,000, and luxury custom remodels exceed $28,000.",
      },
    ],
  },
  {
    slug: "carpet-installation-cost-calculator",
    calcType: "area_sqft",
    name: "Carpet Installation Cost Calculator",
    title: "Carpet Installation Cost Calculator (2026) — Sq Ft, Sq Yd & Pad | FiscGrid",
    metaDescription:
      "Calculate carpet square yards needed, padding & carpet material cost, old carpet haul-away, and installation labor.",
    h1: "Carpet Installation Cost Calculator",
    subtitle:
      "Convert room dimensions into square feet and square yards, add pattern waste, and estimate carpet, pad, and installation labor.",
    badge: "Sq Ft & Square Yards",
    primaryDimLabel: "Room Length (Ft)",
    secondaryDimLabel: "Room Width (Ft)",
    defaultPrimaryDim: 16,
    defaultSecondaryDim: 14,
    defaultExtraParam: 0,
    defaultWastePct: 10,
    defaultExtraParamUnused: undefined,
    defaultPrepCost: 120,
    unitCoverage: 9,
    unitCoverageLabel: "Square Yards Needed (9 sq ft/yd)",
    tiers: [
      { label: "Economy Polyester + Pad", materialRate: 2.4, laborRate: 1.5 },
      { label: "Standard Stain-Resistant Nylon", materialRate: 4.2, laborRate: 1.85 },
      { label: "Plush Wool / Luxury Cut Pile", materialRate: 7.5, laborRate: 2.35 },
    ],
    highlights: [
      "Automatically converts square feet into Square Yards (÷ 9) since carpet rolls are priced by the square yard.",
      "Factors in 10% seam/roll waste plus old carpet removal & furniture moving prep.",
    ],
    faqs: [
      {
        q: "How much does carpet installation cost per square foot?",
        a: "Installed carpet + 8-lb padding typically costs $3.90–$6.50/sq ft for standard nylon and $8–$11/sq ft for premium wool.",
      },
    ],
  } as CostToolConfig,
  {
    slug: "interior-painting-cost-calculator",
    calcType: "painting",
    name: "Interior Painting Cost Calculator",
    title: "Interior Painting Cost Calculator (2026) — Gallons & Labor | FiscGrid",
    metaDescription:
      "Calculate wall square footage, gallons of paint needed (350 sq ft/gal), coats, paint tier, and pro interior painting cost.",
    h1: "Interior Painting & Gallon Calculator",
    subtitle:
      "Measure paintable wall area (minus doors/windows), determine exact gallons needed per coat, and estimate paint + labor cost.",
    badge: "Wall Area & Gallons",
    primaryDimLabel: "Room Length (Ft)",
    secondaryDimLabel: "Room Width (Ft)",
    extraParamLabel: "Number of Coats",
    defaultPrimaryDim: 16,
    defaultSecondaryDim: 14,
    defaultExtraParam: 2,
    defaultWastePct: 10,
    defaultPrepCost: 125,
    tiers: [
      { label: "Economy Builder Grade ($32/gal)", materialRate: 32, laborRate: 1.65 },
      { label: "Standard Eggshell/Matte ($52/gal)", materialRate: 52, laborRate: 2.25 },
      { label: "Premium Zero-VOC Washable ($78/gal)", materialRate: 78, laborRate: 2.95 },
    ],
    highlights: [
      "Calculates 9-ft ceiling wall perimeter minus standard doors/windows, at 350 sq ft coverage per gallon.",
      "Multiplies coverage by number of coats and adds 10% touch-up reserve.",
    ],
    faqs: [
      {
        q: "How many gallons of paint do I need for a room?",
        a: "One gallon covers roughly 350 sq ft per coat. A typical 14×16 room (~500 sq ft of paintable walls) needs 3 gallons for 2 full coats.",
      },
    ],
  },
  {
    slug: "asphalt-driveway-cost-calculator",
    calcType: "area_sqft",
    name: "Asphalt Driveway Cost Calculator",
    title: "Asphalt Driveway Cost Calculator (2026) — Sq Ft, Tons & Paving | FiscGrid",
    metaDescription:
      "Estimate hot-mix asphalt driveway paving cost by length and width, tonnage needed, grading/base prep, and contractor labor.",
    h1: "Asphalt Driveway Cost Estimator",
    subtitle:
      "Calculate driveway square footage, hot-mix asphalt tonnage, gravel base prep, and total paving cost.",
    badge: "Paving & Tonnage Estimator",
    primaryDimLabel: "Driveway Length (Ft)",
    secondaryDimLabel: "Driveway Width (Ft)",
    defaultPrimaryDim: 50,
    defaultSecondaryDim: 16,
    defaultExtraParam: 0,
    defaultWastePct: 5,
    defaultPrepCost: 650,
    unitCoverage: 54,
    unitCoverageLabel: "Hot-Mix Asphalt (Tons @ 3\")",
    tiers: [
      { label: "Overlay / Resurface (2\" Topcoat)", materialRate: 2.6, laborRate: 2.2 },
      { label: "Standard Full Driveway (3\" Compacted)", materialRate: 3.8, laborRate: 3.2 },
      { label: "Heavy-Duty Commercial / RV (4\")", materialRate: 5.2, laborRate: 4.1 },
    ],
    highlights: [
      "Estimates hot-mix asphalt tonnage (~1 ton per 54 sq ft at 3 inches compacted) plus grading/base prep.",
      "Compares overlay resurfacing vs. full-depth new driveway installation.",
    ],
    faqs: [
      {
        q: "How much does an asphalt driveway cost per square foot?",
        a: "New residential asphalt driveways typically cost $5–$9 per square foot installed, while resurfacing over an existing sound base runs $3–$5/sq ft.",
      },
    ],
  },
  {
    slug: "window-replacement-cost-calculator",
    calcType: "windows",
    name: "Window Replacement Cost Calculator",
    title: "Window Replacement Cost Calculator (2026) — Per Window & Total | FiscGrid",
    metaDescription:
      "Calculate window replacement cost by window count, glass/frame tier (vinyl, Energy Star Low-E, wood/fiberglass), and installation labor.",
    h1: "Window Replacement Cost Calculator",
    subtitle:
      "Estimate total window replacement cost across vinyl, Energy-Star Low-E, and custom fiberglass/wood frames including installation labor.",
    badge: "Per-Window & Install",
    primaryDimLabel: "Number of Windows",
    secondaryDimLabel: "Oversize / Bay Windows",
    defaultPrimaryDim: 8,
    defaultSecondaryDim: 1,
    defaultExtraParam: 0,
    defaultWastePct: 5,
    defaultPrepCost: 200,
    tiers: [
      { label: "Standard Double-Hung Vinyl", materialRate: 380, laborRate: 220 },
      { label: "Energy-Star Double-Pane Low-E", materialRate: 560, laborRate: 260 },
      { label: "Premium Fiberglass / Wood-Clad", materialRate: 920, laborRate: 340 },
    ],
    highlights: [
      "Accounts for standard windows plus larger/bay window premiums (1.8x unit factor).",
      "Separates window unit cost from pro flashing, trim, and old-window disposal labor.",
    ],
    faqs: [
      {
        q: "How much does it cost to replace 8 windows in 2026?",
        a: "Replacing 8 standard windows with Energy-Star vinyl units typically costs $5,500–$8,000 installed ($680–$1,000 per window all-in).",
      },
    ],
  },
  {
    slug: "metal-roof-cost-calculator",
    calcType: "area_sqft",
    name: "Metal Roof Cost Calculator",
    title: "Metal Roof Cost Calculator (2026) — Squares, Panels & Standing Seam | FiscGrid",
    metaDescription:
      "Calculate metal roof area, roofing squares (100 sq ft), ribbed vs. standing seam material cost, tear-off prep, and installation labor.",
    h1: "Metal Roof Cost & Squares Calculator",
    subtitle:
      "Estimate roofing squares, metal panel waste, underlayment/tear-off prep, and installation cost for corrugated or standing seam roofs.",
    badge: "Roofing Squares & Labor",
    primaryDimLabel: "Roof Footprint Length (Ft)",
    secondaryDimLabel: "Roof Footprint Width (Ft)",
    defaultPrimaryDim: 50,
    defaultSecondaryDim: 36,
    defaultExtraParam: 0,
    defaultWastePct: 12,
    defaultPrepCost: 1100,
    unitCoverage: 100,
    unitCoverageLabel: "Roofing Squares (100 sq ft/sq)",
    tiers: [
      { label: "Exposed-Fastener Ribbed Steel", materialRate: 3.4, laborRate: 4.1 },
      { label: "Hidden-Fastener Metal Shingles", materialRate: 5.5, laborRate: 5.8 },
      { label: "24-Gauge Standing Seam Steel", materialRate: 7.2, laborRate: 7.5 },
    ],
    highlights: [
      "Converts roof dimensions into Roofing Squares (100 sq ft each) with 12% ridge/hip/valley cut waste.",
      "Compares ribbed steel panels against 24-gauge standing seam metal roofing.",
    ],
    faqs: [
      {
        q: "How much does a metal roof cost on an 1,800 sq ft home?",
        a: "An 1,800 sq ft roof (~20 squares with waste) typically costs $14,000–$18,000 for ribbed steel or $24,000–$30,000 for standing seam installed.",
      },
    ],
  },
  {
    slug: "laminate-flooring-calculator",
    calcType: "area_sqft",
    name: "Laminate Flooring Calculator",
    title: "Laminate Flooring Calculator (2026) — Sq Ft, Boxes & Install Cost | FiscGrid",
    metaDescription:
      "Calculate laminate flooring square footage, boxes needed (20 sq ft/box), underlayment, and DIY vs. pro installation cost.",
    h1: "Laminate Flooring & Box Calculator",
    subtitle:
      "Calculate total floor area, 10% plank waste, exact laminate boxes to order, and installation cost.",
    badge: "Sq Ft & Boxes Needed",
    primaryDimLabel: "Room Length (Ft)",
    secondaryDimLabel: "Room Width (Ft)",
    defaultPrimaryDim: 20,
    defaultSecondaryDim: 15,
    defaultExtraParam: 0,
    defaultWastePct: 10,
    defaultPrepCost: 140,
    unitCoverage: 20,
    unitCoverageLabel: "Flooring Boxes (20 sq ft/box)",
    tiers: [
      { label: "Economy 8mm Laminate", materialRate: 1.85, laborRate: 2.25 },
      { label: "Standard 12mm Waterproof", materialRate: 3.1, laborRate: 2.75 },
      { label: "Premium AC5 Commercial Grade", materialRate: 4.5, laborRate: 3.25 },
    ],
    highlights: [
      "Determines exact 20-sq-ft flooring boxes needed including 10% end-cut waste.",
      "Includes underlayment/transition strip prep and installation labor.",
    ],
    faqs: [
      {
        q: "How many boxes of laminate flooring do I need for 300 sq ft?",
        a: "With a 10% waste factor (330 sq ft total) and 20 sq ft per box, order 17 boxes of laminate flooring.",
      },
    ],
  },
  {
    slug: "hardwood-floor-refinishing-calculator",
    calcType: "area_sqft",
    name: "Hardwood Floor Refinishing Calculator",
    title: "Hardwood Floor Refinishing Calculator (2026) — Sand & Stain Cost | FiscGrid",
    metaDescription:
      "Estimate hardwood floor sanding, staining, and polyurethane refinishing cost per square foot including furniture moving and trim.",
    h1: "Hardwood Floor Refinishing Calculator",
    subtitle:
      "Estimate the cost to sand, stain, and seal existing hardwood floors by square footage and finish tier.",
    badge: "Sand, Stain & Poly",
    primaryDimLabel: "Floor Length (Ft)",
    secondaryDimLabel: "Floor Width (Ft)",
    defaultPrimaryDim: 24,
    defaultSecondaryDim: 18,
    defaultExtraParam: 0,
    defaultWastePct: 5,
    defaultPrepCost: 220,
    tiers: [
      { label: "Screen & Recoat (No Deep Sand)", materialRate: 0.75, laborRate: 2.0 },
      { label: "Full Sand + Oil/Water Poly", materialRate: 1.25, laborRate: 3.5 },
      { label: "Full Sand + Custom Stain + 3x Commercial Poly", materialRate: 1.85, laborRate: 4.6 },
    ],
    highlights: [
      "Compares light Screen & Recoat maintenance against full drum-sanding and custom staining.",
      "Includes sandpaper/stain/polyurethane materials plus skilled floor-refinishing labor.",
    ],
    faqs: [
      {
        q: "How much does it cost to refinish hardwood floors per square foot?",
        a: "Full sanding and polyurethane refinishing typically costs $4–$6.50 per square foot, while a quick screen-and-recoat runs $2.50–$3.50/sq ft.",
      },
    ],
  },
];
