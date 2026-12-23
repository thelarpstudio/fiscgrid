export type AutoToolMode = "gas" | "ca_dmv" | "us_dmv";

export interface AutoPreset {
  label: string;
  primaryValue: number; // miles (gas) or vehicle value (dmv)
  secondaryValue: number; // mpg (gas) or taxRate % (dmv)
  thirdValue: number; // gasPrice (gas) or baseRegFee (dmv)
  extraRate?: number; // tolls (gas) or vlf/adValorem % (dmv)
}

export interface AutoToolConfig {
  slug: string;
  mode: AutoToolMode;
  name: string;
  title: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  badge: string;
  defaults: AutoPreset;
  presets: AutoPreset[];
  highlights: string[];
  faqs: { q: string; a: string }[];
}

export const AUTO_TOOLS: AutoToolConfig[] = [
  {
    slug: "gas-cost-trip-calculator",
    mode: "gas",
    name: "Gas Cost Trip Calculator",
    title: "Gas Cost Trip Calculator (2026) — Fuel, Tolls & Split Per Person | FiscGrid",
    metaDescription:
      "Calculate exact road trip gas cost from distance (miles), MPG, fuel price ($/gal), round-trip toggle, tolls, and passenger split.",
    h1: "Gas Cost & Road Trip Calculator",
    subtitle:
      "Estimate fuel gallons needed, total gas cost, tolls, cost per mile, and per-passenger split before you hit the road.",
    badge: "Fuel, Tolls & Split",
    defaults: {
      label: "Midsize Sedan / Crossover (30 MPG)",
      primaryValue: 320,
      secondaryValue: 30,
      thirdValue: 3.45,
      extraRate: 18,
    },
    presets: [
      {
        label: "Hybrid / Compact (46 MPG)",
        primaryValue: 320,
        secondaryValue: 46,
        thirdValue: 3.45,
        extraRate: 18,
      },
      {
        label: "Midsize Sedan / SUV (30 MPG)",
        primaryValue: 320,
        secondaryValue: 30,
        thirdValue: 3.45,
        extraRate: 18,
      },
      {
        label: "Full-Size Truck / Van (19 MPG)",
        primaryValue: 320,
        secondaryValue: 19,
        thirdValue: 3.45,
        extraRate: 18,
      },
      {
        label: "Premium Gas Sports / Luxury (24 MPG)",
        primaryValue: 320,
        secondaryValue: 24,
        thirdValue: 4.25,
        extraRate: 18,
      },
    ],
    highlights: [
      "Supports one-way or instant Round-Trip doubling, toll/parking expenses, and multi-passenger cost splitting.",
      "Calculates exact gallons of fuel required and true all-in cost per mile.",
      "Export your trip expense breakdown to PDF or CSV for business mileage or group trips.",
    ],
    faqs: [
      {
        q: "How is gas cost for a road trip calculated?",
        a: "Divide your total trip miles by your vehicle's MPG to find gallons needed, then multiply by the local price per gallon: Gas Cost = (Miles ÷ MPG) × Gas Price.",
      },
      {
        q: "Should I use city or highway MPG for a road trip?",
        a: "Use your vehicle's highway MPG for interstate travel, or combined MPG if your route includes significant mountain grades, heavy traffic, or city driving.",
      },
    ],
  },
  {
    slug: "ca-dmv-fee-calculator",
    mode: "ca_dmv",
    name: "CA DMV Fee Calculator",
    title: "California DMV Fee Calculator (2026) — Registration, VLF & Tax | FiscGrid",
    metaDescription:
      "Estimate California DMV registration, Vehicle License Fee (0.65% VLF), CHP & TIF fees, EV road fee, and county sales/use tax.",
    h1: "California DMV Fee Calculator",
    subtitle:
      "Estimate 2026 CA DMV vehicle registration, 0.65% Vehicle License Fee (VLF), Transportation Improvement Fee (TIF), and county sales tax.",
    badge: "2026 California DMV Rates",
    defaults: {
      label: "Used / New Car ($28,000, 8.75% Tax)",
      primaryValue: 28000,
      secondaryValue: 8.75,
      thirdValue: 103, // Base Reg + CHP
      extraRate: 0.65,
    },
    presets: [
      {
        label: "Economy Used ($15,000 Value)",
        primaryValue: 15000,
        secondaryValue: 8.75,
        thirdValue: 103,
        extraRate: 0.65,
      },
      {
        label: "Mid-Market Car ($28,000 Value)",
        primaryValue: 28000,
        secondaryValue: 8.75,
        thirdValue: 103,
        extraRate: 0.65,
      },
      {
        label: "New SUV / Truck ($48,000 Value)",
        primaryValue: 48000,
        secondaryValue: 8.75,
        thirdValue: 103,
        extraRate: 0.65,
      },
      {
        label: "Luxury / EV ($65,000 Value)",
        primaryValue: 65000,
        secondaryValue: 9.5,
        thirdValue: 103,
        extraRate: 0.65,
      },
    ],
    highlights: [
      "Breaks down California's 0.65% Vehicle License Fee (VLF), tiered Transportation Improvement Fee (TIF $28–$199), and Base Registration + CHP fees.",
      "Switch between Purchase / Transfer (includes County Sales/Use Tax + $15 Title Fee) and Annual Renewal (no sales tax).",
      "Includes optional California Zero-Emission EV Road Improvement Fee ($118).",
    ],
    faqs: [
      {
        q: "How does California calculate DMV registration fees?",
        a: "California combines a base registration + CHP fee (~$103), a Vehicle License Fee (0.65% of the vehicle's current market value), a value-tiered Transportation Improvement Fee ($28–$199), and county-specific district fees. Purchases also owe state/county sales or use tax.",
      },
      {
        q: "Which part of California DMV fees is tax-deductible?",
        a: "Only the 0.65% Vehicle License Fee (VLF) portion—which is based on your vehicle's value—is generally eligible as a personal property tax deduction on federal Schedule A.",
      },
    ],
  },
  {
    slug: "dmv-registration-fee-calculator",
    mode: "us_dmv",
    name: "DMV Registration Fee Calculator",
    title: "DMV Registration Fee Calculator (2026) — State Title, Plate & Tax | FiscGrid",
    metaDescription:
      "Estimate DMV registration, title, plate, ad-valorem property tax, and sales tax across major US states before buying or renewing a vehicle.",
    h1: "US DMV Registration & Title Fee Calculator",
    subtitle:
      "Compare state DMV registration, title fees, value-based ad-valorem taxes, and sales tax across major US states in seconds.",
    badge: "Multi-State US Estimator",
    defaults: {
      label: "Texas (Flat Reg ~$75 + $33 Title, 6.25% Tax)",
      primaryValue: 26000,
      secondaryValue: 6.25,
      thirdValue: 75,
      extraRate: 0,
    },
    presets: [
      {
        label: "Texas (~$75 Reg + 6.25% Tax)",
        primaryValue: 26000,
        secondaryValue: 6.25,
        thirdValue: 75,
        extraRate: 0,
      },
      {
        label: "Florida (~$46 Reg + $225 Initial + 6% Tax)",
        primaryValue: 26000,
        secondaryValue: 6.0,
        thirdValue: 271,
        extraRate: 0,
      },
      {
        label: "Colorado (~$90 Base + 1.5% Ownership Tax)",
        primaryValue: 26000,
        secondaryValue: 4.5,
        thirdValue: 90,
        extraRate: 1.5,
      },
      {
        label: "Washington (~$85 Base + 1.1% RTA Tax)",
        primaryValue: 26000,
        secondaryValue: 6.8,
        thirdValue: 85,
        extraRate: 1.1,
      },
    ],
    highlights: [
      "Models both flat-fee states (like Texas & Florida) and value-based ad-valorem tax states (like Colorado & Washington).",
      "Toggle between New Vehicle Purchase / Title Transfer (includes Sales Tax + Title Fee) and Annual Renewal.",
      "Export a complete Out-The-Door DMV cost sheet to PDF or CSV.",
    ],
    faqs: [
      {
        q: "Why do DMV registration fees vary so much by state?",
        a: "Some states charge a low flat annual fee ($50–$90), while others add a personal property / ad-valorem tax based on the vehicle's MSRP or depreciated value (0.65%–2.1%).",
      },
      {
        q: "Do I pay sales tax every year at the DMV?",
        a: "No. Sales or use tax is only paid once when purchasing or transferring a vehicle title, whereas base registration and any state ad-valorem/ownership taxes are paid annually.",
      },
    ],
  },
];
