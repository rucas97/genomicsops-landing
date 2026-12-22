import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageContext";

export const metadata: Metadata = {
  title: "GenomicsOps — Variant interpretation you can audit",
  description:
    "GenomicsOps is a peer-reviewed, open-access publication in Array (Elsevier): an offline-first Windows workbench for ACMG/AMP variant interpretation. Its combining engine showed 95.8% agreement with ClinGen curator classifications across 12,644 variants using curator-supplied criteria.",
  icons: {
    icon: "/brand/favicon-32.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-slate-100 antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
