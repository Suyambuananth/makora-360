import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Preloader } from "@/components/animations/Preloader";
import { CustomCursor } from "@/components/animations/CustomCursor";
import { ScrollProgressBar } from "@/components/animations/ScrollProgressBar";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { OrderProvider } from "@/components/providers/OrderContext";
import { OrderDrawer } from "@/components/order/OrderDrawer";
import { PageTransition } from "@/components/layout/PageTransition";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAKORA 360 — Turning Imagination into Reality",
  description:
    "Creative fabrication studio specialising in 3D printing, customised gifts, cup and bottle printing, laser engraving, photo frames, and personalised wooden products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-cream text-ink antialiased overflow-x-hidden">
        <OrderProvider>
          <SmoothScrollProvider>
            <Preloader />
            <ScrollProgressBar />
            <CustomCursor />
            <Navbar />
            <main className="relative min-h-screen">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <OrderDrawer />
          </SmoothScrollProvider>
        </OrderProvider>
      </body>
    </html>
  );
}
