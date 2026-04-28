import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import { CsvUploadProvider } from "@/components/providers/CsvUploadProvider";
import { DedupeResultsProvider } from "@/components/providers/DedupeResultsProvider";
import { ReviewDecisionsProvider } from "@/components/providers/ReviewDecisionsProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Upload | CRM Dedupe",
  description: "Upload your CRM export for cleaning and deduplication.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="light">
      <body
        className={`${inter.variable} ${manrope.variable} font-sans min-h-dvh`}
      >
        <DedupeResultsProvider>
          <ReviewDecisionsProvider>
            <CsvUploadProvider>{children}</CsvUploadProvider>
          </ReviewDecisionsProvider>
        </DedupeResultsProvider>
      </body>
    </html>
  );
}
