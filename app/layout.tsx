import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GrocerEase — Pittsburgh's Hyperlocal Grocery Platform",
  description:
    "Discover neighborhood grocery stores in Pittsburgh. Find Halal, Organic, Asian groceries, EBT-accepted stores, and fresh produce near you. Real-time stock alerts.",
  openGraph: {
    title: "GrocerEase — Know what's in stock before you leave the house.",
    description:
      "Pittsburgh's hyperlocal grocery discovery platform. Browse stores, deals, and set stock alerts — all free.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased bg-white">{children}</body>
    </html>
  );
}
