import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shree Hridayam Ayurveda | Launching Jan 2027 | Modern Ayurveda Startup",
  description:
    "We are a new-age Ayurveda startup launching January 2027. Join our early community for personalized healing plans, trusted Ayurvedic care, and modern wellness experiences.",
  keywords: [
    "Ayurveda",
    "Natural Healing",
    "Wellness",
    "Herbal Medicine",
    "Panchakarma",
    "Yoga",
    "Meditation",
  ],
  authors: [{ name: "Shree Hridayam Ayurveda" }],
  openGraph: {
    title: "Shree Hridayam Ayurveda | Launching Jan 2027",
    description:
      "A modern Ayurveda startup opening doors in January 2027. Early access now open.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body className="min-h-screen font-sans">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
