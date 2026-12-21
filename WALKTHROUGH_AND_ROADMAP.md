# 💎 FISCGRID (`c:\Startups Web\FiscGrid`) — HYPER-COMPLETE MASTER WALKTHROUGH & BATCH ROADMAP
**Panduan End-to-End untuk AI Agent di Conversation Baru & Founder (NicheShip Studio `#002` — PT THE LARP STUDIO)**  
*Diperbarui: 21 Des 2026 | Status: `🟢 Batch 1 Build Verified (16/16 Routes)` — Siap Lanjut Batch 2–5*

> [!IMPORTANT]
> **MANDAT WAJIB AI AGENT DI CONVERSATION BARU:**  
> Sebelum menyentuh kode di `c:\Startups Web\FiscGrid`, **BACA DOKUMEN INI SAMPAI HABIS** beserta seluruh OS Studio di `.nicheship`:
> 1. [`START_NEW_WEB_SOP.md`](file:///c:/Startups%20Web/.nicheship/START_NEW_WEB_SOP.md)
> 2. [`STUDIO_CONTEXT_AND_LESSONS_LEARNED.md`](file:///c:/Startups%20Web/.nicheship/STUDIO_CONTEXT_AND_LESSONS_LEARNED.md)
> 3. [`COMPOUND_MULTI_PILLAR_PLAYBOOK.md`](file:///c:/Startups%20Web/.nicheship/playbook/COMPOUND_MULTI_PILLAR_PLAYBOOK.md)
> 4. [`WEB_BRAND_DOMAIN_PLAYBOOK.md`](file:///c:/Startups%20Web/.nicheship/playbook/WEB_BRAND_DOMAIN_PLAYBOOK.md)
> 5. [`RELEASED_WEB_APPS.md`](file:///c:/Startups%20Web/.nicheship/RELEASED_WEB_APPS.md)

---

## 🏛️ 1. Identitas Proyek & Filosofi Compound Multi-Pillar
* **Nama Brand:** **`FiscGrid`** *(Lolos 100% Exact-Domain & SaaS Live Collision Check — tanpa `-Mint`, tanpa bentrok merek)*.
* **Entitas Legal:** **PT THE LARP STUDIO** (`thelarpstudio@gmail.com` | D-U-N-S: `780738039`).
* **Asal-Usul Filosofi:** **FiscGrid** adalah evolusi dari ide 5–7 web micro-SaaS yang tadinya berdiri sendiri dengan domain terpisah, lalu **digabungkan ke dalam 1 Master Category Domain** (*Business, Seller & Contractor Estimator Hub*) agar:
  1. **Domain Authority menyatu** (menggunakan **URL `/prefix` subfolder**, **BUKAN subdomain**!).
  2. **Biaya domain hemat** (cukup 1 domain `.com`/`.app` — atau validasi gratis di `fiscgrid.vercel.app` dulu sebelum beli domain).
  3. **Kualitas tiap tool TIDAK mengecil:** Menggunakan **Next.js Route Groups (`(fee)`, `(margin)`, `(pricing)`, `(cost)`, `(auto)`)** dengan **1 Engine UI + Sub-Navbar + Export PDF/CSV khusus per Pilar** sehingga setiap Pilar terasa seperti web app mandiri!
* **ATURAN KERAS — Batch Implementation:**
  * **HARAM hukumnya** melibas Batch 2–5 sekaligus dalam satu waktu!
  * **WAJIB eksekusi 1 Pilar = 1 Batch Fokus Penuh** (rumus industri akurat → UI Engine mendalam → SEO metadata/FAQ unik → `sitemap.ts` update → `npm.cmd run build` 0 error → `git commit`), baru lanjut ke Batch berikutnya.

---

## 💻 2. Lingkungan Windows & Aturan Teknis Wajib (Anti-Error)
1. **Node.js v22.14.0 (`C:\tools\nodejs`):** Selalu jalankan `$env:Path = "C:\tools\nodejs;" + $env:Path;` dan **WAJIB pakai `npm.cmd` / `npx.cmd`** (bukan `npm`/`npx` karena `npm.ps1` terblokir Execution Policy).
2. **Git & Isolasi Akun GitHub (`C:\tools\Git\bin\git.exe`):**
   * Repo lokal diset ke `user.name = "The LARP Studio"`, `user.email = "thelarpstudio@gmail.com"`.
   * Saat push ke GitHub **`thelarpstudio/fiscgrid`**, wajib gunakan prefix **`https://thelarpstudio@github.com/thelarpstudio/fiscgrid.git`** agar tidak bentrok dengan akun pribadi `zakiibnu723` di Windows Credential Manager.
3. **Next.js Version Lock (`next@15.5.31`):** JANGAN downgrade ke `15.1.3` (diblokir Vercel karena CVE-2025-66478).
4. **Icon TypeScript Guard:** Setiap ikon baru dari `lucide-react` v0.468.0 wajib didaftarkan di [`src/types/lucide-react.d.ts`](file:///c:/Startups%20Web/FiscGrid/src/types/lucide-react.d.ts).
5. **Google Search Favicon:** [`src/app/icon.png`](file:///c:/Startups%20Web/FiscGrid/src/app/icon.png) (`192×192`) & [`src/app/icon.svg`](file:///c:/Startups%20Web/FiscGrid/src/app/icon.svg) sudah terpasang.

---

## ✅ 3. Status Saat Ini: Batch 1 — DONE & Build Verified (`16/16` Routes)
File yang sudah selesai & terverifikasi di `c:\Startups Web\FiscGrid`:
* **Master Hub `/`:** [`src/app/page.tsx`](file:///c:/Startups%20Web/FiscGrid/src/app/page.tsx) (Live search tools + grid Pilar 1 + preview Pilar 2–5).
* **Pilar 1 (`/fee/[slug]`):**
  * Data & Preset Nyata: [`src/data/feeTools.ts`](file:///c:/Startups%20Web/FiscGrid/src/data/feeTools.ts) (`ebay-fee-calculator`, `ebay-profit-calculator`, `amazon-fba-fee-calculator`, `stripe-fee-calculator`, `square-fee-calculator`, `copart-fee-calculator`).
  * Engine UI Khusus: [`src/components/engines/FeeEngine.tsx`](file:///c:/Startups%20Web/FiscGrid/src/components/engines/FeeEngine.tsx) (Reverse Mode untuk Stripe/Square, ROI, Margin, Break-Even, Copart Out-The-Door, Export PDF & CSV, Copy Summary).
  * Route & Sub-Navbar Mandiri: [`src/app/(fee)/fee/[slug]/FeeClientPage.tsx`](file:///c:/Startups%20Web/FiscGrid/src/app/(fee)/fee/[slug]/FeeClientPage.tsx) & [`page.tsx`](file:///c:/Startups%20Web/FiscGrid/src/app/(fee)/fee/[slug]/page.tsx).
* **Monetisasi, Analytics & Legal:** [`ProModal.tsx`](file:///c:/Startups%20Web/FiscGrid/src/components/ProModal.tsx), [`analytics.ts`](file:///c:/Startups%20Web/FiscGrid/src/lib/analytics.ts), [`sitemap.ts`](file:///c:/Startups%20Web/FiscGrid/src/app/sitemap.ts), [`robots.ts`](file:///c:/Startups%20Web/FiscGrid/src/app/robots.ts), [`privacy`](file:///c:/Startups%20Web/FiscGrid/src/app/privacy/page.tsx), [`terms`](file:///c:/Startups%20Web/FiscGrid/src/app/terms/page.tsx).

---

## 🗓️ 4. Blueprint Eksekusi Batch 2 – Batch 5 (Siap Dikerjakan AI Agent Satu-Per-Satu!)
*Data riset Semrush mentah masih berada di [`c:\Startups Web\.nicheship\SEMRUSH\`](file:///c:/Startups%20Web/.nicheship/SEMRUSH). **BARU PINDAHKAN** file riset terkait ke `c:\Startups Web\FiscGrid\SEMRUSH\` setelah seluruh Batch 1–5 selesai & Production v1.0 dinyatakan beres!*

### 🔵 BATCH 2 — Pilar 2: Margin, Markup & Marketing ROI (`/margin/[slug]`)
* **Target Keyword (`margin calculator.txt`, `markup calculator.txt`, `cost calculator.txt`):**
  * `markup-calculator` (`14,800/mo`, KD `29%`, CPC `$2.31`)
  * `gross-margin-calculator` (`1,600/mo`, KD `9%`, CPC `$1.65`)
  * `shopify-margin-calculator` (`880/mo`, KD `9%`, CPC `$5.45`)
  * `cpm-cost-per-impression-calculator` (`1,900/mo`, KD `22%`, **CPC `$73.15`**)
* **Spesifikasi Engine (`src/components/engines/MarginEngine.tsx`):**
  * Tema aksen **Indigo/Blue** + Sub-Navbar `FiscGrid / Margin & ROI`.
  * Mode 2-arah real-time: **Cost + Markup % → Selling Price & Gross Margin %**, serta **Cost + Target Margin % → Required Markup % & Selling Price**.
  * Mode khusus CPM: **Ad Spend + Impressions ↔ CPM ($)** + break-even ROAS.
  * Export **Pricing & Margin Matrix CSV / PDF** + update `sitemap.ts` & Hub `/`.

### 🟣 BATCH 3 — Pilar 3: Custom Product & Maker Pricing (`/pricing/[slug]`)
* **Target Keyword (`pricing calculator.txt`, `cost calculator.txt`, `food calculator.txt`):**
  * `3d-print-cost-calculator` (`2,400/mo`, KD `18%`, CPC `$1.60`)
  * `food-cost-calculator` (`1,600/mo`, KD `29%`, CPC `$3.71`)
  * `vehicle-wrap-pricing-calculator` (`1,300/mo`, KD `1%`, CPC `$1.78`)
  * `cake-pricing-calculator` (`1,000/mo`, KD `14%`, CPC `$1.65`)
* **Spesifikasi Engine (`src/components/engines/PricingEngine.tsx`):**
  * Tema aksen **Violet** + Sub-Navbar `FiscGrid / Maker Pricing`.
  * Input granular khusus pembuat produk: **Bahan Baku / Filamen / Bahan Kue + Waktu Kerja (jam × rate) + Biaya Listrik/Mesin/Overhead + Packaging + Target Profit Margin (%)** → **Suggested Retail & Wholesale Price + Client Quote PDF**.

### 🟠 BATCH 4 — Pilar 4: Contractor & Home Project Cost Estimators (`/cost/[slug]`)
* **Target Keyword (`cost calculator.txt`, `deck calculator.txt`, `fence calculator.txt`, `rofting calculaor.txt`):**
  * `fence-cost-calculator` (`8,100 + 1,600/mo`, KD `0–21%`, CPC `$1.68–$1.83`) + `fence-post-depth-calculator` (`1,600/mo`, KD `3%`)
  * `tile-calculator` (`8,100/mo`, KD `28%`, CPC `$0.69`)
  * `concrete-slab-cost-calculator` (`8,100 + 5,800/mo`, KD `21–24%`, CPC `$1.70`)
  * `moving-cost-calculator` (`5,400/mo`, KD `12%`, **CPC `$6.42`**)
  * `bathroom-remodel-cost-calculator` (`4,400 + 2,900/mo`, KD `0–19%`, **CPC `$6.29`**)
  * `carpet-installation-cost-calculator` (`2,900/mo`, KD `15%`, CPC `$2.42`)
  * `interior-painting-cost-calculator` (`2,900/mo`, KD `28%`, CPC `$2.34`)
  * `asphalt-driveway-cost-calculator` (`2,400/mo`, KD `4%`, CPC `$2.86`)
  * `window-replacement-cost-calculator` (`2,400/mo`, KD `18%`, **CPC `$6.39`**)
  * `metal-roof-cost-calculator` (`1,900 + 880/mo`, KD `14–28%`, **CPC `$4.28`**)
  * `laminate-flooring-calculator` (`1,300/mo`, KD `5%`, CPC `$1.33`)
  * `hardwood-floor-refinishing-calculator` (`880/mo`, KD `8%`, CPC `$3.03`)
* **Spesifikasi Engine (`src/components/engines/CostEstimatorEngine.tsx`):**
  * Tema aksen **Amber/Slate** + Sub-Navbar `FiscGrid / Project Cost`.
  * Input dimensi nyata (**Length × Width / SqFt / Linear Feet / Rooms / Gallons / Cubic Yards**) + **Waste Factor (10%)** + **Material Tier (Economy / Standard / Premium)** + **Labor Cost** → **Material Quantity Needed + Total Estimate + 1-Click Client Estimate PDF**!

### 🔵 BATCH 5 — Pilar 5: Auto, Trip & DMV Fees (`/auto/[slug]`) + Launch Polish
* **Target Keyword (`cost calculator.txt`, `fee calculator.txt`):**
  * `gas-cost-trip-calculator` (`8,100/mo`, KD `29%`, CPC `$1.89`)
  * `ca-dmv-fee-calculator` (`6,600/mo`, KD `1%`, CPC `$2.11`) + `dmv-registration-fee-calculator` (`2,400/mo`, KD `11%`, CPC `$1.50`)
* **Pasang GA4 Measurement ID** di `src/app/layout.tsx` (`next/script` `afterInteractive`), update `metadataBase` ke domain final (`fiscgrid.com` / `fiscgrid.app` / `fiscgrid.vercel.app`), verifikasi seluruh 30–50+ routes SSG, push ke GitHub, deploy Vercel, & submit `sitemap.xml` ke Search Console.
