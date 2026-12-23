import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });
const gaMeasurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://fiscgrid.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "FiscGrid — Business, Seller & Contractor Estimator Hub",
  description:
    "Free suite of 2026 marketplace fee calculators (eBay, Amazon FBA, Stripe, Square, Copart), profit margin tools, and contractor cost estimators.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "FiscGrid",
    title: "FiscGrid — Business, Seller & Contractor Estimator Hub",
    description:
      "Calculate exact marketplace fees, reverse payouts, profit margins, CPM & break-even ROAS with instant PDF/CSV reports.",
  },
  twitter: {
    card: "summary_large_image",
    title: "FiscGrid — Business, Seller & Contractor Estimator Hub",
    description:
      "Calculate exact marketplace fees, reverse payouts, profit margins, CPM & break-even ROAS with instant PDF/CSV reports.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
        {gaMeasurementId && (
          <>
            <Script
              src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
              strategy="afterInteractive"
            />
            <Script id="ga4-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaMeasurementId}');
              `}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
