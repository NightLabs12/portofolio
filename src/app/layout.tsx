import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "../context/LanguageContext";
import CommandPalette from "../components/CommandPalette";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rosyiq Nuril Hidayat — Fullstack Developer",
  description:
    "Portfolio Rosyiq Nuril Hidayat, Fullstack Developer yang berpengalaman dalam Go, TypeScript, dan Flutter. Tersedia untuk pekerjaan freelance & full-time.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#080c14]">
        <LanguageProvider>
          {children}
          {/* <CommandPalette /> */}
        </LanguageProvider>
      </body>
    </html>
  );
}

