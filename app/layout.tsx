import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "modern-normalize/modern-normalize.css";
import "./globals.css";

import { ReactNode } from "react";
import Loader from "@/components/Loader/Loader";
import Header from "@/components/Header/Header";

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
export default function RootLayout({
  children,
  modal,
}: {
  children: ReactNode;
  modal: ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable} data-scroll-behavior="smooth">
      <body>
        <Header />
        {/* <Loader /> */}
        {children}
        {modal}
      </body>
    </html>
  );
}
