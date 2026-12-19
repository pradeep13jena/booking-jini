import type { Metadata } from "next";
import { Urbanist, Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { BackToTop } from "@/components/layout/BackToTop";
import { DiscountPopup } from "@/components/layout/DiscountPopup";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Booking Jini",
  description: "Booking Jini is a platform for booking and managing hotel reservations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${urbanist.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="relative min-h-full flex flex-col overflow-x-clip">
        {/* Dashed vertical rails along the container edges, full page height */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 container border-x border-dashed border-frame"
        />
        <Navbar />
        {children}
        <Footer />
        <WhatsAppButton />
        <BackToTop />
        <DiscountPopup />
      </body>
    </html>
  );
}