import type { Metadata } from "next";
import { Inter, Syne } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";

const inter = Inter({ 
  subsets: ["latin"],
  variable: "--font-inter",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
});

export const metadata: Metadata = {
  title: "Southport Fitness | 24-Hour Gym in Lakeview, Chicago",
  description: "Chicago's only employee-owned gym on the northside. No hidden fees, easy cancellation, open 24/7. Your first workout is free.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable}`}>
      <body className="font-body text-text-primary antialiased bg-background-primary">{children}</body>
    </html>
  );
}
