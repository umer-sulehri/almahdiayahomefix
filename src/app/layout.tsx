import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Al Mahdiya HomeFix - Home Services & Shop",
  description:
    "Your trusted partner for home maintenance, repair services, and quality products in Riyadh, Saudi Arabia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
