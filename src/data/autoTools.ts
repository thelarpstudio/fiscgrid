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
  defaultTitleFee?: number;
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
  {
    slug: "texas-dmv-fee-calculator",
    mode: "us_dmv",
    name: "Texas DMV Fee Calculator",
    title: "Texas DMV Fee Calculator (2026) — TxDMV Registration, Title & 6.25% Tax | FiscGrid",
    metaDescription:
      "Calculate 2026 Texas DMV registration fees ($50.75 base + county fee), $33 title fee, and 6.25% Texas motor vehicle sales tax.",
    h1: "Texas DMV Registration & Tax Calculator",
    subtitle:
      "Estimate Texas TxDMV vehicle registration, county road & bridge fee, $33 title application, and 6.25% motor vehicle sales tax.",
    badge: "2026 Texas TxDMV Rates",
    defaultTitleFee: 33,
    defaults: {
      label: "Standard Passenger Car ($28,000, 6.25% Tax)",
      primaryValue: 28000,
      secondaryValue: 6.25,
      thirdValue: 75,
      extraRate: 0,
    },
    presets: [
      { label: "Standard Passenger Car ($28,000)", primaryValue: 28000, secondaryValue: 6.25, thirdValue: 75, extraRate: 0 },
      { label: "Electric Vehicle (+$200 TX EV Fee)", primaryValue: 42000, secondaryValue: 6.25, thirdValue: 275, extraRate: 0 },
      { label: "Used Private-Party ($15,000)", primaryValue: 15000, secondaryValue: 6.25, thirdValue: 75, extraRate: 0 },
    ],
    highlights: [
      "Pre-loaded with Texas's 6.25% motor vehicle sales tax, ~$75 base + county registration, and $33 title fee.",
      "Includes preset for Texas's $200 annual EV registration surcharge.",
    ],
    faqs: [
      {
        q: "How much is Texas vehicle registration in 2026?",
        a: "Texas charges a $50.75 base registration fee plus $10–$21.50 in county fees and a $7.50 inspection replacement fee (~$75–$80 total annually, or +$200 for EVs).",
      },
    ],
  },
  {
    slug: "florida-dmv-fee-calculator",
    mode: "us_dmv",
    name: "Florida DMV Fee Calculator",
    title: "Florida DMV Fee Calculator (2026) — FLHSMV Registration, $225 Plate & Tax | FiscGrid",
    metaDescription:
      "Calculate Florida FLHSMV registration, $225 initial registration fee, $75.25 electronic title fee, and 6% Florida sales tax.",
    h1: "Florida DMV Registration & Title Calculator",
    subtitle:
      "Estimate Florida FLHSMV registration, the $225 first-time Florida plate fee, title fee, and 6% state sales tax.",
    badge: "2026 Florida FLHSMV Rates",
    defaultTitleFee: 75.25,
    defaults: {
      label: "New Florida Plate ($28,000, 6% Tax)",
      primaryValue: 28000,
      secondaryValue: 6.0,
      thirdValue: 271,
      extraRate: 0,
    },
    presets: [
      { label: "First-Time FL Plate (+$225 Initial Fee)", primaryValue: 28000, secondaryValue: 6.0, thirdValue: 271, extraRate: 0 },
      { label: "Plate Transfer (No $225 Initial Fee)", primaryValue: 28000, secondaryValue: 6.0, thirdValue: 46, extraRate: 0 },
    ],
    highlights: [
      "Accounts for Florida's $225 Initial Registration Fee when issuing a new metal plate vs. transferring an existing plate.",
      "Includes 6% Florida state sales tax (plus county surtax up to $5,000 if applicable).",
    ],
    faqs: [
      {
        q: "How much does it cost to register a car in Florida for the first time?",
        a: "First-time Florida registrations include a $225 Initial Registration Fee, ~$46 weight-based registration, ~$75.25 title fee, and 6% sales tax.",
      },
    ],
  },
  {
    slug: "new-york-dmv-fee-calculator",
    mode: "us_dmv",
    name: "New York DMV Fee Calculator",
    title: "New York DMV Fee Calculator (2026) — NY Registration, Plate & Tax | FiscGrid",
    metaDescription:
      "Estimate New York State DMV registration, $50 title certificate, $25 plate fee, and NY state/county sales tax.",
    h1: "New York DMV Registration & Tax Calculator",
    subtitle:
      "Calculate New York State DMV registration fees, $50 title, plate fees, and county sales tax before buying or renewing.",
    badge: "2026 New York DMV Rates",
    defaultTitleFee: 50,
    defaults: {
      label: "NY Passenger Vehicle ($28,000, 8% Avg Tax)",
      primaryValue: 28000,
      secondaryValue: 8.0,
      thirdValue: 90,
      extraRate: 0,
    },
    presets: [
      { label: "NYC / Long Island (8.875% Tax)", primaryValue: 28000, secondaryValue: 8.875, thirdValue: 115, extraRate: 0 },
      { label: "Upstate NY (8.0% Tax)", primaryValue: 28000, secondaryValue: 8.0, thirdValue: 90, extraRate: 0 },
    ],
    highlights: [
      "Covers New York's 2-year weight-based registration + county use tax, $50 title fee, and NYC/Upstate tax rates.",
    ],
    faqs: [
      {
        q: "How much is New York DMV registration?",
        a: "New York charges a 2-year registration fee based on vehicle weight (typically $65–$115+ including county/MCTD fees), plus a $50 title fee and $25 plate fee on purchases.",
      },
    ],
  },
  {
    slug: "colorado-dmv-fee-calculator",
    mode: "us_dmv",
    name: "Colorado DMV Fee Calculator",
    title: "Colorado DMV Fee Calculator (2026) — Specific Ownership Tax & Reg | FiscGrid",
    metaDescription:
      "Estimate Colorado DMV registration, Specific Ownership Tax (2.1% Year 1 / 1.5% Year 2+), and state/local sales tax.",
    h1: "Colorado DMV Registration & Ownership Tax Calculator",
    subtitle:
      "Calculate Colorado's weight-based registration plus the annual Specific Ownership Tax (SOT) and state sales tax.",
    badge: "2026 Colorado DMV Rates",
    defaultTitleFee: 7.2,
    defaults: {
      label: "New / Year 1-2 Vehicle ($32,000)",
      primaryValue: 32000,
      secondaryValue: 4.5,
      thirdValue: 90,
      extraRate: 1.5,
    },
    presets: [
      { label: "Brand New Year 1 (~2.1% SOT on 85% MSRP)", primaryValue: 38000, secondaryValue: 4.5, thirdValue: 95, extraRate: 1.78 },
      { label: "Year 2-3 Used Vehicle (~1.5% SOT)", primaryValue: 28000, secondaryValue: 4.5, thirdValue: 90, extraRate: 1.25 },
    ],
    highlights: [
      "Models Colorado's value-based Specific Ownership Tax (SOT) alongside base registration and local sales tax.",
    ],
    faqs: [
      {
        q: "Why are Colorado car registration fees so high on new cars?",
        a: "Colorado charges an annual Specific Ownership Tax (2.10% of 85% of MSRP in Year 1, stepping down each year) on top of base weight/bridge fees.",
      },
    ],
  },
  {
    slug: "washington-dmv-fee-calculator",
    mode: "us_dmv",
    name: "Washington DMV Fee Calculator",
    title: "Washington DOL Fee Calculator (2026) — Tabs, RTA Tax & Title | FiscGrid",
    metaDescription:
      "Calculate Washington State DOL car tabs, 1.1% Sound Transit RTA excise tax, $15 title fee, and 6.8%–10.3% vehicle sales tax.",
    h1: "Washington State DOL & Car Tabs Calculator",
    subtitle:
      "Estimate Washington vehicle registration tabs, 1.1% Sound Transit RTA excise tax, and state/local motor vehicle sales tax.",
    badge: "2026 Washington DOL Rates",
    defaultTitleFee: 15,
    defaults: {
      label: "Seattle / King County (1.1% RTA + 10.3% Tax)",
      primaryValue: 30000,
      secondaryValue: 10.3,
      thirdValue: 85,
      extraRate: 1.1,
    },
    presets: [
      { label: "King / Snohomish / Pierce (1.1% RTA)", primaryValue: 30000, secondaryValue: 10.3, thirdValue: 85, extraRate: 1.1 },
      { label: "Outside RTA Zone (No 1.1% RTA)", primaryValue: 30000, secondaryValue: 8.8, thirdValue: 85, extraRate: 0 },
    ],
    highlights: [
      "Includes the 1.1% Sound Transit RTA tax for King, Snohomish, and Pierce counties plus WA's 0.3% motor vehicle sales tax add-on.",
    ],
    faqs: [
      {
        q: "How much are car tabs in Washington State?",
        a: "Base Washington tabs are ~$85/year, plus 1.1% of depreciated MSRP if you live inside the Sound Transit RTA district (and +$150–$225 for EVs).",
      },
    ],
  },
  {
    slug: "illinois-dmv-fee-calculator",
    mode: "us_dmv",
    name: "Illinois DMV Fee Calculator",
    title: "Illinois DMV Fee Calculator (2026) — $151 Plate, $165 Title & Tax | FiscGrid",
    metaDescription:
      "Calculate Illinois Secretary of State vehicle registration ($151 standard plate), $165 title fee, and 6.25%+ Illinois sales tax.",
    h1: "Illinois DMV Registration & Title Calculator",
    subtitle:
      "Estimate Illinois Secretary of State $151 annual license plate renewal, $165 title fee, and state/county sales tax.",
    badge: "2026 Illinois SOS Rates",
    defaultTitleFee: 165,
    defaults: {
      label: "Standard IL Passenger ($25,000, 6.25% Tax)",
      primaryValue: 25000,
      secondaryValue: 6.25,
      thirdValue: 151,
      extraRate: 0,
    },
    presets: [
      { label: "Standard Passenger ($151 Plate)", primaryValue: 25000, secondaryValue: 6.25, thirdValue: 151, extraRate: 0 },
      { label: "Electric Vehicle ($251 EV Plate)", primaryValue: 38000, secondaryValue: 6.25, thirdValue: 251, extraRate: 0 },
    ],
    highlights: [
      "Pre-loaded with Illinois's $151 standard passenger plate fee ($251 for EVs) and 6.25%+ state sales tax.",
    ],
    faqs: [
      {
        q: "How much is Illinois vehicle registration and title in 2026?",
        a: "Illinois charges $151/year for standard passenger plates ($251/year for EVs) and $165 for a new certificate of title.",
      },
    ],
  },
];
