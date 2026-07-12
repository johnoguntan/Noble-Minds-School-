import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import NoiseOverlay from "@/components/NoiseOverlay";

export const metadata: Metadata = {
  title: "Sunrise Heights | Shaping the Architects of Tomorrow",
  description: "A premium primary and secondary educational institution focused on critical thinking, applied sciences, and global perspectives. Located in Nigeria.",
  openGraph: {
    title: "Sunrise Heights | Educational Excellence",
    description: "Shaping the architects of tomorrow through rigorous academics and creative discovery.",
    images: ["/images/hero.jpg"],
  }
};
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <NoiseOverlay />
        <Cursor />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
