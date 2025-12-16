import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AnimatedBackground from "./components/ui/AnimatedBackground";
import ScrollProgress from "./components/ui/ScrollProgress";
import BackToTop from "./components/ui/BackToTop";
import CustomCursor from "./components/ui/CustomCursor";
import MouseTrail from "./components/ui/MouseTrail";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rizwan Zahid - Full‑Stack Engineer",
  description: "Full‑Stack Engineer specializing in MERN, Next.js, .NET 8, AI/NLP, and real‑time systems. Building scalable and intelligent web applications.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col cursor-none`}
      >
        <ScrollProgress />
        <CustomCursor />
        <MouseTrail />
        <AnimatedBackground />
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}
