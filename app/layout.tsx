import type { Metadata } from "next";
import { Archivo, IBM_Plex_Mono } from "next/font/google";
import Link from "next/link";
import { SmoothScroll } from "@/components/SmoothScroll";
import "lenis/dist/lenis.css";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Deconstruction — an unofficial Gentle Monster × Maison Margiela concept",
  description:
    "A design concept for the Gentle Monster × Maison Margiela eyewear collection, rendered in real-time 3D. Not affiliated with either brand.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} ${plexMono.variable} antialiased`}>
      <body>
        <SmoothScroll />
        <header className="fixed inset-x-0 top-0 z-40 mix-blend-difference">
          <nav className="flex items-center justify-between px-5 py-4 md:px-8">
            <Link href="/" className="display text-[13px] tracking-[0.18em] md:text-[15px]">
              GENTLE MONSTER <span className="opacity-50">×</span> MAISON MARGIELA
            </Link>
            <div className="mono flex gap-5 text-[11px] uppercase tracking-[0.16em]">
              <Link href="/#anatomy" className="hover:opacity-60">
                Anatomy
              </Link>
              <Link href="/#collection" className="hover:opacity-60">
                Collection
              </Link>
            </div>
          </nav>
        </header>
        {children}
        <footer className="border-t border-white/10 px-5 py-10 md:px-8">
          <div className="mono flex flex-col justify-between gap-4 text-[11px] uppercase leading-relaxed tracking-[0.14em] text-white/45 md:flex-row">
            <p className="max-w-xl">
              Unofficial design concept. Not affiliated with, endorsed by, or connected to Gentle Monster or Maison
              Margiela. Frames shown are original 3D studies, not the actual products.
            </p>
            <p>Concept / 2026</p>
          </div>
        </footer>
        <div className="grain" aria-hidden />
      </body>
    </html>
  );
}
