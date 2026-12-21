import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://ledgermint.vercel.app"),
  title: "LedgerMint — Business, Seller & Contractor Estimator Hub",
  description:
    "Free suite of 2026 marketplace fee calculators (eBay, Amazon FBA, Stripe, Square, Copart), profit margin tools, and contractor cost estimators.",
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
