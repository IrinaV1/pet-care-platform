import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "modern-normalize/modern-normalize.css";
import "./globals.css";

import { ReactNode } from "react";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "PetLove — Pet Care Platform",
  description:
    "A responsive platform for pet lovers to discover pets, browse adoption notices, find veterinary partners, and manage their pet profiles.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
