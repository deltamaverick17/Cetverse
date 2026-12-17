import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CETVERSE | MHT-CET College Predictor",
  description: "Explore MHT-CET engineering college cutoffs and compare historical admission data.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}