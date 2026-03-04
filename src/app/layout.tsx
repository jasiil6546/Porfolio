import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { CustomCursor } from "@/components/site/CustomCursor";

export const metadata: Metadata = {
  title: "Sun Hung ★ UIUX Designer",
  description: "Crafting badass digital experiences for ambitious brands.",
};

import { Preloader } from "@/components/site/Preloader";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <Preloader />
        <CustomCursor />
        <div className="grain-overlay" />
        <SmoothScroll>
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
