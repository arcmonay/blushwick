import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CartProvider } from "@/lib/cart-context";
import "./globals.css";

const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
});

const body = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Blushwick — Patio & Outdoor Furniture",
    template: "%s · Blushwick",
  },
  description:
    "Chaise lounges, outdoor sofas, dining sets, umbrellas, and patio bundles. A Shopify-ready summer catalog.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} h-full`}>
      <body className="min-h-full antialiased">
        <CartProvider>
          <div className="site-shell">
            <Header />
            <div className="site-main">
              <main className="flex-1">{children}</main>
              <Footer />
            </div>
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
