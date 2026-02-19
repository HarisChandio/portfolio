import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Haris Chandio - SaaS Full Stack Developer",
  description: "Portfolio of Haris Chandio - Full Stack & SaaS Developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={`${outfit.variable} ${inter.variable}`}
    >
      <body suppressHydrationWarning className="antialiased">
        <Navbar />
        <main className="smooth-scroll">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
