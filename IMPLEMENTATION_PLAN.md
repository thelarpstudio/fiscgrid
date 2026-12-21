# 💎 LEDGERMINT (`c:\Startups Web\LedgerMint`) — COMPOUND MASTER IMPLEMENTATION PLAN

> **NicheShip Studio `#002`** *(Divisi Web — PT THE LARP STUDIO)*  
> **Brand Payung:** **LedgerMint** (`ledgermint.app` / `ledgermint.vercel.app`) — *Business, Seller & Contractor Estimator Hub*  
> **Arsitektur:** 1 Repo Next.js (`>= 15.5.31`) | URL `/prefix` (Subfolder, BUKAN Subdomain) | Route Groups per Pilar | **Batch Implementation (1 Pilar = 1 Siklus Fokus Penuh)**

---

## 📚 1. Dokumen Wajib `.nicheship`
- [STUDIO_CONTEXT_AND_LESSONS_LEARNED.md](file:///c:/Startups%20Web/.nicheship/STUDIO_CONTEXT_AND_LESSONS_LEARNED.md)
- [COMPOUND_MULTI_PILLAR_PLAYBOOK.md](file:///c:/Startups%20Web/.nicheship/playbook/COMPOUND_MULTI_PILLAR_PLAYBOOK.md)
- [START_NEW_WEB_SOP.md](file:///c:/Startups%20Web/.nicheship/START_NEW_WEB_SOP.md)

---

## 🗓️ 2. Jadwal Batch Implementation (Wajib Satu-Per-Satu!)
- **Batch 0 & 1 (Fokus Saat Ini):** Skeleton Hub `/` + `icon.png`/`icon.svg` + GA4 + **Pilar 1: Seller & Payment Fee Suite (`/fee/[slug]`)**:
  - `ebay-fee-calculator` (`27.1K`, KD 16, `$4.22`) + `ebay-profit-calculator` (`5.4K`, KD 20, `$2.67`)
  - `amazon-fba-fee-calculator` (`1.0K`, KD 25, **`$13.92`**)
  - `stripe-fee-calculator` (`1.3K`, KD 20, `$3.88`)
  - `square-fee-calculator` (`1.3K`, KD 16, `$2.77`)
  - `copart-fee-calculator` (`2.9K`, KD 6, `$2.12`)
- **Batch 2 (Berikutnya):** **Pilar 2: Margin, Markup & Business Profit (`/margin/[slug]`)** (`markup-calculator`, `gross-margin-calculator`, `shopify-margin-calculator`, `cpm-cost-per-impression-calculator`).
- **Batch 3:** **Pilar 3: Custom Product & Maker Pricing (`/pricing/[slug]`)** (`3d-print-cost-calculator`, `vehicle-wrap-pricing-calculator`, `cake-pricing-calculator`, `food-cost-calculator`).
- **Batch 4:** **Pilar 4: Contractor & Home Project Cost (`/cost/[slug]`)** (`concrete-slab-cost-calculator`, `fence-cost-calculator`, `tile-calculator`, `moving-cost-calculator`, `bathroom-remodel-cost-calculator`, `metal-roof-cost-calculator`, `asphalt-driveway-cost-calculator`, `window-replacement-cost-calculator`, `carpet-installation-cost-calculator`, `interior-painting-cost-calculator`, `laminate-flooring-calculator`, `hardwood-floor-refinishing-calculator`).
- **Batch 5:** **Pilar 5: Auto, Trip & DMV (`/auto/[slug]`)** (`gas-cost-trip-calculator`, `ca-dmv-fee-calculator`, `dmv-registration-fee-calculator`).
